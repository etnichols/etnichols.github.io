'use client'

import { ReactNode, useState } from 'react'

const WIDTH = 400
const HEIGHT = 500

const SKIN = '#f0bf9c'
const HAIR = '#5a3a28'
const SHIRT = '#34405e'
const SHORTS = '#8793ab'
const INK = '#1d2333'
const CREAM = '#fff4e0'

interface Part {
  id: string
  label: string
  /** Where the label points, in drawing units, and which side of that point it sits on. */
  x: number
  y: number
  side: 'above' | 'below'
  drawing: ReactNode
}

const shoe = (
  <>
    <path d="M4 6 Q16 14 30 2 Q42 20 66 24 Q82 27 82 40 L2 40 Q-2 22 4 6Z" fill="#ff6b35" />
    <path d="M4 6 Q16 14 30 2 L35 9 Q18 22 1 17Z" fill="#c9431a" />
    <path d="M36 25 L44 14 M46 29 L54 19" stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
    <path d="M1 36 H83 Q87 49 76 49 H9 Q-1 49 1 36Z" fill={CREAM} />
    <path d="M7 49 H78" stroke={INK} strokeWidth="4" strokeLinecap="round" />
  </>
)

const parts: Part[] = [
  {
    id: 'software',
    label: 'Software Engineer',
    x: 158,
    y: 14,
    side: 'above',
    drawing: <rect x="120" y="32" width="80" height="84" fill="#2b59d9" />,
  },
  {
    id: 'writing',
    label: 'Writing',
    x: 242,
    y: 14,
    side: 'above',
    drawing: <rect x="200" y="32" width="80" height="84" fill="#f7b733" />,
  },
  {
    id: 'reading',
    label: 'Reading',
    x: 158,
    y: 196,
    side: 'below',
    drawing: <rect x="120" y="116" width="80" height="76" fill="#f5a3bf" />,
  },
  {
    id: 'sports',
    label: 'Sports, probably',
    x: 242,
    y: 196,
    side: 'below',
    drawing: <rect x="200" y="116" width="80" height="76" fill="#35a893" />,
  },
  {
    id: 'shrub',
    label: 'Shrub',
    x: 68,
    y: 172,
    side: 'above',
    drawing: (
      <>
        <rect x="38" y="190" width="60" height="78" rx="13" fill="#dcebf2" />
        <path d="M43 212 H93 V254 Q93 263 84 263 H52 Q43 263 43 254Z" fill="#c92a5b" />
        <circle cx="56" cy="252" r="7" fill="#8f1740" />
        <circle cx="71" cy="254" r="7" fill="#a51d4b" />
        <circle cx="83" cy="248" r="6" fill="#8f1740" />
        <rect x="50" y="220" width="36" height="17" rx="3" fill={CREAM} />
        <path d="M56 228.5 H80" stroke="#c92a5b" strokeWidth="3" strokeLinecap="round" />
        <rect x="42" y="176" width="52" height="16" rx="4" fill="#a9b4c4" />
      </>
    ),
  },
  {
    id: 'sourdough',
    label: 'Sourdough',
    x: 330,
    y: 188,
    side: 'above',
    drawing: (
      <>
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
          d="M352 250 Q354 238 366 226 M346 244 L354 240 M350 234 L359 233 M362 247 L355 243 M369 238 L360 235"
          fill="none"
          stroke="#fbe6c4"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </>
    ),
  },
  {
    id: 'running',
    label: 'Running',
    x: 200,
    y: 490,
    side: 'below',
    drawing: (
      <>
        <g transform="translate(192 438) scale(-1 1)">{shoe}</g>
        <g transform="translate(208 438)">{shoe}</g>
      </>
    ),
  },
]

const headParts = parts.slice(0, 4)
const heldParts = parts.slice(4, 6)
const shoeParts = parts.slice(6)

