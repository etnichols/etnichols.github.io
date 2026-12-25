'use client'

import { PointerEvent, ReactNode, useState } from 'react'

const WIDTH = 400
const HEIGHT = 500

const SKIN = '#f3c5a5'
const SKIN_SHADE = '#dc9f7d'
const HAIR = '#43301f'
const HAIR_LIGHT = '#6b4e36'
const HAIR_GRAY = '#8f857b'
const SHORTS = '#8793ab'
const INK = '#1d2333'
const CREAM = '#fff4e0'

const FACE =
  'M132 102 C130 20 270 20 268 102 C269 136 264 160 246 181 Q226 203 200 203 Q174 203 154 181 C136 160 131 136 132 102Z'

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
  { id: 'software', label: 'Software Engineer', x: 158, y: 4, side: 'above', left: 120, top: 8 },
  { id: 'writing', label: 'Writing', x: 242, y: 4, side: 'above', left: 200, top: 8 },
  { id: 'reading', label: 'Reading', x: 158, y: 208, side: 'below', left: 120, top: 108 },
  { id: 'sports', label: 'Sports, probably', x: 242, y: 208, side: 'below', left: 200, top: 108 },
]

const shoe = (
  <>
    <path d="M4 6 Q16 14 30 2 Q42 20 66 24 Q82 27 82 40 L2 40 Q-2 22 4 6Z" fill="#ff6b35" />
    <path d="M4 6 Q16 14 30 2 L35 9 Q18 22 1 17Z" fill="#c9431a" />
    <path d="M36 25 L44 14 M46 29 L54 19" stroke={CREAM} strokeWidth="4" strokeLinecap="round" />
    <path d="M1 36 H83 Q87 49 76 49 H9 Q-1 49 1 36Z" fill={CREAM} />
    <path d="M7 49 H78" stroke={INK} strokeWidth="4" strokeLinecap="round" />
  </>
)

/** Things Evan carries or wears. */
const items: (Label & { drawing: ReactNode })[] = [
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
    x: 340,
    y: 188,
    side: 'above',
    drawing: (
      <g transform="translate(10 0)">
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
      </g>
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

const heldItems = items.filter(({ id }) => id !== 'running')
const shoes = items.filter(({ id }) => id === 'running')
const labels: Label[] = [...headQuarters, ...items]

function Body() {
  return (
    <>
      <g stroke={SKIN} strokeWidth="24">
        <path d="M178 380 V436" />
        <path d="M222 380 V436" />
      </g>
      <g stroke={CREAM} strokeWidth="26">
        <path d="M178 422 V446" />
        <path d="M222 422 V446" />
      </g>
      <path d="M150 326 H250 L254 392 H205 L200 362 L195 392 H146Z" fill={SHORTS} />
      <path
        d="M134 270 L122 280 L80 278 M266 270 L278 280 L320 278"
        fill="none"
        stroke={SKIN}
        strokeWidth="22"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* The outline keeps the black shirt visible on the dark theme. */}
      <path
        d="M174 212 L150 221 Q142 225 137 232 L108 266 L134 290 L147 275 L145 342 H255 L253 275 L266 290 L292 266 L263 232 Q258 225 250 221 L226 212 Q200 236 174 212Z"
        fill="#0d0d0f"
        strokeWidth="4"
        strokeLinejoin="round"
        className="stroke-[#0d0d0f] dark:stroke-neutral-500"
      />
      <path d="M178 180 H222 V212 Q200 234 178 212Z" fill={SKIN} />
      <path d="M178 190 H222 V198 Q200 216 178 200Z" fill={SKIN_SHADE} />
      <text x="228" y="266" textAnchor="middle" fill="white" fontSize="10.5" fontWeight="700">
        KC / NYC
      </text>
    </>
  )
}

function Head({ activeId }: { activeId: string | null }) {
  return (
    <>
      <g fill={SKIN}>
        <ellipse cx="128" cy="124" rx="13" ry="20" />
        <ellipse cx="272" cy="124" rx="13" ry="20" />
      </g>
      <path
        d="M124 114 Q119 124 126 134 M276 114 Q281 124 274 134"
        fill="none"
        stroke={SKIN_SHADE}
        strokeWidth="4"
        strokeLinecap="round"
      />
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
      <g fill="#f0a48c" opacity="0.45">
        <ellipse cx="156" cy="146" rx="13" ry="9" />
        <ellipse cx="244" cy="146" rx="13" ry="9" />
      </g>

      {/* Hair: gray at the temples, parted on one side and swept across. */}
      <path
        d="M129 108 Q124 76 138 54 H156 Q142 80 140 108Z M271 108 Q276 76 262 54 H244 Q258 80 260 108Z"
        fill={HAIR_GRAY}
      />
      <path
        d="M131 88 Q124 50 148 32 Q168 10 212 9 Q256 10 270 44 Q276 64 269 88 Q265 72 254 62 Q216 66 160 54 Q142 66 131 88Z"
        fill={HAIR}
      />
      <path
        d="M160 50 Q176 28 212 24 M182 54 Q202 38 234 36 M216 58 Q234 50 254 52"
        fill="none"
        stroke={HAIR_LIGHT}
        strokeWidth="4"
        strokeLinecap="round"
      />

      <path
        d="M154 104 Q166 95 184 101 M246 104 Q234 95 216 101"
        fill="none"
        stroke={HAIR}
        strokeWidth="6"
        strokeLinecap="round"
      />
      {[170, 230].map((x) => (
        <g key={x} transform={`translate(${x} 119)`}>
          <ellipse rx="10" ry="6.5" fill="white" />
          <circle r="5.5" fill="#6f95ad" />
          <circle r="2.8" fill={INK} />
          <path
            d="M-11 -2 Q0 -10 11 -2"
            fill="none"
            stroke={INK}
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>
      ))}
      <path
        d="M191 145 Q200 153 209 145 M160 152 Q155 160 158 168 M240 152 Q245 160 242 168"
        fill="none"
        stroke={SKIN_SHADE}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <path d="M168 161 Q200 169 232 161 Q226 188 200 188 Q174 188 168 161Z" fill="#8c3b38" />
      <path d="M171 162 Q200 170 229 162 Q223 179 200 179 Q177 179 171 162Z" fill="white" />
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
      className={`cursor-pointer outline-none transition-opacity duration-150 motion-reduce:transition-none ${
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
        <Head activeId={activeId} />
        {headQuarters.map((quarter) => (
          <g key={quarter.id} {...interactive(quarter)} className="cursor-pointer outline-none">
            <rect x={quarter.left} y={quarter.top} width="80" height="100" fill="transparent" />
          </g>
        ))}
        {heldItems.map(renderItem)}
        <path
          d="M58 274 H82 M322 274 H350"
          stroke={SKIN}
          strokeWidth="13"
          strokeLinecap="round"
          className="pointer-events-none"
        />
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
