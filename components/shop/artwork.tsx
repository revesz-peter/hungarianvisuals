import type { ArtId, FramingId, Print } from "@/lib/catalog"
import { cn } from "@/lib/utils"

/*
 * PLACEHOLDER ARTWORK. There are no real prints yet, so each sample print is a small
 * hand-made SVG composition in its own style (thangka suns, Bauhaus geometry, still lifes,
 * 70s stripes, photographs...): mostly colour, a few black-and-white. Swap <Artwork> for the uploaded image once artists
 * upload (next/image with the work's real file).
 */

const W = 300
const H = 400

const C = {
  paper: "#f2e7d3",
  cream: "#f6efe2",
  saffron: "#e9a23b",
  vermilion: "#c8452c",
  maroon: "#6e1f24",
  gold: "#f4c84e",
  indigo: "#23396b",
  ink: "#1a1918",
  pink: "#e8709d",
  purple: "#6c45a8",
  violet: "#2e2160",
  sky: "#4a86c5",
  teal: "#2f8f83",
  green: "#4c9a5b",
  orange: "#ec7a2c",
  night: "#1d2a5c",
}

const round = (n: number) => Math.round(n * 100) / 100

/** A point at radius `r` and angle `t` (radians) around (cx, cy). */
function polar(cx: number, cy: number, r: number, t: number) {
  return [round(cx + Math.cos(t) * r), round(cy + Math.sin(t) * r)] as const
}

/** Film or paper grain over the whole picture. */
function Grain({
  id,
  amount = 0.12,
  seed = 3,
}: {
  id: string
  amount?: number
  seed?: number
}) {
  return (
    <>
      <defs>
        <filter id={`${id}-grain`}>
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.9"
            numOctaves="2"
            seed={seed}
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope={amount} />
          </feComponentTransfer>
        </filter>
      </defs>
      <rect width={W} height={H} filter={`url(#${id}-grain)`} />
    </>
  )
}

/** Wobbly, hand-painted edges for the "painting" works. */
function PaintDefs({ id, scale = 4 }: { id: string; scale?: number }) {
  return (
    <defs>
      <filter id={`${id}-paint`}>
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.035"
          numOctaves="2"
          seed="8"
        />
        <feDisplacementMap in="SourceGraphic" scale={scale} />
      </filter>
    </defs>
  )
}

// ── Colour works ─────────────────────────────────────────────────────────────

/** A sun over a lotus in the flat colours of a thangka (drawn at 120×160, scaled up). */
function InnerSun({ id }: { id: string }) {
  const sun = { x: 60, y: 58 }
  const rays = Array.from({ length: 16 }, (_, i) => {
    const a = (i / 16) * Math.PI * 2
    const half = Math.PI / 16 / 1.6
    return [
      polar(sun.x, sun.y, 24, a - half),
      polar(sun.x, sun.y, 36, a),
      polar(sun.x, sun.y, 24, a + half),
    ]
      .map((p) => p.join(","))
      .join(" ")
  })
  const mala = Array.from({ length: 24 }, (_, i) =>
    polar(sun.x, sun.y, 41, (i / 24) * Math.PI * 2)
  )
  return (
    <>
      <g transform="scale(2.5)">
        <rect width="120" height="160" fill={C.paper} />
        <rect
          x="7"
          y="7"
          width="106"
          height="146"
          fill="none"
          stroke={C.maroon}
          strokeWidth="1.2"
        />
        <rect
          x="10"
          y="10"
          width="100"
          height="140"
          fill="none"
          stroke={C.maroon}
          strokeWidth="0.5"
        />
        {mala.map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="1" fill={C.maroon} />
        ))}
        {rays.map((points) => (
          <polygon key={points} points={points} fill={C.vermilion} />
        ))}
        <circle cx={sun.x} cy={sun.y} r="24" fill={C.saffron} />
        <circle cx={sun.x} cy={sun.y} r="17" fill={C.vermilion} />
        <circle cx={sun.x} cy={sun.y} r="11" fill={C.gold} />
        <circle cx={sun.x} cy={sun.y} r="3" fill={C.maroon} />
        {[-64, -32, 0, 32, 64].map((deg) => (
          <path
            key={deg}
            d="M60 130 C 52 120, 52 110, 60 104 C 68 110, 68 120, 60 130 Z"
            transform={`rotate(${deg} 60 130)`}
            fill={Math.abs(deg) === 32 ? C.vermilion : C.maroon}
          />
        ))}
        <rect x="22" y="130" width="76" height="3" rx="1.5" fill={C.indigo} />
        <rect
          x="34"
          y="137"
          width="52"
          height="1"
          fill={C.indigo}
          opacity="0.6"
        />
      </g>
      <Grain id={id} amount={0.14} seed={5} />
    </>
  )
}

