import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import { MapPin, Globe, Languages, Smile, Mail, Phone } from 'lucide-react'
import { SiGithub } from 'react-icons/si'

// LinkedIn was removed from simple-icons; kept as inline SVG (fill-based, matches SiGithub)
function LinkedInIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  )
}

import {
  profile,
  skillCategories,
  languages,
  education,
  internships,
  projects,
} from './data/portfolio'
import { alianhubWork } from './data/alianhubWork'
import { innobrainWork } from './data/innobrainWork'
import { getRoute, useRoute } from './router.js'

import Header from './components/Header.jsx'
import HeroSection from './components/HeroSection.jsx'
import Section from './components/Section.jsx'
import SkillCard from './components/SkillCard.jsx'
import ProjectCard from './components/ProjectCard.jsx'
import EducationItem from './components/EducationItem.jsx'
import ContactItem from './components/ContactItem.jsx'
import InternshipTimeline from './components/InternshipTimeline.jsx'
import LoadingScreen from './components/LoadingScreen.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import BackToTop from './components/BackToTop.jsx'
import SakuraRain from './components/SakuraRain.jsx'
import InternshipWorkPage from './components/InternshipWorkPage.jsx'

/* Sub-pages, keyed by route. Anything else falls back to the portfolio. */
const workPages = {
  [alianhubWork.route]: alianhubWork,
  [innobrainWork.route]: innobrainWork,
}

