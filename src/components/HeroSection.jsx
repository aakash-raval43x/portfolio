import { lazy, Suspense, useEffect, useState } from 'react'
import { FileText, ArrowUpRight, Mail, CheckCircle2, ChevronDown } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import TypewriterText from './TypewriterText'
import FloatingTechIcons from './FloatingTechIcons'
import BlobCompanions from './BlobCompanions.jsx'
import { HERO_CREW } from './blobCrews.js'

const LaptopCanvas = lazy(() => import('./3d/LaptopCanvas'))

function useShowLaptopScene() {
  const [show, setShow] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 768px)').matches,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => setShow(e.matches)
    setShow(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  return show
}

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}

const item = {
  hidden: { opacity: 0, y: 26 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
}

export default function HeroSection({ profile, active = true }) {
  const reduced = useReducedMotion()
  const showLaptopScene = useShowLaptopScene()
  const resumeUrl = '/documents/Raval_Aakash_Resume.pdf'

  return (
    <section className="relative flex items-center overflow-hidden py-12 md:min-h-[calc(100dvh-4.5rem)] md:py-20">
      {/* Local ambience */}
      <div
        className="pointer-events-none absolute -right-24 top-8 h-[480px] w-[480px] rounded-full bg-cyan-500/10 blur-[120px] animate-orbit-pulse"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-indigo-600/10 blur-[120px] animate-orbit-pulse [animation-delay:2s]"
        aria-hidden="true"
      />

      {/* Blob companions, floating behind the copy */}
      <BlobCompanions crew={HERO_CREW} />

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-14 px-4 md:px-8 lg:grid-cols-2">
        {/* Left — copy */}
        <motion.div variants={container} initial="hidden" animate={active ? 'visible' : 'hidden'}>
          <motion.div variants={item}>
            <span className="glass-chip text-cyan-300 light:text-cyan-700">
              <span className="pulse-dot animate-pulse" />
              Available for hiring &amp; internships
            </span>
          </motion.div>

          <motion.h1 variants={item} className="mt-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl">
            <span className="ink-muted block text-2xl font-medium md:text-3xl">Hello, I&apos;m</span>
            <span className="text-gradient block min-h-[2.5em] sm:min-h-[1.25em] drop-shadow-[0_0_28px_rgba(56,189,248,0.25)] light:drop-shadow-none">
              <TypewriterText
                words={profile.roles}
                typingSpeed={130}
                deletingSpeed={65}
                pauseDuration={2400}
              />
            </span>
          </motion.h1>

          <motion.p variants={item} className="ink-soft mt-5 max-w-xl text-base leading-relaxed md:text-lg">
            {profile.summary}
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-4">
            <a href="#projects" className="btn btn-primary group">
              <span>View Projects</span>
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>

            <a href={`mailto:${profile.email}`} className="btn btn-ghost group">
              <Mail size={18} className="text-cyan-400 transition-transform duration-300 group-hover:scale-110 light:text-cyan-600" />
              <span>Get in Touch</span>
            </a>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline group"
            >
              <FileText size={18} className="transition-transform duration-300 group-hover:scale-110" />
              <span>Resume</span>
            </a>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap items-center gap-3">
            <span className="chip">
              <CheckCircle2 size={14} className="text-cyan-400 light:text-cyan-600" /> React &amp; Node.js
            </span>
            <span className="chip">
              <CheckCircle2 size={14} className="text-teal-400 light:text-teal-600" /> Modern UI/UX
            </span>
            <span className="chip">
              <CheckCircle2 size={14} className="text-purple-400 light:text-purple-600" /> Clean Code
            </span>
          </motion.div>
        </motion.div>

        {/* Right — 3D laptop + floating tech icons (hidden on mobile) */}
        {showLaptopScene && (
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={active ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.9, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden h-[520px] md:block"
          >
            <FloatingTechIcons />
            <Suspense
              fallback={
                <div className="glass-card flex h-full w-full items-center justify-center">
                  <div className="flex flex-col items-center gap-3">
                    <span className="h-10 w-10 animate-spin rounded-full border-2 border-cyan-500/30 border-t-cyan-400" />
                    <span className="font-mono text-xs tracking-widest text-slate-500 light:text-slate-600">
                      compiling scene…
                    </span>
                  </div>
                </div>
              }
            >
              <LaptopCanvas reduced={reduced} />
            </Suspense>
          </motion.div>
        )}
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={active ? { opacity: 1 } : {}}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-1.5 text-slate-500 transition-colors hover:text-cyan-400 lg:flex light:text-slate-600 light:hover:text-cyan-700"
        aria-label="Scroll to About section"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">scroll</span>
        <motion.span animate={{ y: [0, 7, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}>
          <ChevronDown size={16} />
        </motion.span>
      </motion.a>
    </section>
  )
}