/** A peace sign inside loud concentric rings. */
function PeaceSign({ id }: { id: string }) {
  const rings = [C.pink, C.orange, C.gold, C.purple]
  const [lx, ly] = polar(150, 200, 62, (3 * Math.PI) / 4)
  const [rx, ry] = polar(150, 200, 62, Math.PI / 4)
  return (
    <>
      <rect width={W} height={H} fill={C.purple} />
      {Array.from({ length: 10 }, (_, k) => (
        <circle
          key={k}
          cx="150"
          cy="200"
          r={260 - k * 20}
          fill={rings[k % rings.length]}
        />
      ))}
      <circle cx="150" cy="200" r="80" fill={C.cream} />
      <g stroke={C.ink} strokeWidth="13" fill="none" strokeLinecap="round">
        <circle cx="150" cy="200" r="62" />
        <path d="M150 138 V262" />
        <path d={`M150 200 L${lx} ${ly}`} />
        <path d={`M150 200 L${rx} ${ry}`} />
      </g>
      <Grain id={id} amount={0.1} />
    </>
  )
}

/** A painted mandala: rings of petals around a still centre. */
function Mandala({ id }: { id: string }) {
  const petals = (
    n: number,
    radius: number,
    rx: number,
    ry: number,
    fill: string,
    offset = 0
  ) =>
    Array.from({ length: n }, (_, i) => {
      const deg = (i / n) * 360 + offset
      return (
        <ellipse
          key={`${radius}-${i}`}
          cx="150"
          cy={200 - radius}
          rx={rx}
          ry={ry}
          fill={fill}
          transform={`rotate(${deg} 150 200)`}
        />
      )
    })
  return (
    <>
      <PaintDefs id={id} />
      <rect width={W} height={H} fill={C.violet} />
      <g filter={`url(#${id}-paint)`}>
        <circle
          cx="150"
          cy="200"
          r="140"
          fill="none"
          stroke={C.gold}
          strokeWidth="2"
        />
        {Array.from({ length: 32 }, (_, i) => {
          const [x, y] = polar(150, 200, 126, (i / 32) * Math.PI * 2)
          return <circle key={i} cx={x} cy={y} r="3.2" fill={C.gold} />
        })}
        {petals(16, 92, 16, 40, C.orange)}
        {petals(16, 66, 12, 30, C.pink, 11.25)}
        {petals(8, 40, 13, 26, C.gold)}
        <circle cx="150" cy="200" r="28" fill={C.maroon} />
        <circle cx="150" cy="200" r="17" fill={C.orange} />
        <circle cx="150" cy="200" r="7" fill={C.cream} />
      </g>
      <Grain id={id} amount={0.12} />
    </>
  )
}

