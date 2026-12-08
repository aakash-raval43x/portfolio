import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion'

/**
 * Custom cursor — a lagging glow ring + dot that expands over interactive
 * elements. Desktop (fine pointer) only; disabled with reduced motion.
 */
export default function CustomCursor() {
  const reduced = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hovering, setHovering] = useState(false)

  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)
  const ringX = useSpring(mx, { stiffness: 320, damping: 28, mass: 0.6 })
  const ringY = useSpring(my, { stiffness: 320, damping: 28, mass: 0.6 })

  useEffect(() => {
    if (reduced) return undefined
    if (!window.matchMedia('(pointer: fine)').matches) return undefined
    setEnabled(true)

    const onMove = (e) => {
      mx.set(e.clientX)
      my.set(e.clientY)
    }
    const onOver = (e) => {
      setHovering(Boolean(e.target.closest('a, button, [role="button"], input, textarea, [data-cursor]')))
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    window.addEventListener('mouseover', onOver, { passive: true })
    return () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseover', onOver)
    }
  }, [mx, my, reduced])

  if (!enabled) return null

  return (
    <div className="pointer-events-none fixed inset-0 z-[300] hidden lg:block" aria-hidden="true">
      {/* Dot */}
      <motion.div
        className="absolute h-1.5 w-1.5 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(56,189,248,0.9)] light:bg-cyan-600 light:shadow-[0_0_6px_rgba(8,145,178,0.45)]"
        style={{ x: mx, y: my, translateX: '-50%', translateY: '-50%' }}
      />
      {/* Glow ring */}
      <motion.div
        className="absolute rounded-full border transition-colors duration-300"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%' }}
        animate={{
          width: hovering ? 44 : 28,
          height: hovering ? 44 : 28,
          borderColor: hovering ? 'rgba(56,189,248,0.9)' : 'rgba(56,189,248,0.35)',
          backgroundColor: hovering ? 'rgba(56,189,248,0.08)' : 'rgba(56,189,248,0)',
          boxShadow: hovering ? '0 0 18px rgba(56,189,248,0.35)' : '0 0 10px rgba(56,189,248,0.15)',
        }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
      />
    </div>
  )
}
