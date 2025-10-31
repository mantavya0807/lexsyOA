'use client'

import { useState, useRef, useEffect } from 'react'
import { Send, Loader2, Bot, User, Zap } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface PlaceholderChatProps {
  placeholders: string[]
  filledPlaceholders: Record<string, string>
  onPlaceholderFilled: (placeholder: string, value: string) => void
}

interface Message {
  role: 'user' | 'assistant'
  content: string
  placeholder?: string
}

export default function PlaceholderChat({
  placeholders,
  filledPlaceholders,
  onPlaceholderFilled,
}: PlaceholderChatProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [currentPlaceholderIndex, setCurrentPlaceholderIndex] = useState(0)
  const [skipAI, setSkipAI] = useState(false)
  const [lastModelUsed, setLastModelUsed] = useState<string | null>(null)
  const remaining = placeholders.filter((p) => !filledPlaceholders[p]).length

  // Persist skipAI preference
  useEffect(() => {
    const saved = typeof window !== 'undefined' ? localStorage.getItem('lexsy_skip_ai') : null
    if (saved !== null) setSkipAI(saved === 'true')
  }, [])

  useEffect(() => {
    if (typeof window !== 'undefined') localStorage.setItem('lexsy_skip_ai', String(skipAI))
  }, [skipAI])
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const currentPlaceholder = placeholders[currentPlaceholderIndex]
  const allFilled = placeholders.every((p) => filledPlaceholders[p])

  useEffect(() => {
    // Initialize with greeting
    if (messages.length === 0 && !allFilled && currentPlaceholder) {
      setMessages([
        {
          role: 'assistant',
          content: `Hello! I'll help you fill in this document. Let's start with "${currentPlaceholder}". What value would you like to use?`,
          placeholder: currentPlaceholder,
        },
      ])
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || isLoading || allFilled) return

    const userMessage: Message = {
      role: 'user',
      content: input.trim(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          placeholder: currentPlaceholder,
          context: {
            documentType: 'Legal Document',
            filledPlaceholders,
          },
          skipAI,
        }),
      })

      if (!response.ok) throw new Error('Chat failed')

      const data = await response.json()
      if (data?.modelUsed) setLastModelUsed(data.modelUsed)

      // Extract value from response
      const suggestedValue = data.suggestedValue || input.trim()

      const assistantMessage: Message = {
        role: 'assistant',
        content: data.response || `Got it! I'll use "${suggestedValue}" for "${currentPlaceholder}".`,
        placeholder: currentPlaceholder,
      }

      setMessages((prev) => [...prev, assistantMessage])

      // Fill the placeholder
      onPlaceholderFilled(currentPlaceholder, suggestedValue)

      // Move to next placeholder
      if (currentPlaceholderIndex < placeholders.length - 1) {
        setTimeout(() => {
          const nextIndex = currentPlaceholderIndex + 1
          const nextPlaceholder = placeholders[nextIndex]
          setCurrentPlaceholderIndex(nextIndex)
          setMessages((prev) => [
            ...prev,
            {
              role: 'assistant',
              content: `Great! Now let's fill "${nextPlaceholder}". What should we use?`,
              placeholder: nextPlaceholder,
            },
          ])
        }, 1000)
      }
    } catch (error) {
      console.error('Chat error:', error)
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content: 'Sorry, I encountered an error. Please try again.',
        },
      ])
    } finally {
      setIsLoading(false)
    }
  }

  if (allFilled) {
    return (
      <div className="flex flex-col items-center justify-center h-full py-8 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center mb-4"
        >
          <svg
            className="w-8 h-8 text-white"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M5 13l4 4L19 7"></path>
          </svg>
        </motion.div>
        <p className="text-lg font-semibold text-gray-300">All placeholders filled!</p>
        <p className="text-sm text-gray-500 mt-2">You can now download the completed document.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col h-[500px]">
      {/* Header Row with Model Indicator and Skip Toggle */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-xs text-gray-500">
          {lastModelUsed && (
            <span className="glass rounded-full px-2 py-1 inline-flex items-center gap-1">
              <Zap className="w-3 h-3 text-indigo-400" />
              <span>AI: {lastModelUsed}</span>
            </span>
          )}
          <span className="glass rounded-full px-2 py-1">Remaining: {remaining}</span>
        </div>
        <label className="flex items-center gap-2 text-xs text-gray-400 cursor-pointer select-none">
          <input
            type="checkbox"
            className="accent-indigo-500"
            checked={skipAI}
            onChange={(e) => setSkipAI(e.target.checked)}
          />
          Skip AI (use value directly)
        </label>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2 custom-scrollbar">
        <AnimatePresence>
          {messages.map((message, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className={`flex gap-3 ${
                message.role === 'user' ? 'justify-end' : 'justify-start'
              }`}
            >
              {message.role === 'assistant' && (
                <div className="glass rounded-full p-2 self-start">
                  <Bot className="w-4 h-4 text-indigo-400" />
                </div>
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-2 ${
                  message.role === 'user'
                    ? 'glass bg-indigo-500/20 text-white'
                    : 'glass text-gray-200'
                }`}
              >
                <p className="text-sm">{message.content}</p>
                {message.placeholder && (
                  <p className="text-xs text-indigo-400 mt-1 font-medium">
                    Placeholder: {message.placeholder}
                  </p>
                )}
              </div>
              {message.role === 'user' && (
                <div className="glass rounded-full p-2 self-start">
                  <User className="w-4 h-4 text-purple-400" />
                </div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3 justify-start"
          >
            <div className="glass rounded-full p-2">
              <Bot className="w-4 h-4 text-indigo-400" />
            </div>
            <div className="glass rounded-2xl px-4 py-2">
              <Loader2 className="w-4 h-4 animate-spin text-indigo-400" />
            </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
          placeholder={`Enter value for "${currentPlaceholder}"...`}
          className="flex-1 glass rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          disabled={isLoading || allFilled}
        />
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSend}
          disabled={!input.trim() || isLoading || allFilled}
          className="glass rounded-xl px-4 py-3 bg-indigo-500 text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Send className="w-5 h-5" />
        </motion.button>
      </div>
    </div>
  )
}

