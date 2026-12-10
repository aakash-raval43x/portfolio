import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ExternalLink, X } from 'lucide-react'

/**
 * Modal that previews a PDF in place, with a link to open it full size.
 *
 * @param {object} props
 * @param {boolean} props.open - Whether the modal is showing.
 * @param {string} props.title - Heading for the dialog.
 * @param {string} props.file - Public path of the PDF, e.g. `/documents/x.pdf`.
 * @param {() => void} props.onClose - Called on Escape, backdrop click or the close button.
 */
export default function DocumentPreview({ open, title, file, onClose }) {
  /* Escape to close, and keep the page behind from scrolling */
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onClose])

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm md:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            data-lenis-prevent
            className="glass-card flex h-full max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden p-0"
          >
            <div className="hairline flex items-center justify-between gap-3 border-0 border-b px-5 py-3.5">
              <h2 className="ink text-sm font-bold md:text-base">{title}</h2>

              <div className="flex items-center gap-2">
                <a
                  href={file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost !px-3 !py-1.5 !text-xs"
                >
                  Open
                  <ExternalLink size={13} />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="hairline flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:text-white light:text-slate-500 light:hover:text-slate-900"
                  aria-label="Close preview"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            <iframe
              src={`${file}#view=FitH`}
              title={title}
              className="h-full w-full flex-1 bg-white"
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
