import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

/**
 * Floating "Back to Top" button displayed on both mobile and desktop once
 * the user scrolls past the hero fold.
 *
 * @param {object} props
 * @param {() => void} props.onScrollTop - Takes the page back to the top.
 */
export default function BackToTop({ onScrollTop }) {
  const [visible, setVisible] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 360)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={onScrollTop}
          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.85 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.85 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="hairline fixed bottom-[max(1.25rem,env(safe-area-inset-bottom))] right-4 z-[90] flex h-11 w-11 items-center justify-center rounded-full bg-slate-900/85 text-cyan-400 shadow-lg shadow-slate-950/40 backdrop-blur-xl transition-colors hover:border-cyan-500/50 hover:bg-slate-800 hover:text-cyan-300 active:scale-90 md:bottom-8 md:right-8 md:h-12 md:w-12 light:bg-white/90 light:text-cyan-700 light:shadow-slate-900/10 light:hover:border-cyan-600/40 light:hover:bg-white light:hover:text-cyan-800"
          aria-label="Back to top"
          title="Back to top"
        >
          <ArrowUp size={18} />
        </motion.button>
      )}
    </AnimatePresence>
  )
}
