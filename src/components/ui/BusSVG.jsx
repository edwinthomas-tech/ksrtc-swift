// src/components/ui/BusSVG.jsx
// KSRTC Kerala Bus Illustration

export default function BusSVG({ width = 200, className = '' }) {
  const h = width * 0.48

  return (
    <svg
      width={width}
      height={h}
      viewBox="0 0 220 100"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Shadow */}
      <ellipse cx="110" cy="94" rx="85" ry="5" fill="rgba(0,0,0,0.15)" />

      {/* BUS BODY (RED) */}
      <rect x="10" y="28" width="200" height="48" rx="6" fill="#D32F2F" />

      {/* ROOF (CREAM/YELLOW) */}
      <rect x="10" y="18" width="200" height="14" rx="4" fill="#F5D76E" />

      {/* WINDOW FRAME BAND */}
      <rect x="10" y="32" width="200" height="26" fill="#F5D76E" />

      {/* WINDOWS */}
      {[30, 52, 74, 96, 118, 140, 162].map((x) => (
        <rect
          key={x}
          x={x}
          y="36"
          width="16"
          height="18"
          rx="2"
          fill="#1A1A1A"
        />
      ))}

      {/* DRIVER WINDOW */}
      <rect x="186" y="34" width="18" height="20" rx="2" fill="#1A1A1A" />

      {/* FRONT KSRTC BOARD */}
      <rect x="184" y="18" width="24" height="10" fill="#F5D76E" />
      <text
        x="196"
        y="26"
        fontSize="6"
        fontWeight="bold"
        textAnchor="middle"
        fill="#B71C1C"
        fontFamily="Arial"
      >
        KSRTC
      </text>

      {/* SIDE TEXT */}
      <text
        x="110"
        y="70"
        fontSize="10"
        textAnchor="middle"
        fill="#F5D76E"
        fontWeight="bold"
        fontFamily="Arial"
      >
        SUPER FAST
      </text>

      {/* DOOR */}
      <rect x="12" y="36" width="16" height="30" rx="2" fill="#B71C1C" />
      <line x1="20" y1="36" x2="20" y2="66" stroke="#F5D76E" strokeWidth="1" />

      {/* FRONT LIGHTS */}
      <circle cx="210" cy="60" r="3" fill="#FFD54F" />
      <circle cx="210" cy="52" r="3" fill="#FFD54F" />

      {/* UNDER BODY */}
      <rect x="20" y="70" width="180" height="6" fill="#333" />

      {/* WHEEL ARCH */}
      <rect x="36" y="66" width="30" height="10" rx="5" fill="#333" />
      <rect x="146" y="66" width="30" height="10" rx="5" fill="#333" />

      {/* WHEELS */}
      <circle cx="50" cy="78" r="12" fill="#222" />
      <circle cx="50" cy="78" r="6" fill="#555" />

      <circle cx="160" cy="78" r="12" fill="#222" />
      <circle cx="160" cy="78" r="6" fill="#555" />
    </svg>
  )
}