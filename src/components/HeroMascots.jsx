import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

import BlobMascot from './BlobMascot.jsx'

/** Distance in px at which a blob notices the cursor. */
const ALERT_RADIUS = 240

/** Faces a blob can wear. Clicking it swaps to another one. */
const FACES = ['calm', 'wide', 'pill', 'happy', 'wink', 'sleepy', 'starry']

/**
 * Pick a face at random, never the one already showing, so every click is a
 * visible change and the order never repeats itself.
 * @param {string} current - The face to avoid.
 * @returns {string} The next face.
 */
function shuffleFace(current) {
  const options = FACES.filter((name) => name !== current)
  return options[Math.floor(Math.random() * options.length)]
}

/* Tucked into the hero's margins, clear of the copy.
   Phones get the same crew, moved into the free band under the chips. */
const MASCOTS = [
  {
    key: 'cyan',
    face: 'wide',
    variant: 'clover',
    gradient: ['#67e8f9', '#0891b2'],
    float: 7,
    delay: 0,
    travel: 5,
    className:
      'right-[4%] top-2 h-12 w-12 sm:h-14 sm:w-14 lg:right-auto lg:left-[2%] lg:top-[1%] lg:h-16 lg:w-16 xl:h-20 xl:w-20',
  },
  {
    key: 'pink',
    face: 'starry',
    variant: 'blossom',
    gradient: ['#f9a8d4', '#db2777'],
    float: 8.5,
    delay: 1.1,
    travel: 4,
    className:
      'left-[5%] top-1 h-9 w-9 sm:h-12 sm:w-12 lg:left-[54%] lg:top-[2%] lg:h-16 lg:w-16',
  },
  {
    key: 'teal',
    face: 'calm',
    variant: 'flower',
    gradient: ['#5eead4', '#0d9488'],
    float: 6.4,
    delay: 2.2,
    className:
      /* Below 375px the hero buttons reflow onto one row and take this spot */
      'bottom-[19%] left-[48%] h-11 w-11 sm:h-14 sm:w-14 lg:bottom-[1%] lg:left-[7%] lg:h-14 lg:w-14 xl:h-[68px] xl:w-[68px]',
  },
  {
    key: 'violet',
    face: 'wink',
    variant: 'squircle',
    gradient: ['#f0abfc', '#7c3aed'],
    float: 9.2,
    delay: 0.6,
    className:
      'bottom-[9%] right-[4%] h-12 w-12 sm:h-14 sm:w-14 lg:bottom-[4%] lg:right-[16%] lg:h-16 lg:w-16',
  },
  /* The last two only appear where there is room to spare */
  {
    key: 'lime',
    variant: 'hex',
    gradient: ['#d9f99d', '#65a30d'],
    face: 'pill',
    float: 7.8,
    delay: 1.7,
    className: 'hidden lg:block lg:right-[3%] lg:top-[28%] lg:h-14 lg:w-14 xl:h-16 xl:w-16',
  },
  {
    key: 'amber',
    variant: 'pebble',
    gradient: ['#fde68a', '#f59e0b'],
    face: 'happy',
    float: 6.8,
    delay: 3,
    className: 'hidden lg:block lg:bottom-[5%] lg:left-[31%] lg:h-12 lg:w-12 xl:h-14 xl:w-14',
  },
]

/* Anything in the hero a blob must never sit on top of */
const CONTENT = 'h1, p, a, button, span'

/* Room left around a blob: extra above, because it floats upward */
const MARGIN = { x: 6, top: 16, bottom: 6 }

/**
 * Work out which blobs would land on top of hero content at the current size,
 * so they can step aside. Hand-tuned breakpoints could not keep up with the
 * copy reflowing — the headline retypes, buttons and chips rewrap — so each
 * blob is measured against what is actually on screen.
 *
 * @param {HTMLElement} layer - The mascot layer; its children are the blobs.
 * @returns {Set<string>} Keys of the blobs that have to hide.
 */
function findCollisions(layer) {
  const hero = layer.parentElement
  if (!hero) return new Set()

  const targets = [...hero.querySelectorAll(CONTENT)]
    .filter((el) => !layer.contains(el))
    .map((el) => el.getBoundingClientRect())
    .filter((rect) => rect.width > 0 && rect.height > 0)

  const colliding = new Set()
  for (const slot of layer.children) {
    const rect = slot.getBoundingClientRect()
    /* Zero width means a breakpoint already took it out of the layout */
    if (rect.width === 0) continue

    const left = rect.left - MARGIN.x
    const right = rect.right + MARGIN.x
    const top = rect.top - MARGIN.top
    const bottom = rect.bottom + MARGIN.bottom
    const clear = rect.left >= 0 && rect.right <= window.innerWidth

    const hits = targets.some(
      (t) => !(t.right <= left || t.left >= right || t.bottom <= top || t.top >= bottom),
    )
    if (hits || !clear) colliding.add(slot.dataset.blob)
  }
  return colliding
}

