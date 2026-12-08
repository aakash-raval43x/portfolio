import { useEffect, useState } from 'react'
import { Sun, Moon, Menu, X, ArrowUpRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#experience', label: 'Experience' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]

/**
 * Sticky site header with desktop nav, theme toggle, and a swipeable mobile drawer.
 * @param {object} props
 * @param {object} props.profile - Profile data (name, shortName).
 * @param {boolean} [props.loaded] - Whether the boot screen has finished.
 * @param {(open: boolean) => void} [props.onMenuOpenChange] - Notified when the drawer opens/closes.
 * @param {(href: string) => void} [props.onNavigate] - Receives the anchor picked in the drawer, to smooth-scroll after it closes.
 */
export default function Header({ profile, loaded = true, onMenuOpenChange, onNavigate }) {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('about')
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })

  /* Scroll state + active-section spy */
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24)

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        setActiveSection('contact')
        return
      }

      const sections = navLinks.map((link) => link.href.substring(1))
      for (const sectionId of sections) {
        const el = document.getElementById(sectionId)
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 160 && rect.bottom >= 160) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  /* Lock background scroll, sync Lenis, & close drawer on Escape */
  useEffect(() => {
    onMenuOpenChange?.(menuOpen)
    if (!menuOpen) return undefined
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [menuOpen, onMenuOpenChange])

  /* Close the drawer when the viewport grows to desktop, so scroll isn't left locked */
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => {
      if (e.matches) setMenuOpen(false)
    }
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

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
  const closeMenu = () => setMenuOpen(false)
  /* Drawer links: skip the instant native jump; App smooth-scrolls once the drawer closes */
  const handleDrawerLink = (e, href) => {
    e.preventDefault()
    window.history.pushState(null, '', href)
    onNavigate?.(href)
    closeMenu()
  }

  return (
    <>
      <motion.header
        initial={{ y: -70, opacity: 0 }}
        animate={loaded ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`nav-glass sticky top-0 z-[100] w-full transition-all duration-300 ${
          scrolled ? 'py-2.5 shadow-lg shadow-slate-950/30 light:shadow-slate-900/10' : 'py-4'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 md:px-8">
          {/* Brand */}
          <a
            href="#top"
            onClick={closeMenu}
            className="group flex items-center gap-1 font-mono text-xl font-bold tracking-tight text-slate-100 transition-opacity hover:opacity-85 light:text-slate-900"
            aria-label="Back to top"
          >
            <span className="text-cyan-400 transition-transform duration-300 group-hover:-translate-x-0.5 light:text-cyan-600">&lt;</span>
            <span>{profile.shortName}</span>
            <span className="text-cyan-400 transition-transform duration-300 group-hover:translate-x-0.5 light:text-cyan-600"> /&gt;</span>
          </a>

          <div className="flex items-center gap-3">
            {/* Desktop nav */}
            <nav
              className="hairline hidden items-center gap-0.5 rounded-full bg-slate-900/60 p-1.5 shadow-inner backdrop-blur-md md:flex light:bg-white/85 light:shadow-sm light:shadow-slate-900/5"
              aria-label="Primary navigation"
            >
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1)
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className={`relative rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                      isActive
                        ? 'text-cyan-300 light:text-cyan-700'
                        : 'text-slate-400 hover:text-slate-100 light:text-slate-600 light:hover:text-slate-950'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 rounded-full border border-cyan-500/30 bg-cyan-500/10 shadow-[0_0_14px_rgba(56,189,248,0.25)] light:border-cyan-600/25 light:bg-cyan-500/12 light:shadow-[0_0_12px_rgba(8,145,178,0.12)]"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                  </a>
                )
              })}
            </nav>

            <a
              href="#contact"
              className="btn btn-primary hidden !px-4 !py-2 !text-xs lg:inline-flex"
            >
              Hire Me
              <ArrowUpRight size={14} />
            </a>

            {/* Theme toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="hairline flex h-10 w-10 items-center justify-center rounded-full bg-slate-900/80 text-cyan-400 transition-all hover:border-cyan-500/50 hover:bg-slate-800 hover:text-cyan-300 active:scale-90 light:bg-white/85 light:text-slate-700 light:shadow-sm light:hover:border-cyan-600/40 light:hover:bg-white light:hover:text-cyan-700"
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

            {/* Mobile toggle */}
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              className="hairline flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900/80 text-slate-200 transition-all hover:border-cyan-500/40 hover:text-cyan-300 active:scale-90 md:hidden light:bg-white/85 light:text-slate-700 light:shadow-sm light:hover:border-cyan-600/40 light:hover:text-cyan-700"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile drawer backdrop */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMenu}
            className="fixed inset-0 z-[110] bg-slate-950/60 backdrop-blur-sm md:hidden light:bg-slate-900/25"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      {/* Mobile drawer (swipe right to close) */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 220 }}
            drag="x"
            dragDirectionLock
            dragSnapToOrigin
            dragConstraints={{ left: 0, right: 320 }}
            dragElastic={{ left: 0, right: 0.35 }}
            data-lenis-prevent
            onDragEnd={(_, info) => {
              if (info.offset.x > 80 || info.velocity.x > 350) closeMenu()
            }}
            className="hairline fixed right-0 top-0 z-[120] flex h-dvh w-72 touch-pan-y flex-col justify-between border-l bg-slate-950/95 p-6 backdrop-blur-2xl md:hidden light:bg-white/95"
          >
            <div>
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-6 light:border-slate-900/10">
                <span className="flex items-center gap-1 font-mono text-lg font-bold text-slate-100 light:text-slate-900">
                  <span className="text-cyan-400 light:text-cyan-600">&lt;</span>
                  {profile.shortName}
                  <span className="text-cyan-400 light:text-cyan-600"> /&gt;</span>
                </span>
                <button
                  type="button"
                  onClick={closeMenu}
                  className="rounded-lg p-1 text-slate-400 transition-colors hover:text-white light:text-slate-500 light:hover:text-slate-900"
                  aria-label="Close menu"
                >
                  <X size={20} />
                </button>
              </div>

              <nav className="flex flex-col gap-2" aria-label="Mobile navigation">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => handleDrawerLink(e, link.href)}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 * i, duration: 0.3 }}
                    className={`rounded-xl px-4 py-3 text-sm font-semibold transition-all ${
                      activeSection === link.href.substring(1)
                        ? 'border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 light:border-cyan-600/25 light:bg-cyan-500/10 light:text-cyan-700'
                        : 'text-slate-300 hover:bg-slate-900 hover:text-white light:text-slate-700 light:hover:bg-slate-100 light:hover:text-slate-950'
                    }`}
                  >
                    {link.label}
                  </motion.a>
                ))}
              </nav>

              <a
                href="#contact"
                onClick={(e) => handleDrawerLink(e, '#contact')}
                className="btn btn-primary mt-6 w-full !py-3 !text-xs"
              >
                Hire Me
                <ArrowUpRight size={14} />
              </a>
            </div>

            <div className="pt-6 text-center font-mono text-xs text-slate-500 light:text-slate-600">
              © {new Date().getFullYear()} {profile.name}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
