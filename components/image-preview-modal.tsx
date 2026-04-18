"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { Download, X, ZoomIn, ZoomOut } from "lucide-react"
import { usePerformanceMode } from "@/hooks/use-performance-mode"

interface ImagePreviewModalProps {
  isOpen: boolean
  onClose: () => void
  imageUrl: string
  title: string
  downloadUrl?: string
  pdfUrl?: string
}

export default function ImagePreviewModal({
  isOpen,
  onClose,
  imageUrl,
  title,
  downloadUrl,
  pdfUrl,
}: ImagePreviewModalProps) {
  const [zoom, setZoom] = useState(1)
  const { isMobile, useLiteAnimations } = usePerformanceMode()
  const showPdfPreview = Boolean(pdfUrl)

  useEffect(() => {
    if (!isOpen) {
      setZoom(1)
    }
  }, [isOpen])

  const handleDownload = () => {
    if (!downloadUrl) return

    const link = document.createElement("a")
    const extension = downloadUrl.split(".").pop()?.split("?")[0] || "jpg"
    link.href = downloadUrl
    link.download = `${title.replace(/\s+/g, "_")}.${extension}`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className={`fixed inset-0 z-[100] flex items-center justify-center p-4 ${isMobile ? "bg-black/96" : "bg-black/88 backdrop-blur-xl"}`}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.96 }}
            transition={{ duration: useLiteAnimations ? 0.2 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-6xl overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#09090b] shadow-[0_24px_80px_rgba(0,0,0,0.5)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/8 px-4 py-4 sm:px-6">
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-zinc-500">Preview</p>
                <h3 className="mt-2 text-sm font-semibold text-white sm:text-base">{title}</h3>
              </div>

              <div className="flex items-center gap-2">
                {!showPdfPreview ? (
                  <>
                    <button
                      onClick={() => setZoom((prev) => Math.max(0.8, prev - 0.1))}
                      className="premium-button inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300"
                      aria-label="Zoom out"
                    >
                      <ZoomOut size={16} />
                    </button>
                    <button
                      onClick={() => setZoom((prev) => Math.min(2.4, prev + 0.1))}
                      className="premium-button inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300"
                      aria-label="Zoom in"
                    >
                      <ZoomIn size={16} />
                    </button>
                  </>
                ) : null}
                {downloadUrl ? (
                  <button
                    onClick={handleDownload}
                    className="premium-button inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.04] text-zinc-100"
                    aria-label="Download image"
                  >
                    <Download size={16} />
                  </button>
                ) : null}
                <button
                  onClick={onClose}
                  className="premium-button inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/[0.03] text-zinc-300"
                  aria-label="Close preview"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="max-h-[80vh] overflow-auto bg-zinc-950 p-4 sm:p-6">
              <div className="flex min-h-[40vh] items-center justify-center">
                {showPdfPreview ? (
                  <iframe
                    src={`${pdfUrl}#view=FitH`}
                    title={title}
                    className="h-[75vh] w-full rounded-[1.5rem] border border-white/8 bg-white shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                  />
                ) : (
                  <motion.img
                    src={imageUrl}
                    alt={title}
                    animate={{ scale: zoom }}
                    transition={{ duration: 0.2 }}
                    className="h-auto max-w-full rounded-[1.5rem] border border-white/8 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
                  />
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