/** A seated figure in lotus pose against a big sun halo. */
function LotusPose({ id }: { id: string }) {
  return (
    <>
      <rect width={W} height={H} fill="#f6c9b4" />
      <circle cx="150" cy="172" r="96" fill={C.orange} />
      <circle
        cx="150"
        cy="172"
        r="108"
        fill="none"
        stroke={C.cream}
        strokeWidth="2"
      />
      <g fill={C.maroon}>
        <circle cx="150" cy="118" r="20" />
        <path d="M150 140 C 128 142 118 160 116 190 L 112 252 L 188 252 L 184 190 C 182 160 172 142 150 140 Z" />
        <ellipse cx="150" cy="268" rx="84" ry="26" />
      </g>
      <g stroke={C.maroon} strokeWidth="15" fill="none" strokeLinecap="round">
        <path d="M124 162 C 106 200 100 232 94 262" />
        <path d="M176 162 C 194 200 200 232 206 262" />
      </g>
      <circle cx="94" cy="264" r="8" fill={C.gold} />
      <circle cx="206" cy="264" r="8" fill={C.gold} />
      <circle cx="150" cy="111" r="3" fill={C.gold} />
      <rect
        x="60"
        y="312"
        width="180"
        height="3"
        fill={C.maroon}
        opacity="0.5"
      />
      <Grain id={id} amount={0.1} />
    </>
  )
}

/** A singing bowl on a cushion, its sound drawn as rings. */
function SingingBowl({ id }: { id: string }) {
  return (
    <>
      <PaintDefs id={id} scale={3} />
      <rect width={W} height={H} fill="#f2c14e" />
      <g filter={`url(#${id}-paint)`}>
        {[1, 2, 3, 4, 5].map((k) => {
          const r = 60 + k * 22
          return (
            <path
              key={k}
              d={`M${150 - r} 250 A ${r} ${r * 0.6} 0 0 1 ${150 + r} 250`}
              fill="none"
              stroke={k % 2 ? C.orange : C.maroon}
              strokeWidth="3"
              opacity={1 - k * 0.15}
            />
          )
        })}
        <ellipse cx="150" cy="300" rx="80" ry="16" fill={C.vermilion} />
        <path d="M78 250 Q150 350 222 250 Z" fill="#b8612a" />
        <ellipse cx="150" cy="250" rx="72" ry="12" fill="#8c4220" />
        <ellipse cx="150" cy="250" rx="63" ry="8" fill="#5e2a14" />
        <line
          x1="206"
          y1="334"
          x2="258"
          y2="290"
          stroke={C.maroon}
          strokeWidth="9"
          strokeLinecap="round"
        />
      </g>
      <Grain id={id} amount={0.12} />
    </>
  )
}

/** Wavy 70s stripes with lettering. */
function SummerOfLove({ id }: { id: string }) {
  const colours = [C.maroon, C.vermilion, C.orange, C.gold, C.pink]
  const band = (y: number, phase: number) => {
    const points = Array.from({ length: 31 }, (_, i) => {
      const x = i * 10
      return `${x} ${round(y + Math.sin((x / 300) * Math.PI * 3 + phase) * 14)}`
    })
    return `M${points.join(" L")} L300 400 L0 400 Z`
  }
  return (
    <>
      <rect width={W} height={H} fill={colours[0]} />
      {Array.from({ length: 9 }, (_, k) => (
        <path
          key={k}
          d={band(18 + k * 44, k * 0.6)}
          fill={colours[(k + 1) % colours.length]}
        />
      ))}
      <g
        fill={C.cream}
        stroke={C.maroon}
        strokeWidth="6"
        paintOrder="stroke"
        textAnchor="middle"
        fontFamily="var(--font-serif), serif"
        fontStyle="italic"
      >
        <text x="150" y="196" fontSize="58">
          Summer
        </text>
        <text x="150" y="250" fontSize="46">
          of love
        </text>
      </g>
      <Grain id={id} amount={0.1} />
    </>
  )
}

