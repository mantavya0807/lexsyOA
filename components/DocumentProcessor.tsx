'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Send, Download, RotateCcw, Loader2, MessageSquare } from 'lucide-react'
import DocumentPreview from './DocumentPreview'
import PlaceholderChat from './PlaceholderChat'

interface DocumentProcessorProps {
  documentContent: {
    text: string
    placeholders: string[]
    rawText: string
  }
  onReset: () => void
}

export default function DocumentProcessor({
  documentContent,
  onReset,
}: DocumentProcessorProps) {
  const [filledPlaceholders, setFilledPlaceholders] = useState<Record<string, string>>({})
  const [completedDocument, setCompletedDocument] = useState<string | null>(null)
  const [isDownloading, setIsDownloading] = useState(false)

  const handlePlaceholderFilled = (placeholder: string, value: string) => {
    setFilledPlaceholders((prev) => ({
      ...prev,
      [placeholder]: value,
    }))
  }

  const allFilled = documentContent.placeholders.every(
    (placeholder) => filledPlaceholders[placeholder]
  )

  const handleDownload = async () => {
    setIsDownloading(true)
    try {
      const response = await fetch('/api/generate-document', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          originalText: documentContent.rawText,
          placeholders: filledPlaceholders,
        }),
      })

      if (!response.ok) throw new Error('Failed to generate document')

      const blob = await response.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'filled-document.docx'
      document.body.appendChild(a)
      a.click()
      window.URL.revokeObjectURL(url)
      document.body.removeChild(a)

      // Generate preview
      const reader = new FileReader()
      reader.onloadend = () => {
        setCompletedDocument(reader.result as string)
      }
      reader.readAsDataURL(blob)
    } catch (error) {
      console.error('Download error:', error)
      alert('Failed to download document')
    } finally {
      setIsDownloading(false)
    }
  }

  // Generate preview when all placeholders are filled
  useEffect(() => {
    if (allFilled && Object.keys(filledPlaceholders).length > 0) {
      const preview = documentContent.text.replace(
        /\[([^\]]+)\]/g,
        (match, key) => filledPlaceholders[key] || match
      )
      setCompletedDocument(preview)
    }
  }, [filledPlaceholders, allFilled, documentContent.text])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className="text-2xl font-semibold mb-2">Document Processing</h2>
          <p className="text-gray-400 text-sm">
            {documentContent.placeholders.length} placeholder(s) found
          </p>
        </div>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onReset}
          className="glass rounded-xl px-4 py-2 flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset</span>
        </motion.button>
      </div>

      {/* Progress Indicator */}
      <div className="glass rounded-xl p-4">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Progress</span>
          <span className="text-sm font-medium text-indigo-400">
            {Object.keys(filledPlaceholders).length} / {documentContent.placeholders.length}
          </span>
        </div>
        <div className="w-full bg-gray-800 rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{
              width: `${(Object.keys(filledPlaceholders).length / documentContent.placeholders.length) * 100}%`,
            }}
            transition={{ duration: 0.5 }}
            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
          />
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Chat Interface */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <MessageSquare className="w-5 h-5 text-indigo-400" />
            <h3 className="text-lg font-semibold">AI Assistant</h3>
          </div>
          <PlaceholderChat
            placeholders={documentContent.placeholders}
            filledPlaceholders={filledPlaceholders}
            onPlaceholderFilled={handlePlaceholderFilled}
          />
        </div>

        {/* Document Preview */}
        <div className="glass rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <Download className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-semibold">Preview</h3>
          </div>
          <DocumentPreview
            text={completedDocument || documentContent.text}
            placeholders={documentContent.placeholders}
            filledPlaceholders={filledPlaceholders}
          />
        </div>
      </div>

      {/* Download Button */}
      {allFilled && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDownload}
            disabled={isDownloading}
            className="glass rounded-xl px-8 py-4 flex items-center gap-3 bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-semibold glow-effect disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isDownloading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Generating...</span>
              </>
            ) : (
              <>
                <Download className="w-5 h-5" />
                <span>Download Completed Document</span>
              </>
            )}
          </motion.button>
        </motion.div>
      )}
    </div>
  )
}

