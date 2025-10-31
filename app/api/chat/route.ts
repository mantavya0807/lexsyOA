import { NextRequest, NextResponse } from 'next/server'
import { GoogleGenerativeAI } from '@google/generative-ai'

export const runtime = 'nodejs'
export const maxDuration = 30

// Cache the first working model across requests in this runtime
let resolvedModel: string | null = null

interface ChatMessage {
  role: 'user' | 'assistant'
  content: string
}

export async function POST(request: NextRequest) {
  // Parse body once so we can reuse if upstream fails
  const body = (await request.json().catch(() => ({}))) as any
  const messages: ChatMessage[] = body?.messages || []
  const placeholder: string = body?.placeholder || ''
  const context: any = body?.context || {}
  const skipAI: boolean = !!body?.skipAI
  try {

    const apiKey = process.env.GEMINI_API_KEY

    if (!apiKey) {
      return NextResponse.json(
        { error: 'Gemini API key not configured' },
        { status: 500 }
      )
    }

    const genAI = new GoogleGenerativeAI(apiKey)
    const requested = process.env.GEMINI_MODEL
    const tryModels = resolvedModel
      ? [resolvedModel]
      : [
          ...(requested ? [requested] : []),
          'gemini-1.5-flash',
          'gemini-1.5-pro',
          'gemini-pro',
        ]

    // Build conversation context
    const systemPrompt = `You are a helpful AI assistant helping to fill in placeholders in legal documents.

Context:
- Document Type: ${context?.documentType || 'Legal Document'}
- Current Placeholder: "${placeholder}"
- Already Filled Placeholders: ${JSON.stringify(context?.filledPlaceholders || {})}

Your task:
1. Understand what the user is asking for the placeholder "${placeholder}"
2. Provide a clear, professional response
3. Suggest an appropriate value for the placeholder if the user's input is unclear
4. Be conversational and helpful

Current placeholder being filled: "${placeholder}"
User's latest message: "${messages[messages.length - 1]?.content || ''}"

Respond naturally and helpfully. If the user provides a value, acknowledge it. If they ask a question, answer it helpfully.`

    // Get the last user message
    const lastUserMessage = messages
      .filter((m: ChatMessage) => m.role === 'user')
      .pop()?.content || ''

    // Build prompt
    const prompt = `${systemPrompt}

Conversation so far:
${messages
  .slice(-5)
  .map(
    (m: ChatMessage) =>
      `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`
  )
  .join('\n')}

Assistant:`

    // Optional: skip AI entirely (useful for offline or testing)
    if (skipAI) {
      const lastUserMessage = messages
        .filter((m: ChatMessage) => m.role === 'user')
        .pop()?.content || ''

      const cleaned = lastUserMessage.trim().replace(/^['"]|['"]$/g, '')
      return NextResponse.json({
        response:
          cleaned
            ? `Noted. I'll use "${cleaned}" for "${placeholder}".`
            : `I'm ready to set a value for "${placeholder}". Please provide one.`,
        suggestedValue: cleaned,
        modelUsed: 'local-fallback',
        note: 'AI skipped by client',
      })
    }

    // Try models in order until one works
    let responseText = ''
    let modelUsed = ''
    let success = false
    for (const modelName of tryModels) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName })
        const result = await model.generateContent(prompt)
        const response = result.response
        responseText = response.text()
        modelUsed = modelName
        success = true
        resolvedModel = modelName
        break
      } catch (err) {
        continue
      }
    }

    if (!success) {
      throw new Error('All Gemini models failed')
    }

    // Try to extract suggested value from response
    let suggestedValue = lastUserMessage.trim()

    // If the user provided a clear value, use it
    if (lastUserMessage && lastUserMessage.length < 100) {
      // Clean up the suggested value
      suggestedValue = lastUserMessage
        .trim()
        .replace(/^["']|["']$/g, '') // Remove quotes if present
    }

    return NextResponse.json({
      response: responseText,
      suggestedValue: suggestedValue,
      modelUsed,
    })
  } catch (error) {
    console.error('Chat error:', error)

    // Graceful fallback: echo back user's latest message as the suggested value
    const lastUserMessage = (messages || [])
      .filter((m: ChatMessage) => m.role === 'user')
      .pop()?.content || ''

    const cleaned = (lastUserMessage || '').trim().replace(/^['"]|['"]$/g, '')

    return NextResponse.json({
      response:
        cleaned
          ? `Noted. I'll use "${cleaned}" for "${placeholder}".`
          : `I'm ready to set a value for "${placeholder}". Please provide one.`,
      suggestedValue: cleaned,
      note: 'AI fallback engaged due to upstream error',
      modelUsed: 'local-fallback',
    })
  }
}

