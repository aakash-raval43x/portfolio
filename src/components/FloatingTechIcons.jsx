import { useEffect } from 'react'
import { motion, useMotionValue, useTransform, useReducedMotion } from 'framer-motion'
import {
  SiReact,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGit,
  SiGithub,
  SiTailwindcss,
  SiJavascript,
  SiTypescript,
} from 'react-icons/si'

const DELAYS = [
  '[animation-delay:0s]',
  '[animation-delay:0.7s]',
  '[animation-delay:1.4s]',
  '[animation-delay:2.1s]',
  '[animation-delay:2.8s]',
]

const techs = [
  { name: 'React', Icon: SiReact, color: '#61DAFB', lightColor: '#0284c7', pos: 'left-[78%] top-[8%]', depth: 26 },
  { name: 'Node.js', Icon: SiNodedotjs, color: '#5FA04E', lightColor: '#15803d', pos: 'left-[10%] top-[12%]', depth: 18 },
  { name: 'Express', Icon: SiExpress, color: '#94a3b8', lightColor: '#334155', pos: 'left-[2%] top-[46%]', depth: 32 },
  { name: 'MongoDB', Icon: SiMongodb, color: '#47A248', lightColor: '#15803d', pos: 'left-[84%] top-[42%]', depth: 22 },
  { name: 'Git', Icon: SiGit, color: '#F05032', lightColor: '#dc2626', pos: 'left-[6%] top-[78%]', depth: 24 },
  { name: 'GitHub', Icon: SiGithub, color: '#e2e8f0', lightColor: '#0f172a', pos: 'left-[76%] top-[74%]', depth: 16 },
  { name: 'Tailwind CSS', Icon: SiTailwindcss, color: '#06B6D4', lightColor: '#0891b2', pos: 'left-[64%] top-[-4%]', depth: 30 },
  { name: 'JavaScript', Icon: SiJavascript, color: '#F7DF1E', lightColor: '#ca8a04', pos: 'left-[-6%] top-[30%]', depth: 20 },
  { name: 'TypeScript', Icon: SiTypescript, color: '#3178C6', lightColor: '#1d4ed8', pos: 'left-[58%] top-[88%]', depth: 28 },
]

function TechChip({ name, Icon, color, lightColor, pos, depth, index, mx, my }) {
  const tx = useTransform(mx, (v) => v * depth * (index % 2 === 0 ? 1 : -0.7))
  const ty = useTransform(my, (v) => v * depth * (index % 2 === 0 ? -0.7 : 1))

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.9 + index * 0.08, type: 'spring', stiffness: 260, damping: 20 }}
      className={`absolute ${pos}`}
      style={{ x: tx, y: ty }}
    >
      <div
        className={`animate-float-y flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/70 px-3 py-1.5 shadow-lg shadow-slate-950/40 backdrop-blur-md light:border-slate-900/12 light:bg-white/90 light:shadow-slate-900/10 ${DELAYS[index % 5]}`}
      >
        <span
          style={{ '--icon-color': color, '--icon-light-color': lightColor }}
          className="flex text-[var(--icon-color)] drop-shadow-[0_0_6px_rgba(56,189,248,0.45)] light:text-[var(--icon-light-color)] light:drop-shadow-none"
        >
          <Icon size={16} />
        </span>
        <span className="font-mono text-[11px] font-medium text-slate-300 light:text-slate-800">{name}</span>
      </div>
    </motion.div>
  )
}

/**
 * Floating brand-icon chips orbiting the 3D laptop.
 * Pure DOM (crisp at any DPI), mouse-parallax via motion values (no re-renders),
 * gentle CSS float animation per chip. Hidden on small screens.
 */
export default function FloatingTechIcons() {
  const reduced = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)

  useEffect(() => {
    if (reduced) return undefined
    const onMove = (e) => {
      mx.set((e.clientX / window.innerWidth) * 2 - 1)
      my.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [mx, my, reduced])

  return (
    <div className="pointer-events-none absolute inset-0 z-20 hidden md:block" aria-hidden="true">
      {techs.map((t, i) => (
        <TechChip key={t.name} {...t} index={i} mx={mx} my={my} />
      ))}
    </div>
  )
}
