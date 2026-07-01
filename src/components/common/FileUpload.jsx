import { useRef, useState } from 'react'
import { Upload, FileText, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/utils/cn'
import Button from '@/components/ui/Button'

export default function FileUpload({ onFile, accept = '.pdf', maxMb = 5, className }) {
  const inputRef = useRef(null)
  const [file, setFile] = useState(null)
  const [dragging, setDragging] = useState(false)
  const [error, setError] = useState('')

  function validate(f) {
    if (!f) return 'No file selected.'
    const ext = f.name.split('.').pop().toLowerCase()
    if (accept && !accept.includes(ext)) return `Only ${accept} files are allowed.`
    if (f.size > maxMb * 1024 * 1024) return `File must be under ${maxMb}MB.`
    return null
  }

  function handleFile(f) {
    const err = validate(f)
    if (err) { setError(err); return }
    setError('')
    setFile(f)
    onFile?.(f)
  }

  function onDrop(e) {
    e.preventDefault()
    setDragging(false)
    const f = e.dataTransfer.files?.[0]
    if (f) handleFile(f)
  }

  function clear(e) {
    e.stopPropagation()
    setFile(null)
    setError('')
    onFile?.(null)
    if (inputRef.current) inputRef.current.value = ''
  }

  return (
    <div className={cn('w-full', className)}>
      <div
        onDragOver={(e) => { e.preventDefault(); setDragging(true) }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        onClick={() => inputRef.current?.click()}
        className={cn(
          'relative flex flex-col items-center justify-center gap-3 p-10 rounded-2xl border-2 border-dashed cursor-pointer',
          'transition-colors duration-200 bg-surface-secondary',
          dragging ? 'border-brand bg-brand/5' : 'border-border hover:border-brand/40 hover:bg-surface-tertiary'
        )}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          className="sr-only"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />

        <AnimatePresence mode="wait">
          {file ? (
            <motion.div
              key="file"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-col items-center gap-2"
            >
              <div className="w-12 h-12 rounded-xl bg-brand/10 flex items-center justify-center">
                <FileText className="w-6 h-6 text-brand" />
              </div>
              <span className="text-sm font-medium text-text-primary text-center max-w-xs truncate">{file.name}</span>
              <span className="text-xs text-text-secondary">{(file.size / 1024).toFixed(0)} KB</span>
              <button
                onClick={clear}
                className="flex items-center gap-1 text-xs text-red-500 hover:text-red-600 mt-1"
              >
                <X className="w-3 h-3" /> Remove
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center gap-3"
            >
              <div className={cn(
                'w-12 h-12 rounded-xl flex items-center justify-center transition-colors',
                dragging ? 'bg-brand text-white' : 'bg-surface-secondary border border-border text-text-secondary'
              )}>
                <Upload className="w-5 h-5" />
              </div>
              <div className="text-center">
                <p className="text-sm font-medium text-text-primary">
                  Drop your resume here, or <span className="text-brand">browse</span>
                </p>
                <p className="text-xs text-text-secondary mt-1">PDF only · Max {maxMb}MB</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      {error && <p className="mt-2 text-xs text-red-500">{error}</p>}
    </div>
  )
}
