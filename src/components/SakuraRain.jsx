import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { SakuraRain as SakuraRainEffect } from 'sakura-rain/react'

/* Fewer petals on phones — the hero already runs a three.js scene there. */
const MOBILE_QUERY = '(max-width: 767px)'
const COUNT = { mobile: 24, desktop: 55 }

/** Blossom pinks with enough saturation to read on the light backdrop too. */
const PETAL_COLORS = ['#f9a8c4', '#f472b6', '#fbcfe0', '#fda4d0']

/**
 * Cherry-blossom petals drifting across the site.
 *
 * Renders nothing itself — the effect owns a click-through canvas. It covers
 * the viewport by default, or one element when `container` is given, and sits
 * behind the page content (the backdrop is z-0, content is z-10).
 *
 * @param {object} props
 * @param {HTMLElement} [props.container] - Rain inside this element instead of the whole page.
 * @param {boolean} [props.active] - Hold the petals back until the boot screen is done.
 */
export default function SakuraRain({ container, active = true }) {
  const reducedMotion = useReducedMotion()
  const [isMobile, setIsMobile] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(MOBILE_QUERY).matches,
  )

  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY)
    const onChange = (e) => setIsMobile(e.matches)
    setIsMobile(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  if (!active || reducedMotion) return null

  return (
    <SakuraRainEffect
      container={container}
      count={isMobile ? COUNT.mobile : COUNT.desktop}
      size={[12, 26]}
      speed={0.85}
      wind={0.25}
      opacity={[0.5, 0.95]}
      colors={PETAL_COLORS}
      zIndex={5}
    />
  )
}