/** The parts of the drawing that aren't labeled. */
function Body() {
  return (
    <>
      <g stroke={SKIN} strokeWidth="24" strokeLinecap="round">
        <path d="M178 380 V436" />
        <path d="M222 380 V436" />
      </g>
      <g stroke={CREAM} strokeWidth="26">
        <path d="M178 422 V446" />
        <path d="M222 422 V446" />
      </g>
      <path d="M154 326 H246 L252 392 H205 L200 362 L195 392 H148Z" fill={SHORTS} />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M126 280 L80 278 M274 280 L320 278" stroke={SKIN} strokeWidth="22" />
        <path d="M166 230 L132 274 M234 230 L268 274" stroke={SHIRT} strokeWidth="38" />
      </g>
      <path
        d="M178 210 Q152 212 147 232 L150 340 H250 L253 232 Q248 212 222 210 L200 240Z"
        fill={SHIRT}
      />
      <path d="M183 180 H217 V214 L200 244 L183 214Z" fill={SKIN} />
      <path
        d="M178 210 L200 240 L186 254 L168 214Z M222 210 L200 240 L214 254 L232 214Z"
        fill={INK}
      />
      <g fill={CREAM}>
        {[
          [168, 278, 20],
          [230, 268, -30],
          [222, 316, 40],
          [174, 322, -15],
          [138, 256, 50],
          [264, 258, 10],
        ].map(([x, y, angle]) => (
          <g key={`${x}-${y}`} transform={`translate(${x} ${y}) rotate(${angle})`}>
            <ellipse cx="-4" rx="5" ry="3" />
            <ellipse cx="4" rx="5" ry="3" />
            <ellipse cy="-4" rx="3" ry="5" />
          </g>
        ))}
      </g>
      <circle cx="119" cy="118" r="13" fill={SKIN} />
      <circle cx="281" cy="118" r="13" fill={SKIN} />
      {/* Keeps the ears and neck from showing through when the head is dimmed. */}
      <rect
        x="120"
        y="32"
        width="160"
        height="160"
        rx="70"
        className="fill-white dark:fill-gray-950"
      />
    </>
  )
}

function FaceAndHair() {
  return (
    <g className="pointer-events-none">
      <circle cx="172" cy="130" r="6.5" fill={INK} />
      <circle cx="228" cy="130" r="6.5" fill={INK} />
      <path
        d="M178 154 Q200 174 222 154"
        fill="none"
        stroke={INK}
        strokeWidth="6"
        strokeLinecap="round"
      />
      <path
        d="M118 92 Q108 36 156 22 Q194 2 238 15 Q292 30 282 92 Q268 78 260 62 Q238 58 222 42 Q184 60 143 55 Q134 76 118 92Z"
        fill={HAIR}
      />
    </g>
  )
}

/** A drawing of Evan. Pointing at, tapping or focusing a part says what it stands for. */
export default function SelfPortrait() {
  const [activeId, setActiveId] = useState<string | null>(null)
  const active = parts.find((part) => part.id === activeId)

  const renderPart = ({ id, label, drawing }: Part) => (
    <g
      key={id}
      role="img"
      aria-label={label}
      tabIndex={0}
      onPointerEnter={() => setActiveId(id)}
      onPointerLeave={(e) => e.pointerType === 'mouse' && setActiveId(null)}
      onClick={() => setActiveId(id)}
      onFocus={() => setActiveId(id)}
      onBlur={() => setActiveId(null)}
      className={`cursor-pointer outline-none transition-opacity duration-150 motion-reduce:transition-none ${
        active && activeId !== id ? 'opacity-30' : ''
      }`}
    >
      {drawing}
    </g>
  )

  return (
    <div className="relative mx-auto w-full max-w-[25rem]">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="group" aria-label="A drawing of Evan">
        <clipPath id="head">
          <rect x="120" y="32" width="160" height="160" rx="70" />
        </clipPath>
        <Body />
        <g clipPath="url(#head)">{headParts.map(renderPart)}</g>
        <FaceAndHair />
        {heldParts.map(renderPart)}
        <g stroke={SKIN} strokeWidth="13" strokeLinecap="round" className="pointer-events-none">
          <path d="M58 274 H82 M318 274 H342" />
        </g>
        {shoeParts.map(renderPart)}
      </svg>
      {active && (
        <div
          aria-hidden
          className={`pointer-events-none absolute -translate-x-1/2 whitespace-nowrap rounded-full bg-neutral-900 px-4 py-1.5 font-medium text-white dark:bg-white dark:text-black ${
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
