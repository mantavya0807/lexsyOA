import { NextRequest, NextResponse } from 'next/server'
import mammoth from 'mammoth'

export const runtime = 'nodejs'
export const maxDuration = 30

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json(
        { error: 'No file provided' },
        { status: 400 }
      )
    }

    if (!file.name.endsWith('.docx')) {
      return NextResponse.json(
        { error: 'Invalid file type. Please upload a .docx file' },
        { status: 400 }
      )
    }

    // Convert file to buffer
    const arrayBuffer = await file.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Extract text from DOCX
    const result = await mammoth.extractRawText({ buffer })
    const text = result.value

    // Identify placeholders (format: [PlaceholderName])
    const placeholderRegex = /\[([^\]]+)\]/g
    const placeholders: string[] = []
    let match

    while ((match = placeholderRegex.exec(text)) !== null) {
      const placeholder = match[1]
      if (!placeholders.includes(placeholder)) {
        placeholders.push(placeholder)
      }
    }

    return NextResponse.json({
      text: text,
      placeholders: placeholders,
      rawText: text,
    })
  } catch (error) {
    console.error('Document processing error:', error)
    return NextResponse.json(
      { error: 'Failed to process document' },
      { status: 500 }
    )
  }
}

