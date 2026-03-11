// src/components/layout/Ticker.jsx
import { TICKER_ITEMS } from '../../data/routes'

export default function Ticker() {
  // Duplicate for seamless loop
  const items = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div className="bg-forest overflow-hidden py-[10px]" aria-hidden="true">
      <div
        className="flex whitespace-nowrap animate-marquee"
        style={{ width: 'max-content' }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-3 px-10 font-sans text-[11.5px] font-medium tracking-[0.1em] uppercase text-amber"
          >
            {/* Diamond bullet */}
            <svg width="7" height="7" viewBox="0 0 8 8" fill="none">
              <rect x="4" y="0.5" width="5" height="5" rx="0.5" fill="#D4A43A" transform="rotate(45 4 4)" />
            </svg>
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}
