// Decorative background artwork, drawn in SVG so it stays sharp on every screen.

/** Circuit-board traces: lines with 45° bends ending in solder pads */
export function Circuit({ className = '', color = 'currentColor' }) {
  const traces = [
    'M0 40 H120 L150 70 H260 L290 40 H420',
    'M0 110 H60 L90 140 H210',
    'M480 0 V60 L510 90 V200 L540 230 H600',
    'M330 120 H420 L450 150 V260 L420 290 H300',
    'M0 210 H90 L120 240 V330 L150 360 H260',
    'M600 300 H500 L470 330 V400',
    'M200 400 V350 L230 320 H360 L390 290 H460',
    'M260 0 V30',
    'M560 140 H600',
    'M30 400 V300 L60 270 H170',
  ]
  const pads = [
    [420, 40], [210, 140], [600, 230], [300, 290], [260, 360], [470, 400],
    [460, 290], [260, 30], [560, 140], [170, 270], [120, 70], [330, 120],
  ]
  return (
    <svg className={className} viewBox="0 0 600 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {traces.map((d) => <path key={d} d={d} />)}
      </g>
      <g fill="none" stroke={color} strokeWidth="1.5">
        {pads.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />)}
      </g>
      <g fill={color}>
        {pads.slice(0, 6).map(([x, y]) => <circle key={`d${x}-${y}`} cx={x} cy={y} r="2" />)}
      </g>
    </svg>
  )
}

/** Large outlined "V" mark from the logo, used as a watermark */
export function VMark({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 200 160" aria-hidden="true">
      <path d="M4 4 H58 L100 76 L142 4 H196 L118 148 Q100 172 82 148 Z" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <path d="M58 4 L100 76" fill="none" stroke="currentColor" strokeWidth="1.2" />
    </svg>
  )
}

/** Contour lines, like a survey map */
export function Contours({ className = '' }) {
  const rings = [0, 1, 2, 3, 4, 5, 6, 7]
  return (
    <svg className={className} viewBox="0 0 400 400" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1">
        {rings.map((i) => {
          const r = 30 + i * 24
          return (
            <path
              key={i}
              d={`M${200 - r} 200
                 C${200 - r} ${200 - r * 0.8}, ${200 - r * 0.3} ${200 - r * 1.05}, ${200 + r * 0.2} ${200 - r}
                 S${200 + r * 1.1} ${200 - r * 0.2}, ${200 + r} ${200 + r * 0.25}
                 S${200 + r * 0.2} ${200 + r * 1.05}, ${200 - r * 0.35} ${200 + r * 0.9}
                 S${200 - r} ${200 + r * 0.3}, ${200 - r} 200 Z`}
            />
          )
        })}
      </g>
    </svg>
  )
}

/** Corner brackets, like a technical drawing frame */
export function Brackets({ className = '' }) {
  return (
    <span className={`brackets ${className}`} aria-hidden="true">
      <i /><i /><i /><i />
    </span>
  )
}
