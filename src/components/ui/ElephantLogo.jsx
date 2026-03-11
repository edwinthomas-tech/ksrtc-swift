// src/components/ui/ElephantLogo.jsx
// Hand-crafted Kerala temple elephant — KSRTC Swift mascot

export default function ElephantLogo({ size = 48, animated = false, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      style={animated ? { animation: 'elephantWalk 3s ease-in-out infinite' } : {}}
      aria-label="KSRTC Swift elephant mascot"
    >
      {/* Body */}
      <ellipse cx="42" cy="46" rx="22" ry="18" fill="#1E3D2F" />

      {/* Head */}
      <ellipse cx="24" cy="34" rx="14" ry="13" fill="#1E3D2F" />

      {/* Ear — outer */}
      <ellipse cx="13" cy="32" rx="9" ry="11" fill="#4A7C5E" opacity="0.85" />
      {/* Ear — inner */}
      <ellipse cx="13" cy="32" rx="5.5" ry="7.5" fill="#2E5C40" opacity="0.6" />

      {/* Eye white */}
      <circle cx="20" cy="29" r="2.8" fill="white" />
      {/* Iris */}
      <circle cx="20.5" cy="29.5" r="1.4" fill="#1A1410" />
      {/* Catchlight */}
      <circle cx="21.2" cy="28.8" r="0.5" fill="white" />

      {/* Trunk — curved with animation origin */}
      <path
        d="M 16 40 Q 7 47 9 56 Q 11 62 15 60"
        stroke="#1E3D2F"
        strokeWidth="5.5"
        fill="none"
        strokeLinecap="round"
        style={
          animated
            ? { transformOrigin: '16px 40px', animation: 'trunkWave 4s ease-in-out infinite' }
            : {}
        }
      />

      {/* Tusk */}
      <path
        d="M 18 38 Q 11 36 9 41"
        stroke="#D4A43A"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Legs */}
      <rect x="25" y="58" width="9" height="14" rx="4.5" fill="#1E3D2F" />
      <rect x="37" y="58" width="9" height="16" rx="4.5" fill="#1E3D2F" />
      <rect x="49" y="58" width="9" height="14" rx="4.5" fill="#1E3D2F" />

      {/* Tail */}
      <path
        d="M 63 44 Q 71 49 69 56"
        stroke="#1E3D2F"
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
      />

      {/* Caparison — decorative temple cloth */}
      <path
        d="M 27 38 Q 42 33 57 38 L 59 52 Q 42 57 25 52 Z"
        fill="#C8922A"
        opacity="0.92"
      />

      {/* Caparison border trim */}
      <path
        d="M 27 38 Q 42 33 57 38"
        stroke="#D4A43A"
        strokeWidth="1"
        fill="none"
        opacity="0.7"
      />

      {/* Decoration — three gemstones on caparison */}
      <circle cx="34" cy="46" r="2.2" fill="#8B3A1A" />
      <circle cx="42" cy="44" r="2.2" fill="#8B3A1A" />
      <circle cx="50" cy="46" r="2.2" fill="#8B3A1A" />

      {/* Small dots between gems */}
      <circle cx="38" cy="45.5" r="1" fill="#D4A43A" opacity="0.8" />
      <circle cx="46" cy="44.5" r="1" fill="#D4A43A" opacity="0.8" />

      {/* Anklets — gold bands on each leg */}
      <rect x="24" y="70" width="11" height="3" rx="1.5" fill="#C8922A" />
      <rect x="36" y="72" width="11" height="3" rx="1.5" fill="#C8922A" />
      <rect x="48" y="70" width="11" height="3" rx="1.5" fill="#C8922A" />

      {/* Head ornament — gold dot between eyes */}
      <circle cx="24" cy="24" r="2.5" fill="#C8922A" />
      <circle cx="24" cy="24" r="1.2" fill="#D4A43A" />
    </svg>
  )
}
