'use client'

import { PointerEvent, ReactNode, useState } from 'react'

const WIDTH = 400
const HEIGHT = 500

const SKIN = '#f3c5a5'
const SKIN_SHADE = '#dc9f7d'
const HAIR = '#43301f'
const HAIR_GRAY = '#8f857b'
const GLASSES = '#7f794a'
const SHORTS = '#8793ab'
const SOCK = '#ccd4e0'
const INK = '#1d2333'
const CREAM = '#fff4e0'

const FACE =
  'M132 102 C130 4 270 4 268 102 C269 136 264 160 246 181 Q226 203 200 203 Q174 203 154 181 C136 160 131 136 132 102Z'

/** The body is symmetrical, so paired parts are drawn once, on the right, and mirrored. */
const MIRROR = 'translate(400 0) scale(-1 1)'

function Pair({ children }: { children: ReactNode }) {
  return (
    <>
      <g transform={MIRROR}>{children}</g>
      {children}
    </>
  )
}

/** Shrinks the head toward the neck. */
const HEAD_TRANSFORM = 'translate(30 31) scale(0.85)'

interface Label {
  id: string
  label: string
  /** Where the label points, in drawing units, and which side of that point it sits on. */
  x: number
  y: number
  side: 'above' | 'below'
}

/** Quarters of the head. They look like plain skin until they're active. */
const headQuarters: (Label & { left: number; top: number })[] = [
  {
    id: 'software',
    label: 'Software Engineering',
    x: 164,
    y: 34,
    side: 'above',
    left: 120,
    top: 8,
  },
  { id: 'writing', label: 'Writing', x: 236, y: 34, side: 'above', left: 200, top: 8 },
  { id: 'reading', label: 'Reading', x: 164, y: 208, side: 'below', left: 120, top: 108 },
  { id: 'sports', label: 'Sports, probably', x: 242, y: 208, side: 'below', left: 200, top: 108 },
]

/** Drawn around the leg's center line, x = 228. The collar is as wide as the sock. */
const shoeAndSock = (
  <>
    <path d="M215 424 H241 V456 H215Z" fill={SOCK} />
    <path d="M215 431 H241" stroke="#ff6b35" strokeWidth="3" />
    <rect x="207" y="475" width="86" height="14" rx="7" fill={INK} />
    <path
      d="M213 447 Q228 453 242 442 C248 455 258 460 271 462 C284 464 291 469 291 478 H209 C208 466 214 458 213 447Z"
      fill="#ff6b35"
    />
    <path d="M213 447 Q228 453 242 442 L245 448 Q230 460 213 454Z" fill="#c9431a" />
    <path
      d="M250 463 L257 454 M260 467 L267 458"
      stroke="white"
      strokeWidth="3.5"
      strokeLinecap="round"
    />
    <rect x="207" y="472" width="86" height="12" rx="6" fill="#e3e8f0" />
  </>
)

/**
 * Bubbles and steam stay hidden and paused until their item is active. Negative delays start each
 * one partway through its loop, so there is something to see right away, even with reduced motion.
 */
const EFFECT =
  'pointer-events-none opacity-0 transition-opacity duration-300 group-data-[active=true]:opacity-100 motion-reduce:transition-none'
const PAUSED_UNTIL_ACTIVE =
  '[animation-play-state:paused] motion-safe:group-data-[active=true]:[animation-play-state:running]'

const bubbles = [
  { x: 47, r: 2, delay: -0.3 },
  { x: 55, r: 3, delay: -1.1 },
  { x: 63, r: 2, delay: -0.7 },
  { x: 70, r: 3.5, delay: -1.4 },
  { x: 78, r: 2.5, delay: -0.1 },
  { x: 84, r: 3, delay: -0.9 },
  { x: 90, r: 2, delay: -1.3 },
]

const steam = [
  { x: 322, y: 189, delay: -0.8 },
  { x: 344, y: 185, delay: -1.6 },
  { x: 366, y: 189, delay: -2.2 },
]

