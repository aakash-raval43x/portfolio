export default function ContactItem({ href, target, children }) {
  return (
    <a
      href={href}
      target={target}
      rel={target === '_blank' ? 'noopener noreferrer' : undefined}
      className="glass-card group flex min-w-0 items-center gap-3.5 px-5 py-4 font-medium text-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10 active:scale-[0.99] md:text-base"
    >
      <span className="shrink-0 text-cyan-400 transition-transform duration-300 group-hover:scale-110 light:text-cyan-600">
        {children[0]}
      </span>
      <span className="ink-soft truncate transition-colors duration-300 group-hover:text-cyan-300 light:group-hover:text-cyan-700">
        {children[1]}
      </span>
    </a>
  )
}
