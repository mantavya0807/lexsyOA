'use client'

import { useState } from 'react'
import DocumentUpload from '@/components/DocumentUpload'
import DocumentProcessor from '@/components/DocumentProcessor'
import { motion } from 'framer-motion'
import { FileText, Sparkles } from 'lucide-react'

export default function Home() {
  const [documentContent, setDocumentContent] = useState<{
    text: string
    placeholders: string[]
    rawText: string
  } | null>(null)

  return (
    <main className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 mt-8"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="glass rounded-2xl p-3 glow-effect">
              <FileText className="w-8 h-8 text-indigo-400" />
            </div>
            <div className="glass rounded-2xl p-3 glow-effect">
              <Sparkles className="w-8 h-8 text-purple-400" />
            </div>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-4 text-glow bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
            Lexsy Document Filler
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            AI-powered legal document processing. Upload your template, let AI help you fill in the blanks.
          </p>
        </motion.div>

        {/* Main Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-3xl p-6 md:p-8 mb-8"
        >
          {!documentContent ? (
            <DocumentUpload onDocumentProcessed={setDocumentContent} />
          ) : (
            <DocumentProcessor
              documentContent={documentContent}
              onReset={() => setDocumentContent(null)}
            />
          )}
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center text-sm text-gray-500"
        >
          <p>Powered by Google Gemini AI • Built for Lexsy</p>
        </motion.div>
      </div>
    </main>
  )
}

