import { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'

/**
 * Light/dark toggle. Owns the persisted theme and applies it to <html>,
 * so any page header can drop it in.
 * @param {object} props
 * @param {string} [props.className] - Extra classes for the button.
 */
export default function ThemeToggle({ className = '' }) {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })

  /* Theme persistence */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
    const metaTheme = document.querySelector('meta[name="theme-color"]')
    if (metaTheme) metaTheme.setAttribute('content', theme === 'light' ? '#f1f5f9' : '#020617')
    try {
      localStorage.setItem('theme', theme)
    } catch {
      /* storage unavailable — ignore */
    }
  }, [theme])

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={`hairline flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 text-cyan-400 transition-all hover:border-cyan-500/50 hover:bg-slate-800 hover:text-cyan-300 active:scale-90 light:bg-white/85 light:text-slate-700 light:shadow-sm light:hover:border-cyan-600/40 light:hover:bg-white light:hover:text-cyan-700 ${className}`}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
      title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, opacity: 0, scale: 0.6 }}
          animate={{ rotate: 0, opacity: 1, scale: 1 }}
          exit={{ rotate: 90, opacity: 0, scale: 0.6 }}
          transition={{ duration: 0.25 }}
          className="flex"
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </motion.span>
      </AnimatePresence>
    </button>
  )
}
