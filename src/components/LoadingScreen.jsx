import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

const BOOT_LINES = [
  { at: 8, text: '> initializing kernel…' },
  { at: 28, text: '> mounting react components…' },
  { at: 48, text: '> compiling shaders & scene graph…' },
  { at: 68, text: '> warming up three.js renderer…' },
  { at: 88, text: '> assets loaded. ready to ship. 🚀' },
]

export default function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const reducedMotion = useReducedMotion()
  const onCompleteRef = useRef(onComplete)

  useEffect(() => {
    onCompleteRef.current = onComplete
  }, [onComplete])

  useEffect(() => {
    let raf
    let timeoutId
    const start = performance.now()
    const duration = reducedMotion ? 350 : 2100

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration)
      // ease-out cubic so it accelerates toward 100%
      const eased = 1 - Math.pow(1 - p, 3)
      setProgress(Math.round(eased * 100))
      if (p < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        timeoutId = setTimeout(() => {
          onCompleteRef.current?.()
        }, reducedMotion ? 80 : 380)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(timeoutId)
    }
  }, [reducedMotion])

  return (
    <motion.div
      exit={{ opacity: 0, scale: reducedMotion ? 1 : 1.04, filter: reducedMotion ? 'none' : 'blur(6px)' }}
      transition={{ duration: reducedMotion ? 0.2 : 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-0 z-[200] flex select-none flex-col items-center justify-center bg-slate-950 p-6 light:bg-slate-100"
    >
      {/* Ambient glow */}
      <div className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[110px]" aria-hidden="true" />
      <div className="pointer-events-none absolute h-[360px] w-[360px] rounded-full bg-purple-500/10 blur-[110px] [animation-delay:1.5s]" aria-hidden="true" />

      {/* Brand */}
      <motion.div
        initial={{ opacity: 0, y: -14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-10 flex items-center gap-1 font-mono text-3xl font-extrabold tracking-tight text-slate-100 light:text-slate-900"
      >
        <span className="text-cyan-400 light:text-cyan-600">&lt;</span>
        <span>Aakash</span>
        <span className="text-cyan-400 light:text-cyan-600"> /&gt;</span>
      </motion.div>

      {/* Terminal boot log */}
      <div className="mb-6 h-24 w-full max-w-sm overflow-hidden font-mono text-[11px] leading-6 text-slate-500 light:text-slate-600">
        <AnimatePresence>
          {BOOT_LINES.filter((l) => progress >= l.at).map((l) => (
            <motion.p
              key={l.text}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.25 }}
              className={progress >= 88 ? 'text-cyan-400 light:text-cyan-700' : ''}
            >
              {l.text}
            </motion.p>
          ))}
        </AnimatePresence>
      </div>

      {/* Progress bar */}
      <div className="hairline relative w-full max-w-sm overflow-hidden rounded-full bg-slate-900/80 p-1 shadow-2xl light:bg-white/90 light:shadow-slate-900/10">
        <motion.div
          className="h-2.5 rounded-full bg-gradient-to-r from-cyan-400 via-teal-400 to-indigo-500 shadow-[0_0_14px_rgba(56,189,248,0.6)]"
          animate={{ width: `${progress}%` }}
          transition={{ ease: 'easeOut', duration: 0.15 }}
        />
      </div>

      <div className="mt-4 flex w-full max-w-sm items-center justify-between font-mono text-xs text-slate-400 light:text-slate-600">
        <span className="flex items-center gap-2">
          <span className="pulse-dot animate-pulse" />
          Initializing 3D experience
        </span>
        <span className="font-bold text-cyan-400 light:text-cyan-700">{progress}%</span>
      </div>
    </motion.div>
  )
}
