// src/components/ui/KolamDecor.jsx
// Rotating Kerala kolam / mandala — used as background decoration

export default function KolamDecor({ size = 200, opacity = 0.15, speed = '40s' }) {
  const cx = size / 2
  const cy = size / 2
  const r1 = size * 0.46
  const r2 = size * 0.37
  const r3 = size * 0.08
  const petalLen = size * 0.12
  const petalW = size * 0.05

  const angles8  = [0, 45, 90, 135, 180, 225, 270, 315]
  const angles6  = [0, 60, 120, 180, 240, 300]
  const angles12 = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      aria-hidden="true"
      style={{
        animation: `kolamSpin ${speed} linear infinite`,
        opacity,
        pointerEvents: 'none',
      }}
    >
      {/* Outer dashed ring */}
      <circle
        cx={cx} cy={cy} r={r1}
        stroke="#C8922A"
        strokeWidth="0.8"
        strokeDasharray="5 4"
      />

      {/* Middle solid ring */}
      <circle cx={cx} cy={cy} r={r2} stroke="#C8922A" strokeWidth="0.5" opacity="0.6" />

      {/* 8 outer petals */}
      {angles8.map((deg, i) => {
        const rad = (deg * Math.PI) / 180
        const ex = cx + Math.sin(rad) * (r2 - petalLen * 0.3)
        const ey = cy - Math.cos(rad) * (r2 - petalLen * 0.3)
        return (
          <g key={`petal-${i}`} transform={`rotate(${deg} ${cx} ${cy})`}>
            <ellipse
              cx={cx}
              cy={cy - r2 + petalLen * 0.6}
              rx={petalW}
              ry={petalLen}
              fill="#C8922A"
              opacity="0.9"
            />
          </g>
        )
      })}

      {/* 6 inner petal spokes */}
      {angles6.map((deg, i) => (
        <g key={`spoke-${i}`} transform={`rotate(${deg} ${cx} ${cy})`}>
          <line
            x1={cx} y1={cy - r3 * 2}
            x2={cx} y2={cy - r2 * 0.65}
            stroke="#C8922A"
            strokeWidth="0.8"
            opacity="0.7"
          />
          {/* diamond at end */}
          <polygon
            points={`${cx},${cy - r2 * 0.72} ${cx - 3},${cy - r2 * 0.62} ${cx},${cy - r2 * 0.52} ${cx + 3},${cy - r2 * 0.62}`}
            fill="#C8922A"
            opacity="0.8"
          />
        </g>
      ))}

      {/* 12 tick marks on outer ring */}
      {angles12.map((deg, i) => (
        <g key={`tick-${i}`} transform={`rotate(${deg} ${cx} ${cy})`}>
          <line
            x1={cx} y1={cy - r1 + 2}
            x2={cx} y2={cy - r1 + size * 0.04}
            stroke="#C8922A"
            strokeWidth="1"
            opacity="0.5"
          />
        </g>
      ))}

      {/* Centre ring */}
      <circle cx={cx} cy={cy} r={r3 * 2} fill="none" stroke="#C8922A" strokeWidth="1" />
      <circle cx={cx} cy={cy} r={r3 * 0.9} fill="#C8922A" opacity="0.9" />

      {/* 4 inner cross lines */}
      {[0, 90].map((deg, i) => (
        <g key={`cross-${i}`} transform={`rotate(${deg} ${cx} ${cy})`}>
          <line x1={cx} y1={cy - r3 * 2} x2={cx} y2={cy - r3 * 4.5} stroke="#C8922A" strokeWidth="0.8" opacity="0.6" />
          <line x1={cx} y1={cy + r3 * 2} x2={cx} y2={cy + r3 * 4.5} stroke="#C8922A" strokeWidth="0.8" opacity="0.6" />
        </g>
      ))}
    </svg>
  )
}