/**
 * One blob, tracking the cursor from wherever it happens to sit.
 * @param {object} props
 * @param {object} props.mascot - Entry from MASCOTS.
 * @param {{x: number, y: number} | null} props.pointer - Viewport cursor position.
 * @param {boolean} props.still - Skip motion entirely.
 * @param {boolean} props.hidden - It would cover hero content, so fade it out.
 */
function TrackingMascot({ mascot, pointer, still, hidden }) {
  const ref = useRef(null)
  const [look, setLook] = useState({ x: 0, y: 0 })
  const [alert, setAlert] = useState(false)
  const [face, setFace] = useState(mascot.face ?? 'calm')

  useEffect(() => {
    const el = ref.current
    if (!el || !pointer) return
    const rect = el.getBoundingClientRect()
    const dx = pointer.x - (rect.left + rect.width / 2)
    const dy = pointer.y - (rect.top + rect.height / 2)
    const distance = Math.hypot(dx, dy) || 1
    /* Normalise to -1 to 1 so the eyes travel a fixed amount however far the cursor is */
    setLook({ x: dx / distance, y: dy / distance })
    setAlert(distance < ALERT_RADIUS)
  }, [pointer])

  return (
    <div
      ref={ref}
      data-blob={mascot.key}
      /* Kept in the layout while hidden, so it can measure its way back in */
      className={`absolute transition-opacity duration-200 ${
        hidden ? 'invisible opacity-0' : 'opacity-100'
      } ${mascot.className}`}
    >
      <BlobMascot
        variant={mascot.variant}
        expression={face}
        onClick={() => setFace(shuffleFace)}
        gradient={mascot.gradient}
        float={mascot.float}
        travel={mascot.travel}
        delay={mascot.delay}
        look={look}
        alert={alert}
        still={still}
        className="inset-0 h-full w-full"
      />
    </div>
  )
}

/**
 * A small crew of blob characters floating around the hero. Decoration only -
 * the layer never takes pointer events, so nothing underneath is blocked.
 */
export default function HeroMascots() {
  const reducedMotion = useReducedMotion()
  const [pointer, setPointer] = useState(null)
  const [colliding, setColliding] = useState(() => new Set())
  const layerRef = useRef(null)

  /* Re-measure whenever the hero can have reflowed */
  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return undefined

    let timer = 0
    const measure = () => {
      timer = 0
      const next = findCollisions(layer)
      setColliding((current) =>
        current.size === next.size && [...next].every((key) => current.has(key)) ? current : next,
      )
    }
    /* A timer, not requestAnimationFrame: rAF is throttled in a background tab,
       and the guard has to have run before the page is first looked at */
    const schedule = () => {
      if (!timer) timer = setTimeout(measure, 80)
    }

    schedule()
    const observer = new ResizeObserver(schedule)
    const hero = layer.parentElement
    /* The hero itself, plus the copy inside it: the headline retypes and the
       buttons rewrap without the section ever changing size */
    for (const el of [hero, hero?.querySelector('.z-10')]) {
      if (el) observer.observe(el)
    }
    document.fonts?.ready.then(schedule).catch(() => {})
    window.addEventListener('resize', schedule)
    window.addEventListener('orientationchange', schedule)
    /* A tab opened in the background lays out without us seeing it */
    document.addEventListener('visibilitychange', schedule)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', schedule)
      window.removeEventListener('orientationchange', schedule)
      document.removeEventListener('visibilitychange', schedule)
      if (timer) clearTimeout(timer)
    }
  }, [])

  /* One rAF-throttled listener for the whole crew */
  useEffect(() => {
    if (reducedMotion) return undefined
    let frame = 0
    const onMove = (e) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        setPointer({ x: e.clientX, y: e.clientY })
      })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [reducedMotion])

  /* The layer sits above the copy (z-10) so every blob is clickable, but it is
     click-through: only the blobs themselves take a pointer, and they are
     positioned clear of the copy, so nothing is ever covered. */
  return (
    <div
      ref={layerRef}
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {MASCOTS.map((mascot) => (
        <TrackingMascot
          key={mascot.key}
          mascot={mascot}
          pointer={pointer}
          still={Boolean(reducedMotion)}
          hidden={colliding.has(mascot.key)}
        />
      ))}
    </div>
  )
}
