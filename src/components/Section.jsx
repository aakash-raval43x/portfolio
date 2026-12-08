import { motion } from 'framer-motion'

export default function Section({ id, title, subtitle, children, className = '' }) {
  return (
    <section id={id} className={`relative z-10 scroll-mt-24 py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-12"
        >
          <p className="kicker mb-3">// {title.toLowerCase()}</p>
          <h2 className="ink flex items-center gap-3 text-3xl font-bold tracking-tight md:text-4xl">
            <span className="inline-block h-8 w-1.5 rounded-full bg-gradient-to-b from-cyan-400 to-indigo-500 shadow-[0_0_14px_rgba(56,189,248,0.55)]" />
            <span>{title}</span>
          </h2>
          {subtitle && <p className="ink-muted ml-5 mt-2 text-sm md:text-base">{subtitle}</p>}
        </motion.div>

        {children}

        {/* Animated section divider */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-16 h-px w-full origin-left bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent md:mt-20"
          aria-hidden="true"
        />
      </div>
    </section>
  )
}
