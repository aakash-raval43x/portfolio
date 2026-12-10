import { useState } from 'react'
import { GraduationCap, Calendar, Award, CheckCircle2, FileText } from 'lucide-react'
import { motion } from 'framer-motion'

import DocumentPreview from './DocumentPreview.jsx'

/**
 * One education entry. An entry with a `result` document also gets a button
 * that previews that result in a modal.
 * @param {object} props
 * @param {object} props.item - Entry from `src/data/portfolio.js`.
 * @param {number} [props.index] - Position in the list, for the stagger delay.
 */
export default function EducationItem({ item, index = 0 }) {
  const [previewOpen, setPreviewOpen] = useState(false)

  return (
    <motion.li
      initial={{ opacity: 0, x: -24 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ x: 6 }}
      className="glass-card group flex flex-col justify-between gap-4 p-6 transition-all duration-300 hover:border-cyan-500/30 md:flex-row md:items-center"
    >
      <div className="flex items-start gap-4">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-slate-800/80 text-cyan-400 transition-all duration-300 group-hover:border-cyan-500/40 group-hover:shadow-[0_0_16px_rgba(56,189,248,0.2)] light:border-slate-900/10 light:bg-cyan-50 light:text-cyan-600 light:group-hover:border-cyan-600/40 light:group-hover:shadow-[0_0_16px_rgba(8,145,178,0.18)]">
          <GraduationCap size={22} />
        </div>

        <div>
          <h3 className="ink text-lg font-bold transition-colors duration-300 group-hover:text-cyan-300 md:text-xl light:group-hover:text-cyan-700">
            {item.degree}
          </h3>
          <p className="ink-muted mt-0.5 text-sm font-medium">{item.school}</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2.5 border-t border-white/10 pt-3 font-mono text-xs md:border-t-0 md:pt-0 light:border-slate-900/10">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800/80 px-3 py-1.5 text-slate-300 light:border-slate-900/10 light:bg-slate-100 light:text-slate-700">
          <Calendar size={14} className="text-cyan-400 light:text-cyan-600" /> {item.year}
        </span>
        {item.status && (
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-1.5 font-bold text-emerald-300 light:border-emerald-600/25 light:text-emerald-700">
            <CheckCircle2 size={14} /> {item.status}
          </span>
        )}
        {item.detail && (
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 font-bold text-cyan-300 light:border-cyan-600/25 light:text-cyan-700">
            <Award size={14} /> {item.detail}
          </span>
        )}
        {item.result && (
          <>
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-800/80 px-3 py-1.5 font-bold text-slate-300 transition-all duration-300 hover:border-cyan-500/40 hover:text-cyan-300 active:scale-95 light:border-slate-900/10 light:bg-slate-100 light:text-slate-700 light:hover:border-cyan-600/40 light:hover:text-cyan-700"
            >
              <FileText size={14} /> View result
            </button>

            <DocumentPreview
              open={previewOpen}
              title={`${item.degree} — ${item.result.label}`}
              file={item.result.file}
              onClose={() => setPreviewOpen(false)}
            />
          </>
        )}
      </div>
    </motion.li>
  )
}
