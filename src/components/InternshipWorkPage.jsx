import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowUpRight,
  BadgeCheck,
  Building2,
  CalendarDays,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react'
import { SiGithub } from 'react-icons/si'

import ThemeToggle from './ThemeToggle.jsx'
import BlobCompanions from './BlobCompanions.jsx'
import { marginCrew } from './blobCrews.js'
import { HOME_ROUTE, navigate } from '../router.js'

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-70px' },
}

/**
 * Standalone page detailing the work done during one internship.
 * Written for recruiters and HR: plain-language summary, live links, then skills.
 *
 * @param {object} props
 * @param {object} props.work - Content from a work module in `src/data/`.
 * @param {object} props.profile - Profile data, for the contact footer.
 */
export default function InternshipWorkPage({ work, profile }) {
  const goHome = () => navigate(HOME_ROUTE)

  return (
    <>
      {/* Slim page header */}
      <header className="nav-glass sticky top-0 z-[100] w-full py-3">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 md:px-8">
          <button type="button" onClick={goHome} className="btn btn-ghost !px-4 !py-2 !text-xs">
            <ArrowLeft size={14} />
            Back to portfolio
          </button>

          <div className="flex items-center gap-3">
            <span className="ink-muted hidden font-mono text-[11px] uppercase tracking-[0.3em] sm:inline">
              {work.pageLabel}
            </span>
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* The companions need the full page width to stand in the margins,
          so they sit outside the centred column */}
      <div className="relative">
        <BlobCompanions crew={marginCrew(work.route)} />

        <main className="relative z-10 mx-auto max-w-5xl px-4 pb-20 pt-12 md:px-8 md:pb-28 md:pt-16">
          {/* ── Intro ─────────────────────────────────────────────── */}
          <motion.section {...fadeUp} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <p className="kicker mb-3">// internship work</p>
            <h1 className="ink text-3xl font-bold leading-tight tracking-tight md:text-5xl">
              {work.role} at{' '}
              <span className="text-gradient">{work.company}</span>
            </h1>
            <p className="ink-soft mt-4 max-w-3xl text-base md:text-lg">{work.tagline}</p>

            <ul className="mt-6 flex flex-wrap gap-2.5">
              <li className="glass-chip ink-soft">
                <Building2 size={14} className="text-cyan-400 light:text-cyan-600" />
                {work.company}
              </li>
              <li className="glass-chip ink-soft">
                <CalendarDays size={14} className="text-cyan-400 light:text-cyan-600" />
                {work.period}
              </li>
              <li className="glass-chip ink-soft">
                <MapPin size={14} className="text-cyan-400 light:text-cyan-600" />
                {work.location}
              </li>
            </ul>
          </motion.section>

          {/* ── At a glance ───────────────────────────────────────── */}
          <motion.dl
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {work.highlights.map(({ label, value }) => (
              <div key={label} className="glass-card p-5">
                <dt className="ink-muted font-mono text-[10px] font-medium uppercase tracking-[0.25em]">
                  {label}
                </dt>
                <dd className="ink mt-2 text-sm font-semibold md:text-base">{value}</dd>
              </div>
            ))}
          </motion.dl>

          {/* ── Summary ───────────────────────────────────────────── */}
          <motion.section
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14"
            aria-labelledby="overview-heading"
          >
            <SectionHeading id="overview-heading" icon={Sparkles} title="Overview" />
            <div className="glass-card mt-5 flex flex-col gap-4 p-6 md:p-8">
              <p className="ink-soft text-base leading-relaxed">{work.summary}</p>
              <p className="ink-muted text-sm leading-relaxed md:text-base">{work.context}</p>
            </div>
          </motion.section>

          {/* ── Live work ─────────────────────────────────────────── */}
          <section className="mt-14" aria-labelledby="live-work-heading">
            <motion.div {...fadeUp} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <SectionHeading
                id="live-work-heading"
                icon={BadgeCheck}
                title={work.workSection.title}
                subtitle={work.workSection.subtitle}
              />
            </motion.div>

            <div className="mt-6 flex flex-col gap-6">
              {work.liveWork.map((item, index) => (
                <motion.article
                  key={item.title}
                  {...fadeUp}
                  transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-card group relative overflow-hidden p-6 md:p-8"
                >
                  <span
                    className="pointer-events-none absolute -top-24 right-0 h-48 w-48 rounded-full bg-gradient-to-br from-cyan-500/10 to-indigo-500/10 blur-2xl"
                    aria-hidden="true"
                  />

                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <h3 className="ink text-xl font-bold md:text-2xl">{item.title}</h3>
                    <span className="glass-chip ink-soft shrink-0">
                      <span className="pulse-dot" aria-hidden="true" />
                      {item.status}
                    </span>
                  </div>

                  <p className="ink-soft mt-4 text-sm leading-relaxed md:text-base">{item.plain}</p>

                  <h4 className="ink-muted mt-6 font-mono text-[11px] font-medium uppercase tracking-[0.25em]">
                    What I worked on
                  </h4>
                  <ul className="mt-3 flex flex-col gap-2.5">
                    {item.work.map((line) => (
                      <li key={line} className="ink-soft flex gap-3 text-sm leading-relaxed">
                        <span
                          className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500"
                          aria-hidden="true"
                        />
                        {line}
                      </li>
                    ))}
                  </ul>

                  <ul className="mt-6 flex flex-wrap gap-2">
                    {item.stack.map((tech) => (
                      <li key={tech} className="chip">
                        {tech}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-3">
                    {item.links.map((link) => (
                      <a
                        key={link.href}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline !px-5 !py-2.5 !text-xs"
                      >
                        {link.label}
                        {link.icon === 'github' ? <SiGithub size={14} /> : <ExternalLink size={14} />}
                      </a>
                    ))}
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* ── Skills ────────────────────────────────────────────── */}
          <section className="mt-14" aria-labelledby="skills-heading">
            <motion.div {...fadeUp} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <SectionHeading
                id="skills-heading"
                icon={GraduationCap}
                title="Skills I built here"
                subtitle="Grouped the way a hiring team reads them."
              />
            </motion.div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              {work.skills.map((group, index) => (
                <motion.section
                  key={group.category}
                  {...fadeUp}
                  transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  aria-labelledby={`skill-group-${index}`}
                  className="glass-card p-6"
                >
                  <h3
                    id={`skill-group-${index}`}
                    className="ink flex items-center gap-2.5 text-lg font-bold"
                  >
                    <span className="h-5 w-1 rounded-full bg-gradient-to-b from-cyan-400 to-indigo-500 shadow-[0_0_10px_rgba(56,189,248,0.6)]" />
                    {group.category}
                  </h3>
                  <p className="ink-muted mt-2 text-sm">{group.summary}</p>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.section>
              ))}
            </div>
          </section>

          {/* ── Learnings ─────────────────────────────────────────── */}
          <section className="mt-14" aria-labelledby="learnings-heading">
            <motion.div {...fadeUp} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
              <SectionHeading
                id="learnings-heading"
                icon={Lightbulb}
                title="What I learned"
                subtitle="The lessons that changed how I build."
              />
            </motion.div>

            <ol className="mt-6 grid gap-5 md:grid-cols-2">
              {work.learnings.map((item, index) => (
                <motion.li
                  key={item.title}
                  {...fadeUp}
                  transition={{ duration: 0.6, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="glass-card p-6"
                >
                  <span className="ink-faint font-mono text-xs">
                    0{index + 1}
                  </span>
                  <h3 className="ink mt-2 text-base font-bold md:text-lg">{item.title}</h3>
                  <p className="ink-soft mt-2 text-sm leading-relaxed">{item.detail}</p>
                </motion.li>
              ))}
            </ol>
          </section>

          {/* ── Closing / contact ─────────────────────────────────── */}
          <motion.section
            {...fadeUp}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="glass-card mt-14 p-6 md:p-8"
            aria-labelledby="closing-heading"
          >
            <h2 id="closing-heading" className="ink text-xl font-bold md:text-2xl">
              Want the detail?
            </h2>
            <p className="ink-soft mt-3 text-sm leading-relaxed md:text-base">{work.closing}</p>

            <div className="mt-6 flex flex-wrap gap-3">
              <a href={`mailto:${profile.email}`} className="btn btn-primary !px-5 !py-2.5 !text-xs">
                <Mail size={14} />
                {profile.email}
              </a>
              <button type="button" onClick={goHome} className="btn btn-ghost !px-5 !py-2.5 !text-xs">
                Back to portfolio
                <ArrowUpRight size={14} />
              </button>
            </div>
          </motion.section>
        </main>
      </div>
    </>
  )
}

/**
 * Shared heading block for the page sections.
 * @param {object} props
 * @param {string} props.id - Heading id, for aria-labelledby.
 * @param {Function} props.icon - lucide-react icon component.
 * @param {string} props.title - Heading text.
 * @param {string} [props.subtitle] - Optional supporting line.
 */
function SectionHeading({ id, icon: Icon, title, subtitle }) {
  return (
    <div>
      <h2 id={id} className="ink flex items-center gap-3 text-2xl font-bold tracking-tight md:text-3xl">
        <span className="hairline flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-900/70 text-cyan-400 light:bg-white/85 light:text-cyan-600">
          <Icon size={17} />
        </span>
        {title}
      </h2>
      {subtitle && <p className="ink-muted mt-2 text-sm md:ml-12 md:text-base">{subtitle}</p>}
    </div>
  )
}