export default function App() {
  const route = useRoute()
  const workPage = workPages[route]
  const isHome = !workPage
  /* Deep link straight to a sub-page: skip the boot screen */
  const [loaded, setLoaded] = useState(() => Boolean(workPages[getRoute()]))
  const [menuOpen, setMenuOpen] = useState(false)
  const lenisRef = useRef(null)
  const pendingAnchorRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const handleLoaded = useCallback(() => setLoaded(true), [])
  /* Mobile drawer links: queue the target, scroll once the drawer closes & Lenis resumes */
  const handleMenuNavigate = useCallback((href) => {
    pendingAnchorRef.current = href
  }, [])

  /* Smooth scrolling (Lenis) — anchors handled natively */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reducedMotion,
      anchors: true,
    })
    lenisRef.current = lenis

    let rafId
    const raf = (time) => {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenisRef.current = null
      lenis.destroy()
    }
  }, [reducedMotion])

  /* Lock scrolling while boot screen or mobile drawer is open */
  useEffect(() => {
    const locked = !loaded || menuOpen
    document.documentElement.classList.toggle('lenis-stopped', locked)
    if (locked) {
      lenisRef.current?.stop()
      return
    }
    lenisRef.current?.start()

    const target = pendingAnchorRef.current
    if (!target) return
    pendingAnchorRef.current = null
    if (lenisRef.current) lenisRef.current.scrollTo(target)
    else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' })
  }, [loaded, menuOpen])

  /* Switching pages: start the new one at the top (but honour a deep link on first load) */
  const firstRouteRef = useRef(true)
  useEffect(() => {
    if (firstRouteRef.current) {
      firstRouteRef.current = false
      return
    }
    if (lenisRef.current) lenisRef.current.scrollTo(0, { immediate: true })
    else window.scrollTo(0, 0)
  }, [route])

  /* Scroll, rather than link to #top: on a work page a plain hash would change
     the route and drop the reader back on the portfolio. */
  const scrollToTop = useCallback(() => {
    if (lenisRef.current) lenisRef.current.scrollTo(0)
    else window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const year = new Date().getFullYear()

  return (
    <div id="top" className="site relative min-h-screen overflow-x-clip">
      {/* Ambient backdrop — grid + breathing glow orbs */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="bg-grid mask-fade-b absolute inset-0" />
        <div className="absolute -top-32 left-1/2 h-[560px] w-[560px] -translate-x-1/2 rounded-full bg-cyan-500/10 blur-[130px] animate-orbit-pulse" />
        <div className="absolute top-1/3 -left-40 h-[420px] w-[420px] rounded-full bg-indigo-600/10 blur-[120px] animate-orbit-pulse [animation-delay:1.5s]" />
        <div className="absolute bottom-0 -right-40 h-[480px] w-[480px] rounded-full bg-teal-500/10 blur-[130px] animate-orbit-pulse [animation-delay:3s]" />
      </div>

      {!reducedMotion && <CustomCursor />}
      <ScrollProgress />

      {/* Cherry blossom petals across every page, behind the content */}
      <SakuraRain active={loaded} />

      <AnimatePresence>
        {!loaded && isHome && <LoadingScreen onComplete={handleLoaded} />}
      </AnimatePresence>

      {workPage && <InternshipWorkPage work={workPage} profile={profile} />}

      {isHome && (
        <>
      <Header profile={profile} loaded={loaded} onMenuOpenChange={setMenuOpen} onNavigate={handleMenuNavigate} />

      <main className="relative z-10">
        <HeroSection profile={profile} active={loaded} />

        {/* ABOUT */}
        <Section id="about" title="About" subtitle="Who I am and where I'm based.">
          <div className="grid gap-6 lg:grid-cols-12">
            <p className="glass-card ink-soft relative z-10 p-6 text-base leading-relaxed md:p-8 md:text-lg lg:col-span-7">
              {profile.about}
              <span
                className="pointer-events-none absolute -top-px left-8 h-px w-24 bg-gradient-to-r from-cyan-400 to-transparent light:from-cyan-600"
                aria-hidden="true"
              />
            </p>

            <dl className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
              {[
                { icon: MapPin, label: 'Location', value: profile.location },
                { icon: Globe, label: 'Nationality', value: profile.nationality },
                { icon: Languages, label: 'Languages', value: languages.join(' · ') },
                { icon: Smile, label: 'Hobbies', value: profile.hobbies.join(', ') },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="glass-card group relative z-10 flex flex-col gap-2 overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-lg hover:shadow-cyan-500/10"
                >
                  <dt className="ink-muted flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.25em]">
                    <Icon size={15} className="text-cyan-400 transition-transform duration-300 group-hover:scale-110 light:text-cyan-600" />
                    {label}
                  </dt>
                  <dd className="ink text-sm font-semibold md:text-base">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        {/* SKILLS */}
        <Section
          id="skills"
          title="Skills"
          subtitle="Tools and technologies I work with."
        >
          <div className="grid gap-6 md:grid-cols-2">
            {skillCategories.map((group, index) => (
              <section
                key={group.category}
                aria-labelledby={`skill-category-${index}`}
                className="glass-card group relative z-10 overflow-hidden p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-cyan-500/30"
              >
                <div
                  className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 blur-2xl transition-opacity duration-500 group-hover:opacity-100 opacity-60"
                  aria-hidden="true"
                />
                <h3
                  id={`skill-category-${index}`}
                  className="ink mb-5 flex items-center gap-2.5 text-lg font-bold"
                >
                  <span className="h-5 w-1 rounded-full bg-gradient-to-b from-cyan-400 to-indigo-500 shadow-[0_0_10px_rgba(56,189,248,0.6)]" />
                  {group.category}
                </h3>
                <ul className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill, skillIndex) => (
                    <SkillCard key={skill} skill={skill} index={skillIndex} />
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </Section>

        {/* INTERNSHIPS */}
        <Section
          id="experience"
          title="Internships"
          subtitle="Hands-on experience in web development teams."
        >
          <InternshipTimeline internships={internships} />
        </Section>

        {/* PROJECTS */}
        <Section
          id="projects"
          title="Projects"
          subtitle="Selected work I've built and shipped."
        >
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <ProjectCard key={project.title} project={project} index={index} />
            ))}
          </div>
        </Section>

        {/* EDUCATION */}
        <Section
          id="education"
          title="Education"
          subtitle="Academic background and results."
        >
          <ul className="flex flex-col gap-5">
            {education.map((item, index) => (
              <EducationItem key={`${item.degree}-${item.year}`} item={item} index={index} />
            ))}
          </ul>
        </Section>

        {/* CONTACT */}
        <Section
          id="contact"
          title="Contact"
          subtitle="Open to internships, freelance, and collaboration."
        >
          <div className="glass-card relative z-10 grid gap-3 p-5 md:grid-cols-2 md:p-6">
            <ContactItem href={`mailto:${profile.email}`}>
              <Mail size={18} />
              {profile.email}
            </ContactItem>

            <ContactItem href={`tel:${profile.phone.replace(/\s/g, '')}`}>
              <Phone size={18} />
              {profile.phone}
            </ContactItem>

            <ContactItem href={profile.github} target="_blank">
              <SiGithub size={18} />
              GitHub · {profile.githubHandle}
            </ContactItem>

            <ContactItem href={profile.linkedin} target="_blank">
              <LinkedInIcon size={18} />
              LinkedIn · {profile.linkedinHandle}
            </ContactItem>

            <p className="ink-muted flex items-start gap-3.5 px-3 py-3 text-sm font-medium md:col-span-2 md:items-center md:px-5 md:py-4">
              <MapPin size={18} className="shrink-0 text-cyan-400 light:text-cyan-600" />
              {profile.address}
            </p>
          </div>
        </Section>
      </main>
        </>
      )}

      <footer className="relative z-10 border-t border-white/10 py-8 light:border-slate-900/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 md:flex-row md:px-8">
          <p className="ink-faint font-mono text-xs">
            © {year} {profile.name}
          </p>
        </div>
      </footer>

      <BackToTop onScrollTop={scrollToTop} />
    </div>
  )
}
