import { useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

import BlobMascot from './BlobMascot.jsx'
import usePointer from './usePointer.js'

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

/* Anything a blob must never sit on top of */
const CONTENT = 'h1, p, a, button, span'

/* Room left around a blob: extra above, because it floats upward */
const MARGIN = { x: 6, top: 16, bottom: 6 }

/**
 * Work out which blobs would land on top of their neighbours' content at the
 * current size,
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
    if (!el || !pointer || hidden) return
    const rect = el.getBoundingClientRect()
    /* Blobs further down the page need not watch a cursor nobody is pointing at them */
    if (rect.bottom < 0 || rect.top > window.innerHeight) return
    const dx = pointer.x - (rect.left + rect.width / 2)
    const dy = pointer.y - (rect.top + rect.height / 2)
    const distance = Math.hypot(dx, dy) || 1
    /* Normalise to -1 to 1 so the eyes travel a fixed amount however far the cursor is */
    setLook({ x: dx / distance, y: dy / distance })
    setAlert(distance < ALERT_RADIUS)
  }, [pointer, hidden])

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
 * A small crew of blob characters floating in the margins of whatever contains
 * them. Drop it into any positioned element; the blobs find their own room.
 *
 * @param {object} props
 * @param {Array<object>} props.crew - Entries from blobCrews.js.
 */
export default function BlobCompanions({ crew }) {
  const reducedMotion = useReducedMotion()
  const pointer = usePointer(!reducedMotion)
  const [colliding, setColliding] = useState(() => new Set())
  const layerRef = useRef(null)

  /* Re-measure whenever the surroundings can have reflowed */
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
    const host = layer.parentElement
    if (host) {
      observer.observe(host)
      /* And the copy inside it: a headline that retypes or buttons that rewrap
         move things around without the container itself changing size */
      for (const child of host.children) {
        if (child !== layer) observer.observe(child)
      }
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

  /* The layer sits above the copy so every blob is clickable, but it is
     click-through: only the blobs themselves take a pointer, and they stand
     clear of the copy, so nothing is ever covered. */
  return (
    <div
      ref={layerRef}
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {crew.map((mascot) => (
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