/** Tie-dye: rings of colour, each turned a little further, bled together. */
function TieDye({ id }: { id: string }) {
  const colours = [C.pink, C.purple, C.sky, C.teal, C.gold, C.orange]
  const wedges = []
  for (let k = 0; k < 12; k++) {
    const rIn = k * 22
    const rOut = (k + 1) * 22 + 2
    for (let s = 0; s < 6; s++) {
      const a0 = ((s * 60 + k * 16) * Math.PI) / 180
      const a1 = (((s + 1) * 60 + k * 16) * Math.PI) / 180
      const [ox0, oy0] = polar(150, 200, rOut, a0)
      const [ox1, oy1] = polar(150, 200, rOut, a1)
      const [ix1, iy1] = polar(150, 200, rIn, a1)
      const [ix0, iy0] = polar(150, 200, rIn, a0)
      wedges.push(
        <path
          key={`${k}-${s}`}
          d={`M${ox0} ${oy0} A${rOut} ${rOut} 0 0 1 ${ox1} ${oy1} L${ix1} ${iy1} A${rIn} ${rIn} 0 0 0 ${ix0} ${iy0} Z`}
          fill={colours[s]}
        />
      )
    }
  }
  return (
    <>
      <defs>
        <filter id={`${id}-dye`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.02"
            numOctaves="2"
            seed="4"
          />
          <feDisplacementMap in="SourceGraphic" scale="18" />
          <feGaussianBlur stdDeviation="3.5" />
        </filter>
      </defs>
      <rect width={W} height={H} fill={C.purple} />
      <g filter={`url(#${id}-dye)`}>{wedges}</g>
      <circle cx="150" cy="200" r="10" fill={C.cream} opacity="0.8" />
      <Grain id={id} amount={0.1} />
    </>
  )
}

/** Abstract folds of saffron and vermilion cloth on maroon. */
function SaffronRobes({ id }: { id: string }) {
  return (
    <>
      <PaintDefs id={id} scale={6} />
      <rect width={W} height={H} fill={C.maroon} />
      <g filter={`url(#${id}-paint)`}>
        <path
          d="M-20 120 C 80 60, 160 180, 320 100 L 320 240 C 200 300, 100 200, -20 260 Z"
          fill={C.saffron}
        />
        <path
          d="M-20 240 C 90 310, 190 210, 320 290 L 320 420 L -20 420 Z"
          fill="#d9772b"
        />
        <path
          d="M60 -20 C 120 80, 80 200, 140 420 L 210 420 C 170 240, 210 90, 140 -20 Z"
          fill={C.vermilion}
          opacity="0.85"
        />
        <g fill="none" stroke={C.maroon} strokeWidth="2" opacity="0.35">
          <path d="M-10 170 C 90 120, 170 220, 310 150" />
          <path d="M-10 330 C 90 380, 190 290, 310 350" />
          <path d="M120 -10 C 150 120, 120 240, 170 410" />
        </g>
      </g>
      <Grain id={id} amount={0.14} />
    </>
  )
}

/** Strings of prayer flags across a mountain sky (a colour photograph). */
function PrayerFlags({ id }: { id: string }) {
  const flagColours = ["#2f62b3", "#f4f2ec", C.vermilion, "#3f9a5a", "#f2c230"]
  const string = (
    p0: [number, number],
    c: [number, number],
    p2: [number, number],
    n: number
  ) =>
    Array.from({ length: n }, (_, i) => {
      const t = (i + 0.5) / n
      const x = (1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * c[0] + t ** 2 * p2[0]
      const y = (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * c[1] + t ** 2 * p2[1]
      const dx = 2 * (1 - t) * (c[0] - p0[0]) + 2 * t * (p2[0] - c[0])
      const dy = 2 * (1 - t) * (c[1] - p0[1]) + 2 * t * (p2[1] - c[1])
      const deg = round((Math.atan2(dy, dx) * 180) / Math.PI)
      return (
        <rect
          key={i}
          x={round(x - 9)}
          y={round(y)}
          width="18"
          height="22"
          fill={flagColours[i % flagColours.length]}
          transform={`rotate(${deg} ${round(x)} ${round(y)})`}
        />
      )
    })
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3f78c4" />
          <stop offset="1" stopColor="#b9d2ee" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      <polygon
        points="0,300 60,215 95,245 150,168 205,235 240,205 300,262 300,400 0,400"
        fill="#eef2f6"
      />
      <polygon
        points="150,168 172,262 205,235 240,205 255,300 140,300"
        fill="#c7d2de"
      />
      <polygon
        points="0,336 80,304 160,324 240,298 300,318 300,400 0,400"
        fill="#55687f"
      />
      <path
        d="M-10 70 Q150 150 310 90"
        stroke="#2a2a2a"
        strokeWidth="1"
        fill="none"
      />
      {string([-10, 70], [150, 150], [310, 90], 13)}
      <path
        d="M-10 160 Q150 240 310 170"
        stroke="#2a2a2a"
        strokeWidth="1"
        fill="none"
      />
      {string([-10, 160], [150, 240], [310, 170], 13)}
      <Grain id={id} amount={0.14} />
    </>
  )
}

/** Layered blue ridges at first light (a colour photograph). */
function HimalayaBlue({ id }: { id: string }) {
  const ridges = [
    {
      fill: "#b8cde6",
      d: "M0 220 L40 190 L80 210 L130 150 L170 200 L220 170 L260 196 L300 160",
    },
    {
      fill: "#8aaad2",
      d: "M0 260 L50 236 L100 252 L150 214 L200 246 L250 222 L300 240",
    },
    {
      fill: "#5a7fb5",
      d: "M0 300 L60 280 L110 296 L170 268 L230 292 L300 276",
    },
    { fill: "#2f4f86", d: "M0 344 L70 326 L140 340 L210 318 L300 336" },
  ]
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9ec2ea" />
          <stop offset="1" stopColor="#e7eef6" />
        </linearGradient>
        <filter id={`${id}-glow`}>
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      <circle
        cx="205"
        cy="112"
        r="24"
        fill="#fbfaf5"
        opacity="0.9"
        filter={`url(#${id}-glow)`}
      />
      {ridges.map((r) => (
        <path key={r.fill} d={`${r.d} V400 H0 Z`} fill={r.fill} />
      ))}
      <Grain id={id} amount={0.16} />
    </>
  )
}

// ── More styles ──────────────────────────────────────────────────────────────

/** Primary-colour geometry, Bauhaus style. */
function Bauhaus({ id }: { id: string }) {
  return (
    <>
      <rect width={W} height={H} fill="#efe8d8" />
      <rect x="170" y="58" width="92" height="150" fill="#f2c230" />
      <circle cx="112" cy="142" r="78" fill="#d2452f" />
      <path d="M300 400 L300 222 A178 178 0 0 0 122 400 Z" fill="#2a55a3" />
      <circle cx="252" cy="318" r="20" fill="#efe8d8" />
      <rect x="38" y="20" width="2" height="236" fill={C.ink} />
      <rect x="30" y="272" width="150" height="14" fill={C.ink} />
      <rect x="30" y="298" width="98" height="14" fill={C.ink} />
      <rect x="30" y="324" width="52" height="14" fill={C.ink} />
      <Grain id={id} amount={0.08} />
    </>
  )
}

/** A swimmer in a pool, seen from straight above (a colour photograph). */
function Swim({ id }: { id: string }) {
  const caustic = (y: number, phase: number) => {
    const points = Array.from({ length: 31 }, (_, i) => {
      const x = i * 10
      return `${x} ${round(y + Math.sin((x / 300) * Math.PI * 4 + phase) * 6)}`
    })
    return `M${points.join(" L")}`
  }
  return (
    <>
      <defs>
        <linearGradient id={`${id}-water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4cc0cf" />
          <stop offset="1" stopColor="#2386aa" />
        </linearGradient>
        <filter id={`${id}-soft`}>
          <feGaussianBlur stdDeviation="1.2" />
        </filter>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-water)`} />
      <g
        fill="none"
        stroke="#c4eef4"
        strokeWidth="2"
        opacity="0.35"
        filter={`url(#${id}-soft)`}
      >
        {Array.from({ length: 12 }, (_, k) => (
          <path key={k} d={caustic(40 + k * 32, k * 1.3)} />
        ))}
      </g>
      {[60, 150, 240].map((x) => (
        <g key={x}>
          <line
            x1={x}
            y1="26"
            x2={x}
            y2="400"
            stroke="#f6f3ec"
            strokeWidth="5"
            strokeDasharray="9 9"
          />
          <line
            x1={x}
            y1="35"
            x2={x}
            y2="400"
            stroke="#d2452f"
            strokeWidth="5"
            strokeDasharray="9 9"
          />
        </g>
      ))}
      <rect width={W} height="26" fill="#ebe5d9" />
      <rect y="26" width={W} height="3" fill="#cfc7b8" />
      {/* the swimmer, front crawl, heading up the lane */}
      <path
        d="M195 206 L186 250 L204 250 Z"
        fill="#e9f7fa"
        opacity="0.45"
        filter={`url(#${id}-soft)`}
      />
      <ellipse cx="195" cy="214" rx="7" ry="17" fill="#d9a07a" />
      <path
        d="M190 204 L176 186 M200 210 L212 226"
        stroke="#d9a07a"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="195" cy="196" r="6" fill="#d2452f" />
      <Grain id={id} amount={0.12} />
    </>
  )
}

/** Lemons in a blue bowl, a simple still life. */
function Lemons({ id }: { id: string }) {
  const lemons = [
    { x: 112, y: 232, deg: -20 },
    { x: 160, y: 222, deg: 12 },
    { x: 200, y: 238, deg: 28 },
  ]
  const lemon = (x: number, y: number, deg: number) => (
    <g key={`${x}-${y}`} transform={`rotate(${deg} ${x} ${y})`}>
      <ellipse cx={x} cy={y} rx="30" ry="22" fill="#f2c230" />
      <ellipse cx={x + 31} cy={y} rx="5" ry="4" fill="#f2c230" />
      <ellipse
        cx={x - 6}
        cy={y + 7}
        rx="18"
        ry="9"
        fill="#e0a91f"
        opacity="0.6"
      />
    </g>
  )
  return (
    <>
      <rect width={W} height={H} fill="#efe3cf" />
      <rect y="292" width={W} height="108" fill="#f7f2e8" />
      <g stroke="#2a55a3" strokeWidth="3" opacity="0.45">
        {Array.from({ length: 16 }, (_, i) => (
          <line key={i} x1={i * 20 + 5} y1="292" x2={i * 20 + 5} y2="400" />
        ))}
      </g>
      <ellipse cx="150" cy="306" rx="96" ry="10" fill="#000" opacity="0.12" />
      <ellipse cx="150" cy="250" rx="90" ry="14" fill="#1e3f80" />
      <path
        d="M132 206 C 140 186 160 180 170 190 C 156 192 144 198 132 206 Z"
        fill="#3f8a4f"
      />
      {lemons.map((l) => lemon(l.x, l.y, l.deg))}
      <path d="M60 250 Q150 344 240 250 Z" fill="#2a55a3" />
      <path
        d="M60 250 Q150 262 240 250"
        fill="none"
        stroke="#3c6fc4"
        strokeWidth="4"
      />
      {lemon(246, 336, -8)}
      <Grain id={id} amount={0.1} />
    </>
  )
}

// ── Black-and-white works ────────────────────────────────────────────────────

/** A ploughed field running up to a misty forest edge (a black-and-white photograph). */
function FieldEdge({ id }: { id: string }) {
  // a forest edge: overlapping canopies of uneven size along `base`, deterministic
  const canopies = (base: number, size: number, phase: number) =>
    Array.from({ length: Math.ceil(W / (size * 0.9)) + 1 }, (_, i) => {
      const x = i * size * 0.9 + 6 * Math.sin(i * 1.7 + phase)
      const r = size * (0.6 + 0.4 * Math.abs(Math.sin(i * 2.3 + phase)))
      return { x: round(x), y: round(base - r * 0.6), r: round(r) }
    })
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bebdb8" />
          <stop offset="1" stopColor="#efeee9" />
        </linearGradient>
        <linearGradient id={`${id}-field`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#9a9994" />
          <stop offset="1" stopColor="#363533" />
        </linearGradient>
        <linearGradient id={`${id}-mist`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f2f1ec" stopOpacity="0" />
          <stop offset="0.6" stopColor="#f2f1ec" stopOpacity="0.7" />
          <stop offset="1" stopColor="#f2f1ec" stopOpacity="0" />
        </linearGradient>
        <filter id={`${id}-haze`}>
          <feGaussianBlur stdDeviation="2.5" />
        </filter>
        <clipPath id={`${id}-ground`}>
          <rect y="236" width={W} height="164" />
        </clipPath>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-sky)`} />
      <g fill="#a9a8a3" filter={`url(#${id}-haze)`}>
        {canopies(214, 14, 1).map((c) => (
          <circle key={c.x} cx={c.x} cy={c.y} r={c.r} />
        ))}
        <rect y="206" width={W} height="34" />
      </g>
      <rect y="186" width={W} height="40" fill={`url(#${id}-mist)`} />
      <g fill="#474644">
        {canopies(238, 20, 4).map((c) => (
          <circle key={c.x} cx={c.x} cy={c.y} r={c.r} />
        ))}
        <rect y="226" width={W} height="14" />
      </g>
      <rect y="236" width={W} height="164" fill={`url(#${id}-field)`} />
      <g
        clipPath={`url(#${id}-ground)`}
        stroke="#262523"
        strokeWidth="1.6"
        opacity="0.4"
      >
        {Array.from({ length: 25 }, (_, k) => {
          const i = k - 12
          return (
            <line
              key={i}
              x1={150 + i * 5}
              y1="236"
              x2={150 + i * 55}
              y2="400"
            />
          )
        })}
      </g>
      {/* one tree standing alone in the field */}
      <g fill="#1d1d1b">
        <rect x="213" y="236" width="4" height="26" />
        <ellipse cx="215" cy="226" rx="20" ry="22" />
        <ellipse cx="203" cy="234" rx="11" ry="10" />
        <ellipse cx="228" cy="232" rx="12" ry="11" />
      </g>
      <Grain id={id} amount={0.22} seed={21} />
    </>
  )
}

/** Op art: black and white stripes that swell outward in the middle. */
function Swell({ id }: { id: string }) {
  const stripe = 15
  const edges = Array.from(
    { length: Math.ceil(W / stripe) + 2 },
    (_, i) => i * stripe - stripe
  )
  const shift = (x0: number, y: number) =>
    round(
      x0 +
        34 *
          Math.exp(-((y - 200) ** 2) / (2 * 85 ** 2)) *
          Math.tanh((x0 - 150) / 55)
    )
  const ys = Array.from({ length: 41 }, (_, i) => i * 10)
  return (
    <>
      <rect width={W} height={H} fill="#f3f1ec" />
      {edges
        .slice(0, -1)
        .map((x0, i) =>
          i % 2 ? null : (
            <polygon
              key={x0}
              points={[
                ...ys.map((y) => `${shift(x0, y)},${y}`),
                ...[...ys]
                  .reverse()
                  .map((y) => `${shift(x0 + stripe, y)},${y}`),
              ].join(" ")}
              fill={C.ink}
            />
          )
        )}
      <Grain id={id} amount={0.06} />
    </>
  )
}

/** Incense smoke rising in the dark (a black-and-white photograph). */
function Incense({ id }: { id: string }) {
  const curls = [
    {
      d: "M150 318 C 120 270, 190 230, 150 180 S 110 110, 160 40",
      w: 9,
      o: 0.28,
    },
    {
      d: "M150 318 C 175 280, 120 240, 160 200 S 200 120, 140 30",
      w: 6,
      o: 0.35,
    },
    {
      d: "M150 318 C 135 290, 170 260, 140 220 S 120 150, 175 90",
      w: 4,
      o: 0.45,
    },
  ]
  return (
    <>
      <defs>
        <linearGradient id={`${id}-dark`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0d0d0d" />
          <stop offset="1" stopColor="#242424" />
        </linearGradient>
        <filter id={`${id}-haze`}>
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id={`${id}-wisp`}>
          <feGaussianBlur stdDeviation="0.6" />
        </filter>
      </defs>
      <rect width={W} height={H} fill={`url(#${id}-dark)`} />
      <g
        fill="none"
        stroke="#dcdcd8"
        strokeLinecap="round"
        filter={`url(#${id}-haze)`}
      >
        {curls.map((c) => (
          <path key={c.d} d={c.d} strokeWidth={c.w} opacity={c.o} />
        ))}
      </g>
      <path
        d="M150 318 C 128 286, 176 252, 148 206 S 128 132, 168 70"
        fill="none"
        stroke="#f0f0ec"
        strokeWidth="1.5"
        opacity="0.8"
        filter={`url(#${id}-wisp)`}
      />
      <line
        x1="150"
        y1="320"
        x2="150"
        y2="392"
        stroke="#6b6b6b"
        strokeWidth="3"
      />
      <circle cx="150" cy="319" r="3" fill="#f4f4f2" />
      <ellipse cx="150" cy="394" rx="44" ry="6" fill="#2b2b2b" />
      <Grain id={id} amount={0.25} seed={17} />
    </>
  )
}

const compositions: Record<ArtId, (props: { id: string }) => React.ReactNode> =
  {
    "inner-sun": InnerSun,
    "peace-sign": PeaceSign,
    bauhaus: Bauhaus,
    mandala: Mandala,
    "lotus-pose": LotusPose,
    swim: Swim,
    "singing-bowl": SingingBowl,
    "summer-of-love": SummerOfLove,
    lemons: Lemons,
    "tie-dye": TieDye,
    "saffron-robes": SaffronRobes,
    "prayer-flags": PrayerFlags,
    "himalaya-blue": HimalayaBlue,
    field: FieldEdge,
    swell: Swell,
    incense: Incense,
  }

function Artwork({ print, className }: { print: Print; className?: string }) {
  const Composition = compositions[print.art]
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={`${print.title} by ${print.artist}`}
      className={cn("block h-auto w-full", className)}
    >
      <Composition id={`art-${print.id}`} />
    </svg>
  )
}

const frameClass: Record<Exclude<FramingId, "none">, string> = {
  black: "bg-neutral-900",
  white: "bg-[#f6f5f1] ring-1 ring-black/10",
  oak: "bg-[linear-gradient(135deg,#c8a17a,#a87d55_45%,#c59a6f_70%,#9c7049)]",
}

/** Any image as it would hang: bare with a soft shadow, or in a frame with a white mount. */
function Frame({
  framing,
  className,
  children,
}: {
  framing: FramingId
  className?: string
  children: React.ReactNode
}) {
  if (framing === "none") {
    return (
      <div
        className={cn(
          "shadow-[0_6px_20px_-8px_rgb(0_0_0/0.35)] [&>*]:block",
          className
        )}
      >
        {children}
      </div>
    )
  }
  return (
    <div
      className={cn(
        "p-[4%] shadow-[0_10px_30px_-10px_rgb(0_0_0/0.45)]",
        frameClass[framing],
        className
      )}
    >
      <div className="bg-white p-[8%] shadow-[inset_0_1px_3px_rgb(0_0_0/0.15)] [&>*]:block">
        {children}
      </div>
    </div>
  )
}

function FramedArtwork({
  print,
  framing,
  className,
}: {
  print: Print
  framing: FramingId
  className?: string
}) {
  return (
    <Frame framing={framing} className={className}>
      <Artwork print={print} />
    </Frame>
  )
}

export { Artwork, Frame, FramedArtwork }
