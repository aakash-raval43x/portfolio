import { useId } from 'react'
import { motion } from 'framer-motion'

/**
 * Silhouettes, drawn in a 0 0 100 100 box. Overlapping circles union into one
 * shape because they share a single user-space gradient, so there are no seams.
 */
const SHAPES = {
  clover: (fill) => (
    <>
      <circle cx="34" cy="34" r="27" fill={fill} />
      <circle cx="66" cy="34" r="27" fill={fill} />
      <circle cx="34" cy="66" r="27" fill={fill} />
      <circle cx="66" cy="66" r="27" fill={fill} />
    </>
  ),
  flower: (fill) => (
    <>
      <circle cx="50" cy="25" r="24" fill={fill} />
      <circle cx="75" cy="50" r="24" fill={fill} />
      <circle cx="50" cy="75" r="24" fill={fill} />
      <circle cx="25" cy="50" r="24" fill={fill} />
      <circle cx="50" cy="50" r="26" fill={fill} />
    </>
  ),
  squircle: (fill) => <rect x="12" y="14" width="76" height="72" rx="30" fill={fill} />,
  blossom: (fill) => (
    <>
      <circle cx="50.0" cy="23.0" r="23" fill={fill} />
      <circle cx="75.7" cy="41.7" r="23" fill={fill} />
      <circle cx="65.9" cy="71.8" r="23" fill={fill} />
      <circle cx="34.1" cy="71.8" r="23" fill={fill} />
      <circle cx="24.3" cy="41.7" r="23" fill={fill} />
      <circle cx="50" cy="50" r="25" fill={fill} />
    </>
  ),
  bowtie: (fill) => (
    <path d="M16 16 Q50 44 84 16 Q56 50 84 84 Q50 56 16 84 Q44 50 16 16 Z" fill={fill} />
  ),
  /* Rounded hexagon, standing on a point */
  hex: (fill) => (
    <path
      d="M50 8 Q58 8 64 13 L84 32 Q90 38 90 50 Q90 62 84 68 L64 87 Q58 92 50 92 Q42 92 36 87 L16 68 Q10 62 10 50 Q10 38 16 32 L36 13 Q42 8 50 8 Z"
      fill={fill}
    />
  ),
  /* Soft pebble with a dip in the top, like a leaf bud */
  pebble: (fill) => (
    <path
      d="M50 16 Q58 4 72 12 Q92 24 90 50 Q88 80 50 92 Q12 80 10 50 Q8 24 28 12 Q42 4 50 16 Z"
      fill={fill}
    />
  ),
}

const INK = '#0f172a'
const EYE_X = [38, 62]
const EYE_Y = 48

/** A round eye with a catchlight. */
function Oval({ cx, rx, ry }) {
  return (
    <>
      <ellipse cx={cx} cy={EYE_Y} rx={rx} ry={ry} fill={INK} />
      <ellipse cx={cx + rx * 0.3} cy={EYE_Y - ry * 0.4} rx={rx * 0.26} ry={ry * 0.22} fill="#ffffff" opacity="0.85" />
    </>
  )
}

/** An upward curve, as in a smiling eye. */
function Arc({ cx }) {
  return (
    <path
      d={`M${cx - 8} ${EYE_Y + 3.5} Q${cx} ${EYE_Y - 9} ${cx + 8} ${EYE_Y + 3.5}`}
      stroke={INK}
      strokeWidth="4.6"
      strokeLinecap="round"
      fill="none"
    />
  )
}

/**
 * The pair of eyes for one face.
 * @param {object} props
 * @param {string} props.expression - Which face to draw.
 * @param {boolean} props.alert - Cursor is close, so open a little wider.
 */
function Eyes({ expression, alert }) {
  const grow = alert ? 1.14 : 1

  switch (expression) {
    case 'wide':
      return EYE_X.map((cx) => <Oval key={cx} cx={cx} rx={7.6 * grow} ry={11 * grow} />)

    case 'pill': {
      const w = 9.5 * grow
      const h = 20 * grow
      return EYE_X.map((cx) => (
        <g key={cx}>
          <rect x={cx - w / 2} y={EYE_Y - h / 2} width={w} height={h} rx={w / 2.4} fill={INK} />
          <rect x={cx - w / 2 + 1.4} y={EYE_Y - h / 2 + 2} width={w * 0.3} height={h * 0.22} rx={w * 0.15} fill="#ffffff" opacity="0.8" />
        </g>
      ))
    }

    case 'happy':
      return EYE_X.map((cx) => <Arc key={cx} cx={cx} />)

    case 'wink':
      return [
        <Arc key="l" cx={EYE_X[0]} />,
        <Oval key="r" cx={EYE_X[1]} rx={6.8 * grow} ry={9 * grow} />,
      ]

    case 'sleepy':
      return EYE_X.map((cx) => (
        <path
          key={cx}
          d={`M${cx - 7.5} ${EYE_Y} L${cx + 7.5} ${EYE_Y}`}
          stroke={INK}
          strokeWidth="4.6"
          strokeLinecap="round"
        />
      ))

    case 'starry':
      return EYE_X.map((cx) => (
        <path
          key={cx}
          d={`M${cx} ${EYE_Y - 11} Q${cx + 2.6} ${EYE_Y - 2.6} ${cx + 10} ${EYE_Y} Q${cx + 2.6} ${EYE_Y + 2.6} ${cx} ${EYE_Y + 11} Q${cx - 2.6} ${EYE_Y + 2.6} ${cx - 10} ${EYE_Y} Q${cx - 2.6} ${EYE_Y - 2.6} ${cx} ${EYE_Y - 11} Z`}
          fill={INK}
        />
      ))

    default:
      return EYE_X.map((cx) => <Oval key={cx} cx={cx} rx={6.6 * grow} ry={8.6 * grow} />)
  }
}

