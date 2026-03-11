// src/components/ui/KeralaSymbols.jsx
// All Kerala-specific SVG illustrations

// ── ELEPHANT LOGO ─────────────────────────────────────────────────
export function ElephantLogo({ size = 48, animated = false, className = '' }) {
  return (
    <svg
      width={size} height={size}
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      style={animated ? { animation: 'elephantWalk 3s ease-in-out infinite' } : {}}
    >
      {/* Body */}
      <ellipse cx="43" cy="47" rx="22" ry="18" fill="#1E3D2F" />
      {/* Head */}
      <ellipse cx="24" cy="34" rx="14" ry="13" fill="#1E3D2F" />
      {/* Ear */}
      <ellipse cx="13" cy="32" rx="9" ry="11" fill="#2E5C40" opacity="0.85" />
      <ellipse cx="13" cy="32" rx="6" ry="7.5" fill="#1E3D2F" opacity="0.5" />
      {/* Eye */}
      <circle cx="20" cy="29" r="2.8" fill="white" />
      <circle cx="20.5" cy="29.5" r="1.4" fill="#1A1410" />
      <circle cx="21.1" cy="28.9" r="0.5" fill="white" />
      {/* Trunk */}
      <path
        d="M 15 40 Q 7 47 9 56 Q 11 62 16 60"
        stroke="#1E3D2F" strokeWidth="5.5" fill="none" strokeLinecap="round"
        style={animated
          ? { transformOrigin: '15px 40px', animation: 'trunkWave 4s ease-in-out infinite' }
          : {}}
      />
      {/* Trunk tip curl */}
      <path d="M 16 60 Q 20 63 19 58" stroke="#1E3D2F" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* Tusk */}
      <path d="M 18 38 Q 11 37 9 42" stroke="#D4A43A" strokeWidth="2.8" fill="none" strokeLinecap="round" />
      {/* Legs */}
      <rect x="25" y="59" width="9" height="14" rx="4.5" fill="#1E3D2F" />
      <rect x="37" y="59" width="9" height="16" rx="4.5" fill="#1E3D2F" />
      <rect x="49" y="59" width="9" height="14" rx="4.5" fill="#1E3D2F" />
      {/* Tail */}
      <path d="M 64 45 Q 72 50 70 56 Q 68 60 65 58" stroke="#1E3D2F" strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* Caparison — decorative Kerala temple cloth */}
      <path d="M 27 41 Q 43 36 58 41 L 61 54 Q 43 58 25 54 Z" fill="#C8922A" opacity="0.95" />
      {/* Caparison pattern — temple dots */}
      <circle cx="34" cy="47" r="2.2" fill="#8B3A1A" />
      <circle cx="42" cy="45" r="2.2" fill="#8B3A1A" />
      <circle cx="50" cy="47" r="2.2" fill="#8B3A1A" />
      {/* Top caparison border */}
      <path d="M 27 41 Q 43 36 58 41" stroke="#D4A43A" strokeWidth="1.5" fill="none" />
      {/* Anklets */}
      <rect x="24" y="71" width="11" height="3" rx="1.5" fill="#C8922A" />
      <rect x="36" y="73" width="11" height="3" rx="1.5" fill="#C8922A" />
      <rect x="48" y="71" width="11" height="3" rx="1.5" fill="#C8922A" />
    </svg>
  )
}

// ── KSRTC BUS SVG ─────────────────────────────────────────────────
export function BusSVG({ width = 120, className = '' }) {
  const h = Math.round(width * 0.44)
  return (
    <svg
      width={width} height={h}
      viewBox="0 0 200 88"
      fill="none"
      className={className}
    >
      {/* Shadow */}
      <ellipse cx="100" cy="87" rx="85" ry="5" fill="rgba(30,61,47,0.1)" />
      {/* Body */}
      <rect x="8" y="18" width="178" height="55" rx="8" fill="#1E3D2F" />
      {/* Roof */}
      <rect x="8" y="18" width="178" height="12" rx="4" fill="#2E5C40" />
      {/* Gold stripe */}
      <rect x="8" y="30" width="178" height="5" fill="#C8922A" />
      {/* Front face panel */}
      <rect x="178" y="18" width="10" height="55" rx="3" fill="#162C22" />
      {/* Windows */}
      {[28, 58, 88, 118, 148].map(x => (
        <g key={x}>
          <rect x={x} y="38" width="25" height="18" rx="3"
            fill="rgba(180,220,255,0.65)"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="0.5" />
          {/* Window glare */}
          <rect x={x + 2} y="39" width="8" height="5" rx="1" fill="rgba(255,255,255,0.2)" />
        </g>
      ))}
      {/* KSRTC Text */}
      <text x="100" y="62" fontFamily="serif" fontWeight="bold" fontSize="9"
        fill="#D4A43A" textAnchor="middle" letterSpacing="2">KSRTC</text>
      {/* Headlight */}
      <rect x="180" y="30" width="7" height="14" rx="2" fill="#D4A43A" opacity="0.9" />
      <rect x="180" y="47" width="7" height="8" rx="2" fill="#E07B1A" opacity="0.8" />
      {/* Door */}
      <rect x="10" y="34" width="15" height="30" rx="2" fill="#4A7C5E" opacity="0.5" />
      <line x1="17.5" y1="34" x2="17.5" y2="64" stroke="#C8922A" strokeWidth="0.8" />
      {/* Step */}
      <rect x="8" y="68" width="30" height="5" rx="2" fill="#162C22" />
      {/* Wheels */}
      <circle cx="48" cy="75" r="12" fill="#2D2D2D" />
      <circle cx="48" cy="75" r="8" fill="#444" />
      <circle cx="48" cy="75" r="4" fill="#2D2D2D" />
      {[0, 60, 120, 180, 240, 300].map(a => (
        <line
          key={a}
          x1={48 + 4.5 * Math.cos(a * Math.PI / 180)}
          y1={75 + 4.5 * Math.sin(a * Math.PI / 180)}
          x2={48 + 8 * Math.cos(a * Math.PI / 180)}
          y2={75 + 8 * Math.sin(a * Math.PI / 180)}
          stroke="#333" strokeWidth="1.5"
        />
      ))}
      <circle cx="152" cy="75" r="12" fill="#2D2D2D" />
      <circle cx="152" cy="75" r="8" fill="#444" />
      <circle cx="152" cy="75" r="4" fill="#2D2D2D" />
      {[0, 60, 120, 180, 240, 300].map(a => (
        <line
          key={a}
          x1={152 + 4.5 * Math.cos(a * Math.PI / 180)}
          y1={75 + 4.5 * Math.sin(a * Math.PI / 180)}
          x2={152 + 8 * Math.cos(a * Math.PI / 180)}
          y2={75 + 8 * Math.sin(a * Math.PI / 180)}
          stroke="#333" strokeWidth="1.5"
        />
      ))}
    </svg>
  )
}

