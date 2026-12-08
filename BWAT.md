# BWAT.md

This file provides guidance to Bwat when working with code in this repository.

## Tech Stack

- **React 19 + Vite 6** (SWC plugin) — plain `.jsx`, **no TypeScript**, no router. Dev server runs on `http://localhost:5173`.
- **CSS**: single hand-written stylesheet `src/App.css` (no Tailwind, no CSS modules, no styled-components). `src/index.css` is only a tiny reset.
- **lucide-react** for all icons (imported per component, e.g. `Sun`, `Moon`, `Terminal`).
- **ESLint 9** flat config (`eslint.config.js`) with react-hooks + react-refresh rules.

## Brand Identity

All tokens are CSS custom properties defined in `src/App.css` (dark theme is the default in `:root, :root[data-theme='dark']`; light values override in `:root[data-theme='light']`). **Never hardcode hex in components — use the vars.**

**Colors** (dark / light values):
- Background body: `--bg-body` `#0b0f19` / `#f8fafc`
- Surface: `--bg-surface` `#111827` / `#ffffff`; cards `--bg-card` `rgba(17,24,39,0.65)` / `rgba(255,255,255,0.8)`
- Foreground: `--ink` `#f8fafc` / `#0f172a`; soft `--ink-soft` `#cbd5e1` / `#334155`; muted `--muted` `#94a3b8` / `#64748b`
- Borders: `--line` `rgba(255,255,255,0.08)` / `rgba(15,23,42,0.08)`; bright variant `--line-bright`
- Accents: cyan `--accent-cyan` `#38bdf8` / `#0284c7`, teal `--accent-teal` `#2dd4bf` / `#0d9488`, indigo `--accent-indigo` `#818cf8` / `#4f46e5`
- Signature gradient `--accent-gradient`: `linear-gradient(135deg, #38bdf8 0%, #2dd4bf 50%, #818cf8 100%)` (light: `#0284c7 → #0d9488 → #4f46e5`); glow `--accent-glow`
- Primary button text is hardcoded dark `#0b0f19` on the gradient (`.btn--primary`)

**Typography**:
- Display / headings: `'Space Grotesk', sans-serif` (`--display`, weights 500/700)
- Body: `'Plus Jakarta Sans', sans-serif` (`--body`, weights 400–800)
- Mono: `'Fira Code', monospace` (`--mono`, weights 400/500) — used for brand, terminal card, tech badges

**Geometry**:
- Radius: `--radius-sm` 8px, `--radius-md` 12px, `--radius-lg` 18px
- Layout: `--max-w` 1150px container; `--nav-h` 4.5rem sticky nav
- Type scale driven by `clamp()` (e.g. hero title `clamp(2.5rem, 6.5vw, 4.5rem)`)

**Visual language**: "Dark-first developer portfolio — glassmorphism cards (backdrop-filter blur), cyan→teal→indigo gradient accents, glowing blurred background orbs, terminal-window motif in the hero, 8–18px rounded corners, hover lift + glow shadows, reveal-on-scroll animations." Theme is dark by default with a light variant toggled via `data-theme` on `<html>`.

## Coding Conventions

- One component per file in `src/components/`, default-exported function components; `.jsx` extension (no `.tsx`).
- **Content is data-driven**: all profile/skills/education/projects content lives in `src/data/portfolio.js` (named exports). Edit content there, not in JSX.
- **All styling goes in `src/App.css`** using BEM-ish names (`nav__links`, `project-card__desc`, `btn--primary`). Components carry `className` only.
- Use CSS variables from App.css; define new color/font values in **both** the dark `:root` block and the light `:root[data-theme='light']` block.
- Icons come from `lucide-react`; inline `<svg>` only where lucide has no equivalent (social/contact icons in App.jsx).
- `no-unused-vars` is an error with `varsIgnorePattern: '^[A-Z_]'` — lowercase unused imports fail `npm run lint`.

## Architecture Notes

- Single-page portfolio: `src/App.jsx` composes `Header` + `HeroSection` + one `Section` per content block (About, Skills, Internships, Projects, Education, Contact), all rendered from `src/data/portfolio.js`.
- **Theme system**: `Header.jsx` reads `localStorage.getItem('theme')` (default `'dark'`) and sets `data-theme` on `<html>`. App.css keys light overrides off `:root[data-theme='light']`; dark values are the bare `:root` default, so no flash-of-light before JS runs.
- **Reveal-on-scroll**: `App.jsx` mounts an `IntersectionObserver` once over all `.reveal` elements and toggles `.active` (which flips `opacity: 0 → 1`). Only elements present at mount are observed — dynamically inserted content won't reveal.
- Section components take `title`/`subtitle` props and render `<h2>`/`<p>`; every section is an anchor target matching the nav links (`#about`, `#skills`, …).

## Commands

- `npm run dev` — Vite dev server on `http://localhost:5173`
- `npm run build` — production build to `dist/`
- `npm run lint` — ESLint check (must pass before considering work done)
- First run on a fresh clone requires `npm install` (node_modules is not committed).

## Gotchas

- **The folder is named "Next.js" but this is a plain Vite app** — no Next.js APIs, no `node_modules/next`. `AGENTS.md`/`CLAUDE.md` contain a "nextjs-agent-rules" banner about breaking Next.js changes; it's stale and inapplicable here — ignore it.
- **Font mismatch**: `index.html` loads Manrope/Syne from Google Fonts, but the CSS actually uses Space Grotesk / Plus Jakarta Sans / Fira Code (imported via `@import` at the top of `App.css`). App.css is authoritative; the `index.html` font links are unused leftovers (as are `public/next.svg`, `vercel.svg`, `file.svg`, `globe.svg`, `window.svg`).
- **Undefined `--border` var**: `.skills-category` uses `var(--border)` which is never defined — the border silently falls back. Use `var(--line)`.
- **Several classes used in JSX have no CSS definitions** and render unstyled: `.section__head` (Section.jsx — styled equivalent is `.section__header`/`.section__title`), `.reveal-left` / `.reveal-right` / `.reveal-zoom` / `.reveal-fade-up` / `.delay-N` (all reveals behave identically), `.flex-icon`, `.flex-align`, `.hero__glow-bg`, `.section--fade-in`. Add CSS for them or remove the classes.
- Resume button links to `/AAKASH_RESUME.pdf` (exists in `public/`). If you change the resume, keep that filename.
- Data quirk: `'Bootstrap'` appears in both the Frontend and Backend skill categories in `src/data/portfolio.js`.
- Google Fonts are fetched from the CDN at runtime — the styled typography needs network on first load.
