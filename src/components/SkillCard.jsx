import { motion } from 'framer-motion'

export default function SkillCard({ skill, index = 0 }) {
  return (
    <motion.li
      initial={{ opacity: 0, scale: 0.88 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.35, delay: index * 0.045 }}
      whileHover={{ scale: 1.06, y: -3 }}
      className="hairline group flex cursor-default items-center justify-between gap-3 rounded-xl bg-slate-900/70 px-4 py-2.5 backdrop-blur-md transition-colors duration-300 hover:border-cyan-500/50 hover:bg-slate-800/80 hover:shadow-[0_0_20px_rgba(56,189,248,0.12)] light:bg-slate-100/90 light:hover:border-cyan-600/40 light:hover:bg-white light:hover:shadow-[0_4px_14px_rgba(8,145,178,0.12)]"
    >
      <span className="text-sm font-semibold text-slate-200 transition-colors duration-300 group-hover:text-cyan-300 light:text-slate-800 light:group-hover:text-cyan-700">
        {skill}
      </span>
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-slate-600 transition-all duration-300 group-hover:bg-cyan-400 group-hover:shadow-[0_0_10px_rgba(56,189,248,0.9)] light:bg-slate-400 light:group-hover:bg-cyan-600" />
    </motion.li>
  )
}
