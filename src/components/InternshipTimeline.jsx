import { motion } from 'framer-motion'
import { ArrowUpRight, Briefcase } from 'lucide-react'

import { navigate } from '../router.js'

/**
 * Vertical timeline of internships. An entry with a `workRoute` also gets a
 * button that opens its detailed work page.
 * @param {object} props
 * @param {Array<object>} props.internships - Entries from `src/data/portfolio.js`.
 */
export default function InternshipTimeline({ internships }) {
  return (
    <div className="relative">
      {/* Gradient spine */}
      <span
        className="absolute bottom-3 left-[17px] top-3 w-px bg-gradient-to-b from-cyan-400 via-indigo-500/50 to-transparent"
        aria-hidden="true"
      />

      <ol className="flex flex-col gap-8">
        {internships.map((item, index) => (
          <motion.li
            key={item.company}
            initial={{ opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="relative pl-16"
          >
            {/* Node marker */}
            <span className="absolute left-0 top-1.5 flex h-9 w-9 items-center justify-center rounded-full border border-cyan-500/30 bg-slate-900 text-cyan-400 shadow-[0_0_18px_rgba(56,189,248,0.3)] light:border-cyan-600/30 light:bg-white light:text-cyan-600 light:shadow-[0_4px_14px_rgba(8,145,178,0.16)]">
              <Briefcase size={15} />
            </span>

            <div className="glass-card group relative z-10 overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10">
              <span
                className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-cyan-400/70 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                aria-hidden="true"
              />
              <h3 className="ink text-lg font-bold transition-colors duration-300 group-hover:text-cyan-300 light:group-hover:text-cyan-700">
                {item.company}
              </h3>
              {item.role && (
                <p className="ink-soft mt-1 text-sm font-semibold">{item.role}</p>
              )}
              <p className="ink-muted mt-1.5 font-mono text-xs tracking-wide">
                {item.duration} · {item.period}
              </p>
              {item.summary && (
                <p className="ink-soft mt-3 text-sm leading-relaxed">{item.summary}</p>
              )}

              {item.workRoute && (
                <button
                  type="button"
                  onClick={() => navigate(item.workRoute)}
                  className="btn btn-outline mt-4 !px-4 !py-2 !text-xs"
                >
                  {item.workLabel ?? 'View my work'}
                  <ArrowUpRight size={14} />
                </button>
              )}
            </div>
          </motion.li>
        ))}
      </ol>
    </div>
  )
}