// ── KOLAM / MANDALA DECORATION ────────────────────────────────────
export function KolamDecor({ size = 120, opacity = 0.15, animate = true, className = '' }) {
  const cx = size / 2
  const petals = 8
  return (
    <svg
      width={size} height={size}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      className={className}
      style={animate ? { animation: 'kolamSpin 40s linear infinite', opacity } : { opacity }}
    >
      {/* Outer ring */}
      <circle cx={cx} cy={cx} r={cx * 0.9} stroke="#C8922A" strokeWidth="0.8" strokeDasharray="4 4" />
      <circle cx={cx} cy={cx} r={cx * 0.75} stroke="#C8922A" strokeWidth="0.4" />
      {/* Petals */}
      {Array.from({ length: petals }, (_, i) => {
        const angle = (i * 360) / petals
        return (
          <g key={i} transform={`rotate(${angle} ${cx} ${cx})`}>
            <ellipse cx={cx} cy={cx * 0.2} rx={cx * 0.09} ry={cx * 0.18} fill="#C8922A" />
          </g>
        )
      })}
      {/* Inner petals */}
      {Array.from({ length: petals }, (_, i) => {
        const angle = (i * 360) / petals + 22.5
        return (
          <g key={i} transform={`rotate(${angle} ${cx} ${cx})`}>
            <ellipse cx={cx} cy={cx * 0.35} rx={cx * 0.05} ry={cx * 0.1} fill="#C8922A" opacity="0.6" />
          </g>
        )
      })}
      {/* Spokes */}
      {Array.from({ length: 6 }, (_, i) => {
        const angle = (i * 360) / 6
        const rad = angle * Math.PI / 180
        return (
          <line
            key={i}
            x1={cx + cx * 0.3 * Math.cos(rad)}
            y1={cx + cx * 0.3 * Math.sin(rad)}
            x2={cx + cx * 0.55 * Math.cos(rad)}
            y2={cx + cx * 0.55 * Math.sin(rad)}
            stroke="#C8922A" strokeWidth="0.6"
          />
        )
      })}
      {/* Centre */}
      <circle cx={cx} cy={cx} r={cx * 0.15} fill="none" stroke="#C8922A" strokeWidth="0.8" />
      <circle cx={cx} cy={cx} r={cx * 0.06} fill="#C8922A" />
    </svg>
  )
}

// ── SECTION ORNAMENT ──────────────────────────────────────────────
export function Ornament({ label, dark = false }) {
  return (
    <div className="ornament">
      <div className={`ornament-line ${dark ? 'opacity-40' : ''}`} />
      <span className={`ornament-label ${dark ? '!text-amber-400' : ''}`}>{label}</span>
      <div className={`ornament-line ${dark ? 'opacity-40' : ''}`} />
    </div>
  )
}

// ── QR CODE DISPLAY ───────────────────────────────────────────────
export function QRCode({ value = '', size = 80 }) {
  // Deterministic pixel pattern from value string
  const hash = value.split('').reduce((a, c) => a + c.charCodeAt(0), 0)
  const grid = 9
  const cells = Array.from({ length: grid * grid }, (_, i) => {
    // Corner squares (finder patterns)
    const r = Math.floor(i / grid)
    const c = i % grid
    const topLeft     = r < 3 && c < 3
    const topRight    = r < 3 && c >= grid - 3
    const bottomLeft  = r >= grid - 3 && c < 3
    if (topLeft || topRight || bottomLeft) return true
    // Data cells
    return ((hash * (i + 7) * 31 + i * 13) % 3) === 0
  })

  const cellSize = size / grid
  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
      <rect width={size} height={size} fill="white" rx="4" />
      {cells.map((filled, i) => {
        const r = Math.floor(i / grid)
        const c = i % grid
        return filled ? (
          <rect
            key={i}
            x={c * cellSize + 0.5}
            y={r * cellSize + 0.5}
            width={cellSize - 1}
            height={cellSize - 1}
            fill="#1A1410"
            rx="0.5"
          />
        ) : null
      })}
    </svg>
  )
}
