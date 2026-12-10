import { ArrowUpRight, ExternalLink, Folder } from 'lucide-react'
import { motion } from 'framer-motion'
import { SiGithub } from 'react-icons/si'

import { navigate } from '../router.js'

/**
 * Card for one project. A project with a `workRoute` also gets a button
 * through to its detailed work page.
 * @param {object} props
 * @param {object} props.project - Entry from `src/data/portfolio.js`.
 * @param {number} [props.index] - Position in the grid, for the stagger delay.
 */
export default function ProjectCard({ project, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className="glass-card group relative flex h-full flex-col justify-between overflow-hidden p-6 transition-all duration-300 hover:border-cyan-500/40 hover:shadow-2xl hover:shadow-cyan-500/10 md:p-8"
    >
      {/* Top light beam + corner glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

      <div>
        <div className="mb-6 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-slate-800/80 text-cyan-400 transition-all duration-300 group-hover:border-cyan-500/50 group-hover:shadow-[0_0_16px_rgba(56,189,248,0.25)] light:border-slate-900/10 light:bg-cyan-50 light:text-cyan-600 light:group-hover:border-cyan-600/40 light:group-hover:shadow-[0_0_16px_rgba(8,145,178,0.18)]">
            <Folder size={22} />
          </div>

          <div className="flex items-center gap-2">
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/10 bg-slate-800/50 p-2.5 text-slate-400 transition-all duration-300 hover:border-cyan-500/40 hover:bg-slate-800 hover:text-cyan-300 light:border-slate-900/10 light:bg-slate-100 light:text-slate-600 light:hover:border-cyan-600/40 light:hover:bg-white light:hover:text-cyan-700"
                aria-label={`View source code for ${project.title}`}
              >
                <SiGithub size={18} />
              </a>
            )}

            {project.link && project.link !== '#' && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-xl border border-white/10 bg-slate-800/50 p-2.5 text-slate-400 transition-all duration-300 hover:border-cyan-500/40 hover:bg-slate-800 hover:text-cyan-300 light:border-slate-900/10 light:bg-slate-100 light:text-slate-600 light:hover:border-cyan-600/40 light:hover:bg-white light:hover:text-cyan-700"
                aria-label={`View live demo for ${project.title}`}
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        <h3 className="ink mb-3 text-xl font-bold transition-colors duration-300 group-hover:text-cyan-300 md:text-2xl light:group-hover:text-cyan-700">
          {project.title}
        </h3>
        <p className="ink-soft mb-6 text-sm leading-relaxed md:text-base">{project.description}</p>

        {project.workRoute && (
          <button
            type="button"
            onClick={() => navigate(project.workRoute)}
            className="btn btn-outline mb-6 !px-4 !py-2 !text-xs"
          >
            {project.workLabel ?? 'See my work'}
            <ArrowUpRight size={14} />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 border-t border-white/10 pt-4 light:border-slate-900/10">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-cyan-500/20 bg-cyan-500/5 px-3 py-1 font-mono text-xs font-medium text-cyan-300 transition-colors duration-300 group-hover:border-cyan-500/40 light:border-cyan-600/25 light:bg-cyan-500/10 light:text-cyan-700 light:group-hover:border-cyan-600/40"
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  )
}
