'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileText, Loader2 } from 'lucide-react'
import { motion } from 'framer-motion'

interface DocumentUploadProps {
  onDocumentProcessed: (content: {
    text: string
    placeholders: string[]
    rawText: string
  }) => void
}

export default function DocumentUpload({ onDocumentProcessed }: DocumentUploadProps) {
  const [uploading, setUploading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const file = acceptedFiles[0]
    if (!file) return

    if (!file.name.endsWith('.docx')) {
      setError('Please upload a .docx file')
      return
    }

    setUploading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('/api/process-document', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to process document')
      }

      const data = await response.json()
      onDocumentProcessed(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to process document')
    } finally {
      setUploading(false)
    }
  }, [onDocumentProcessed])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/vnd.openxmlformats-officedocument.wordprocessingml.document': ['.docx'],
    },
    multiple: false,
    disabled: uploading,
  })

  return (
    <div className="w-full">
      <div
        {...getRootProps()}
        className={`
          relative border-2 border-dashed rounded-2xl p-12 md:p-16
          transition-all duration-300 cursor-pointer
          ${isDragActive 
            ? 'glass border-indigo-400 scale-[1.02] glow-effect' 
            : 'glass-hover border-gray-600'
          }
          ${uploading ? 'pointer-events-none opacity-50' : ''}
        `}
      >
        <input {...getInputProps()} />
        
        <div className="flex flex-col items-center justify-center text-center space-y-6">
          {uploading ? (
            <>
              <Loader2 className="w-16 h-16 text-indigo-400 animate-spin" />
              <p className="text-xl text-gray-300">Processing document...</p>
            </>
          ) : (
            <>
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
                className="glass rounded-full p-6 mb-4"
              >
                <Upload className="w-12 h-12 text-indigo-400" />
              </motion.div>
              
              <div>
                <h2 className="text-2xl font-semibold mb-2">
                  {isDragActive ? 'Drop your document here' : 'Upload Legal Document'}
                </h2>
                <p className="text-gray-400 mb-4">
                  Drag and drop a .docx file, or click to select
                </p>
                <p className="text-sm text-gray-500">
                  Supports .docx format only
                </p>
              </div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass rounded-xl px-6 py-3 mt-4"
              >
                <span className="text-indigo-400 font-medium">Choose File</span>
              </motion.div>
            </>
          )}
        </div>
      </div>

      {error && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 glass rounded-xl p-4 border-red-500/50"
        >
          <p className="text-red-400 text-center">{error}</p>
        </motion.div>
      )}
    </div>
  )
}