/* Lines and arcs look wrong squashed, so only round eyes blink */
const BLINKS = new Set(['calm', 'wide', 'pill', 'wink'])

/**
 * A little blob character: idle float, slow blink, eyes that follow the cursor,
 * and a face that changes to a random new one when clicked.
 *
 * @param {object} props
 * @param {'clover'|'flower'|'squircle'|'bowtie'|'blossom'|'hex'|'pebble'} props.variant - Silhouette to draw.
 * @param {[string, string]} props.gradient - Fill gradient, from → to.
 * @param {string} [props.expression] - Which face to show: calm, wide, pill, happy, wink, sleepy or starry.
 * @param {() => void} [props.onClick] - Called on click, to shuffle the face.
 * @param {{x: number, y: number}} [props.look] - Where the eyes should look, each axis -1…1.
 * @param {boolean} [props.alert] - Cursor is close: perk up.
 * @param {number} [props.float] - Seconds for one float cycle.
 * @param {number} [props.travel] - How far it drifts upward, in px. Keep it small in tight spots.
 * @param {number} [props.delay] - Animation offset, so they don't move in lockstep.
 * @param {boolean} [props.still] - Render without motion (reduced-motion users).
 * @param {string} [props.className] - Positioning and size classes.
 */
export default function BlobMascot({
  variant = 'clover',
  gradient,
  expression = 'calm',
  onClick,
  look = { x: 0, y: 0 },
  alert = false,
  float = 7,
  travel = 12,
  delay = 0,
  still = false,
  className = '',
}) {
  const gradientId = useId()
  const [from, to] = gradient

  const idle = still ? {} : { y: [0, -travel, 0], rotate: [-4, 4, -4] }

  return (
    <motion.button
      type="button"
      /* Decorative: the layer is aria-hidden, and this stays out of the tab order */
      tabIndex={-1}
      onClick={onClick}
      className={`pointer-events-auto absolute cursor-pointer border-0 bg-transparent p-0 ${className}`}
      animate={idle}
      transition={{ duration: float, delay, repeat: Infinity, ease: 'easeInOut' }}
      whileTap={still ? undefined : { scale: 0.86 }}
    >
      <motion.svg
        viewBox="0 0 100 100"
        className="h-full w-full drop-shadow-[0_8px_24px_rgba(15,23,42,0.25)]"
        animate={still ? {} : { scale: alert ? 1.12 : 1 }}
        transition={{ type: 'spring', stiffness: 260, damping: 18 }}
      >
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={from} />
            <stop offset="100%" stopColor={to} />
          </linearGradient>
        </defs>

        {SHAPES[variant](`url(#${gradientId})`)}

        {/* Eyes — they drift toward the cursor and blink on their own clock */}
        <motion.g
          animate={still ? {} : { x: look.x * 5, y: look.y * 4 }}
          transition={{ type: 'spring', stiffness: 170, damping: 16 }}
        >
          <motion.g
            key={expression}
            style={{ originX: '50px', originY: '50px' }}
            initial={still ? false : { scale: 0.7, opacity: 0.4 }}
            animate={
              still
                ? {}
                : {
                    scale: 1,
                    opacity: 1,
                    scaleY: BLINKS.has(expression) ? [1, 1, 1, 0.1, 1] : 1,
                  }
            }
            transition={{
              scale: { type: 'spring', stiffness: 420, damping: 20 },
              opacity: { duration: 0.18 },
              scaleY: {
                duration: 5.5,
                delay: delay + 1.5,
                times: [0, 0.82, 0.9, 0.94, 1],
                repeat: Infinity,
                repeatDelay: 1.6,
                ease: 'easeInOut',
              },
            }}
          >
            <Eyes expression={expression} alert={alert} />
          </motion.g>
        </motion.g>
      </motion.svg>
    </motion.button>
  )
}
