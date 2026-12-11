import { useEffect, useState } from 'react'

/* One listener for every blob on the page, rather than one each. */
const subscribers = new Set()
let frame = 0

function broadcast(event) {
  if (frame) return
  frame = requestAnimationFrame(() => {
    frame = 0
    const position = { x: event.clientX, y: event.clientY }
    for (const notify of subscribers) notify(position)
  })
}

/**
 * The cursor position, shared by every companion layer on the page.
 * @param {boolean} enabled - False for reduced-motion users: nothing is tracked.
 * @returns {{x: number, y: number} | null} Viewport position, or null before the first move.
 */
export default function usePointer(enabled) {
  const [pointer, setPointer] = useState(null)

  useEffect(() => {
    if (!enabled) return undefined

    subscribers.add(setPointer)
    if (subscribers.size === 1) {
      window.addEventListener('pointermove', broadcast, { passive: true })
    }

    return () => {
      subscribers.delete(setPointer)
      if (subscribers.size === 0) {
        window.removeEventListener('pointermove', broadcast)
        if (frame) cancelAnimationFrame(frame)
        frame = 0
      }
    }
  }, [enabled])

  return pointer
}