/** Things Evan carries or wears. */
const items: (Label & { drawing: ReactNode })[] = [
  {
    id: 'shrub',
    label: 'Shrub',
    x: 68,
    y: 296,
    side: 'below',
    drawing: (
      <>
        {/* Holds the pointer steady while the jar shakes. */}
        <rect x="38" y="176" width="60" height="92" fill="transparent" />
        <g className="origin-[68px_268px] motion-safe:group-data-[active=true]:animate-simmer">
          <rect x="38" y="190" width="60" height="78" rx="13" fill="#dcebf2" />
          <path d="M43 212 H93 V254 Q93 263 84 263 H52 Q43 263 43 254Z" fill="#c92a5b" />
          <g className={EFFECT} fill="#f59ab8">
            {bubbles.map(({ x, r, delay }) => (
              <circle
                key={x}
                cx={x}
                cy="258"
                r={r}
                className={`animate-bubble ${PAUSED_UNTIL_ACTIVE}`}
                style={{ animationDelay: `${delay}s` }}
              />
            ))}
          </g>
          <circle cx="56" cy="252" r="7" fill="#8f1740" />
          <circle cx="71" cy="254" r="7" fill="#a51d4b" />
          <circle cx="83" cy="248" r="6" fill="#8f1740" />
          <rect x="50" y="220" width="36" height="17" rx="3" fill={CREAM} />
          <path d="M56 228.5 H80" stroke="#c92a5b" strokeWidth="3" strokeLinecap="round" />
          <rect x="42" y="176" width="52" height="16" rx="4" fill="#a9b4c4" />
        </g>
      </>
    ),
  },
  {
    id: 'sourdough',
    label: 'Sourdough',
    x: 344,
    y: 296,
    side: 'below',
    drawing: (
      <>
        <g
          className={`${EFFECT} stroke-neutral-400 dark:stroke-neutral-300`}
          fill="none"
          strokeWidth="4"
          strokeLinecap="round"
        >
          {steam.map(({ x, y, delay }) => (
            <path
              key={x}
              d={`M${x} ${y} q-7 -7 0 -14 t0 -14`}
              className={`animate-steam ${PAUSED_UNTIL_ACTIVE}`}
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        </g>
        <g transform="translate(14 0)">
          <path
            d="M276 246 Q274 196 330 194 Q386 196 384 246 Q383 268 360 268 H300 Q277 268 276 246Z"
            fill="#a9632d"
          />
          <path
            d="M282 243 Q284 201 330 199 Q376 201 378 243 Q376 259 330 260 Q284 259 282 243Z"
            fill="#cf8c48"
          />
          <path d="M292 238 Q304 204 364 214 Q328 218 302 244Z" fill="#fbe6c4" />
          <path d="M302 244 Q328 218 364 214 Q334 226 310 248Z" fill="#8a4c1f" />
          <path
            d="M0 13 V-13 M-7 0 L0 7 L7 0 M-7 -8 L0 -1 L7 -8"
            transform="translate(357 238) rotate(35)"
            fill="none"
            stroke="#fbe6c4"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      </>
    ),
  },
  {
    id: 'running',
    label: 'Running',
    x: 200,
    y: 493,
    side: 'below',
    drawing: <Pair>{shoeAndSock}</Pair>,
  },
]

const heldItems = items.filter(({ id }) => id !== 'running')
const shoes = items.filter(({ id }) => id === 'running')
const labels: Label[] = [...headQuarters, ...items]

function Body() {
  return (
    <>
      <Pair>
        <path d="M216 380 H240 V426 H216Z" fill={SKIN} />
        <path d="M199 330 H252 L255 394 H206 L199 366Z" fill={SHORTS} />
        <path
          d="M268 264 L280 275 Q284 278 291 278 L352 278"
          fill="none"
          stroke={SKIN}
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </Pair>
      <path d="M179 180 H221 V214 Q200 236 179 214Z" fill={SKIN} />
      <path d="M179 190 H221 V200 Q200 216 179 200Z" fill={SKIN_SHADE} />
      {/* The outline keeps the black shirt visible on the dark theme. */}
      <path
        d="M176 211 C166 215 156 217 148 221 Q141 225 136 231 L109 264 Q107 267 110 269 L131 288 Q134 290 136 287 L147 274 V340 Q147 343 150 343 H250 Q253 343 253 340 V274 L264 287 Q266 290 269 288 L290 269 Q293 267 291 264 L264 231 Q259 225 252 221 C244 217 234 215 224 211 Q200 239 176 211Z"
        fill="#0d0d0f"
        strokeWidth="3"
        strokeLinejoin="round"
        className="stroke-[#0d0d0f] dark:stroke-neutral-500"
      />
      <path d="M171 214 Q200 247 229 214" fill="none" stroke="#3a3a40" strokeWidth="2" />
      <text x="226" y="266" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">
        KC / NYC
      </text>
    </>
  )
}

/** Thumbs go over whatever the hands are holding. */
function Thumbs() {
  return (
    <g className="pointer-events-none">
      <Pair>
        <path
          d="M318 279 Q316 268 324 262"
          fill="none"
          stroke={SKIN}
          strokeWidth="10"
          strokeLinecap="round"
        />
      </Pair>
    </g>
  )
}

function Head({ activeId }: { activeId: string | null }) {
  return (
    <>
      <Pair>
        <ellipse cx="272" cy="124" rx="13" ry="20" fill={SKIN} />
        <path
          d="M276 114 Q281 124 274 134"
          fill="none"
          stroke={SKIN_SHADE}
          strokeWidth="4"
          strokeLinecap="round"
        />
      </Pair>
      <path d={FACE} fill={SKIN} />
      <g clipPath="url(#face)" fill={SKIN_SHADE}>
        {headQuarters.map(({ id, left, top }) => (
          <rect
            key={id}
            x={left}
            y={top}
            width="80"
            height="100"
            className={`transition-opacity duration-150 motion-reduce:transition-none ${
              activeId === id ? 'opacity-60' : 'opacity-0'
            }`}
          />
        ))}
      </g>

      {/* Hair: gray at the sides, parted and swept across on top. */}
      <Pair>
        <path d="M242 48 C252 64 257 82 258 106 H270 C274 82 270 62 256 48Z" fill={HAIR_GRAY} />
      </Pair>
      <path
        d="M130 86 C124 58 134 36 156 23 C182 8 226 6 250 21 C270 34 277 60 270 86 C267 75 260 67 251 60 C222 67 186 63 158 50 C145 58 135 71 130 86Z"
        fill={HAIR}
      />

      <g fill="none" stroke={GLASSES} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        <Pair>
          <path
            d="M208 112 Q208 104 216 103 Q234 101 252 104 Q258 105 258 111 C258 134 250 145 233 145 C216 145 208 134 208 112Z"
            fill="white"
            fillOpacity="0.3"
          />
          <path d="M258 108 L268 107" />
        </Pair>
        <path d="M192 112 Q200 105 208 112" />
      </g>

      {/* Kept very plain on purpose: more detail than this starts to look uncanny. */}
      <g fill="none" stroke={INK} strokeLinecap="round">
        <path d="M168 122 V126 M232 122 V126" strokeWidth="9" />
        <path d="M182 161 Q200 175 218 161" strokeWidth="5" />
      </g>
    </>
  )
}

/** A drawing of Evan. Pointing at, tapping or focusing a part says what it stands for. */
export default function SelfPortrait() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const active = labels.find(({ id }) => id === activeId)

  const interactive = ({ id, label }: Label) => ({
    role: 'img',
    'aria-label': label,
    tabIndex: 0,
    onPointerEnter: () => setActiveId(id),
    onPointerLeave: (e: PointerEvent) => e.pointerType === 'mouse' && setActiveId(null),
    onClick: () => setActiveId(id),
    onFocus: () => setActiveId(id),
    onBlur: () => setActiveId(null),
  })

  const renderItem = (item: (typeof items)[number]) => (
    <g
      key={item.id}
      {...interactive(item)}
      data-active={active === item}
      className={`group cursor-pointer outline-none transition-opacity duration-150 motion-reduce:transition-none ${
        active && active !== item ? 'opacity-30' : ''
      }`}
    >
      {item.drawing}
    </g>
  )

  return (
    <div className="relative mx-auto w-full max-w-[25rem]">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="group" aria-label="A drawing of Evan">
        <clipPath id="face">
          <path d={FACE} />
        </clipPath>
        <Body />
        <g transform={HEAD_TRANSFORM}>
          <Head activeId={activeId} />
          {headQuarters.map((quarter) => (
            <g key={quarter.id} {...interactive(quarter)} className="cursor-pointer outline-none">
              <rect x={quarter.left} y={quarter.top} width="80" height="100" fill="transparent" />
            </g>
          ))}
        </g>
        {heldItems.map(renderItem)}
        <Thumbs />
        {shoes.map(renderItem)}
      </svg>
      {active && (
        <div
          aria-hidden
          className={`pointer-events-none absolute -translate-x-1/2 whitespace-nowrap rounded-full bg-neutral-900 px-4 py-1.5 font-medium text-white ring-2 ring-white dark:bg-white dark:text-black dark:ring-gray-950 ${
            active.side === 'above' ? '-translate-y-full' : ''
          }`}
          style={{
            left: `${(active.x / WIDTH) * 100}%`,
            top: `${(active.y / HEIGHT) * 100}%`,
          }}
        >
          {active.label}
        </div>
      )}
    </div>
  )
}
