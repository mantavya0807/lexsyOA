'use client'

import { motion } from 'framer-motion'

interface DocumentPreviewProps {
  text: string
  placeholders: string[]
  filledPlaceholders: Record<string, string>
}

export default function DocumentPreview({
  text,
  placeholders,
  filledPlaceholders,
}: DocumentPreviewProps) {
  // Highlight placeholders and filled values
  const renderText = () => {
    let processedText = text
    const parts: Array<{ text: string; type: 'normal' | 'placeholder' | 'filled' }> = []
    let lastIndex = 0

    // Find all placeholders
    const placeholderRegex = /\[([^\]]+)\]/g
    let match

    while ((match = placeholderRegex.exec(text)) !== null) {
      // Add text before placeholder
      if (match.index > lastIndex) {
        parts.push({
          text: text.slice(lastIndex, match.index),
          type: 'normal',
        })
      }

      const placeholderKey = match[1]
      const isFilled = filledPlaceholders[placeholderKey]

      parts.push({
        text: match[0],
        type: isFilled ? 'filled' : 'placeholder',
      })

      lastIndex = match.index + match[0].length
    }

    // Add remaining text
    if (lastIndex < text.length) {
      parts.push({
        text: text.slice(lastIndex),
        type: 'normal',
      })
    }

    return parts.length > 0 ? parts : [{ text, type: 'normal' as const }]
  }

  const textParts = renderText()

  return (
    <div className="h-[500px] overflow-y-auto glass rounded-xl p-6 custom-scrollbar">
      <div className="prose prose-invert max-w-none">
        <div className="text-sm leading-relaxed whitespace-pre-wrap">
          {textParts.map((part, index) => {
            if (part.type === 'placeholder') {
              return (
                <motion.span
                  key={index}
                  initial={{ backgroundColor: 'rgba(239, 68, 68, 0.2)' }}
                  animate={{ backgroundColor: 'rgba(239, 68, 68, 0.3)' }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="px-2 py-1 rounded bg-red-500/30 text-red-300 font-semibold border border-red-500/50"
                >
                  {part.text}
                </motion.span>
              )
            } else if (part.type === 'filled') {
              return (
                <motion.span
                  key={index}
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="px-2 py-1 rounded bg-indigo-500/30 text-indigo-300 font-semibold border border-indigo-500/50"
                >
                  {part.text}
                </motion.span>
              )
            } else {
              return <span key={index}>{part.text}</span>
            }
          })}
        </div>
      </div>

      {textParts.every((p) => p.type !== 'placeholder') && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 glass rounded-xl border border-green-500/30 bg-green-500/10"
        >
          <p className="text-sm text-green-400 font-medium">
            ✓ All placeholders have been filled
          </p>
        </motion.div>
      )}
    </div>
  )
}

