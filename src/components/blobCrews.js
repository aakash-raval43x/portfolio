/**
 * Who the blob companions are, and where they stand.
 *
 * Positions are a starting point, not a guarantee: every blob measures itself
 * against the surrounding copy and steps aside if it would land on something
 * (see findCollisions in BlobCompanions.jsx).
 */

/** The hero has room on all four sides, so the whole crew turns out. */
export const HERO_CREW = [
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
      'bottom-[19%] left-[48%] h-11 w-11 sm:h-14 sm:w-14 lg:bottom-[3%] lg:left-[7%] lg:h-14 lg:w-14 xl:h-[68px] xl:w-[68px]',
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
    face: 'pill',
    variant: 'hex',
    gradient: ['#d9f99d', '#65a30d'],
    float: 7.8,
    delay: 1.7,
    className: 'hidden lg:block lg:right-[3%] lg:top-[28%] lg:h-14 lg:w-14 xl:h-16 xl:w-16',
  },
  {
    key: 'amber',
    face: 'happy',
    variant: 'pebble',
    gradient: ['#fde68a', '#f59e0b'],
    float: 6.8,
    delay: 3,
    className: 'hidden lg:block lg:bottom-[5%] lg:left-[31%] lg:h-12 lg:w-12 xl:h-14 xl:w-14',
  },
]

/** The cast the rest of the page draws from. */
const CAST = [
  { key: 'cyan', variant: 'clover', gradient: ['#67e8f9', '#0891b2'], face: 'wide' },
  { key: 'pink', variant: 'blossom', gradient: ['#f9a8d4', '#db2777'], face: 'starry' },
  { key: 'lime', variant: 'hex', gradient: ['#d9f99d', '#65a30d'], face: 'pill' },
  { key: 'violet', variant: 'squircle', gradient: ['#f0abfc', '#7c3aed'], face: 'wink' },
  { key: 'amber', variant: 'pebble', gradient: ['#fde68a', '#f59e0b'], face: 'happy' },
  { key: 'teal', variant: 'flower', gradient: ['#5eead4', '#0d9488'], face: 'calm' },
]

/* From xl up there is a gutter either side of the centred column, which is the
   tidiest place to stand. */
const GUTTER = {
  left: 'xl:bottom-auto xl:left-[0.7%] 2xl:left-[1.6%]',
  right: 'xl:right-[0.7%] 2xl:right-[1.6%]',
}

/* Narrower than that the page runs edge to edge and there is no gutter, so the
   pair moves into the quiet bands a section leaves above its kicker and below
   its last row - measured at ~88px and ~120px on a phone. */
const BAND = {
  top: 'right-3 top-3',
  bottom: 'bottom-5 left-3',
}

const SIZE = 'h-9 w-9 sm:h-11 sm:w-11 xl:h-11 xl:w-11 2xl:h-14 2xl:w-14'

/* Written out in full: Tailwind reads these files as text, so a class name
   pieced together at runtime would never make it into the stylesheet. */
const HIGH = ['xl:top-[14%]', 'xl:top-[23%]', 'xl:top-[32%]', 'xl:top-[41%]']
const LOW = ['xl:top-[48%]', 'xl:top-[57%]', 'xl:top-[66%]', 'xl:top-[75%]']

/**
 * Two companions for a section or page: in the side margins where there are
 * margins, and in the section's own empty bands where there are not.
 * The pair, their heights and their timings all shift with the seed, so no two
 * stretches of the page look alike.
 *
 * @param {string} seed - Anything stable and distinct, such as a section id.
 * @returns {Array<object>} Crew entries for BlobCompanions.
 */
export function marginCrew(seed) {
  const n = [...String(seed)].reduce((total, char) => total + char.charCodeAt(0), 0)
  const left = CAST[n % CAST.length]
  const right = CAST[(n + 2 + (n % 3)) % CAST.length]

  return [
    {
      ...left,
      key: `${seed}-left`,
      float: 6.5 + (n % 4) * 0.7,
      delay: (n % 5) * 0.4,
      /* A short drift: in a band only ~88px tall there is little room to rise */
      travel: 6,
      className: `${BAND.bottom} ${SIZE} ${GUTTER.left} ${HIGH[n % HIGH.length]}`,
    },
    {
      ...right,
      key: `${seed}-right`,
      float: 7.2 + (n % 3) * 0.8,
      delay: 1.3 + (n % 4) * 0.5,
      travel: 6,
      className: `${BAND.top} ${SIZE} ${GUTTER.right} ${LOW[(n + 1) % LOW.length]}`,
    },
  ]
}
