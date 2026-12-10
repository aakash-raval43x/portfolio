import { useEffect, useState } from 'react'

/**
 * Minimal hash router for the two pages of this site.
 *
 * Section anchors stay plain (`#about`), page routes carry a slash (`#/alianhub-work`),
 * so smooth-scroll anchors and page navigation never collide.
 */

export const HOME_ROUTE = '/'

/** @returns {string} The current route, e.g. `/` or `/alianhub-work`. */
export function getRoute() {
  const hash = window.location.hash
  return hash.startsWith('#/') ? hash.slice(1) : HOME_ROUTE
}

/**
 * Navigate between pages.
 * @param {string} route - `/` for the portfolio, or a page route like `/alianhub-work`.
 */
export function navigate(route) {
  if (route === HOME_ROUTE) {
    const { pathname, search } = window.location
    window.history.pushState(null, '', `${pathname}${search}`)
    window.dispatchEvent(new Event('hashchange'))
    return
  }
  window.location.hash = `#${route}`
}

/** Subscribe a component to the current route. @returns {string} */
export function useRoute() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const sync = () => setRoute(getRoute())
    sync()
    window.addEventListener('hashchange', sync)
    window.addEventListener('popstate', sync)
    return () => {
      window.removeEventListener('hashchange', sync)
      window.removeEventListener('popstate', sync)
    }
  }, [])

  return route
}
