// src/components/booking/TicketCard.jsx
import { useRef } from 'react'
import ElephantLogo from '../ui/ElephantLogo'

// Simple deterministic QR-like grid
function QRGrid({ seed, size = 80 }) {
  const cells = 9
  const cellSize = size / cells
  // Use seed string to make it deterministic
  const pattern = Array.from({ length: cells * cells }, (_, i) => {
    const code = seed.charCodeAt(i % seed.length) + i
    return code % 3 !== 0
  })
  // Force corner squares (QR finder patterns)
  const corners = []
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) {
    corners.push(r * cells + c)                          // top-left
    corners.push(r * cells + (cells - 1 - c))            // top-right
    corners.push((cells - 1 - r) * cells + c)            // bottom-left
  }
  corners.forEach((i) => { pattern[i] = true })

  return (
    <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
      <rect width={size} height={size} fill="white" rx="4" />
      {pattern.map((filled, i) => {
        const row = Math.floor(i / cells)
        const col = i % cells
        return filled ? (
          <rect
            key={i}
            x={col * cellSize + 1}
            y={row * cellSize + 1}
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

export default function TicketCard({ booking }) {
  const ticketNo = `KL-${booking?.bus?.busNo?.slice(-4) || '0000'}-${Date.now().toString().slice(-6)}`

  return (
    <div className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-card-hover">

      {/* Top colour bar */}
      <div
        className="h-[7px]"
        style={{ background: 'linear-gradient(90deg, #1E3D2F 0%, #C8922A 50%, #E07B1A 100%)' }}
      />

      <div className="p-7">
        {/* Header */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <ElephantLogo size={36} />
            <span className="font-serif text-[19px] text-forest">KSRTC Swift</span>
          </div>
          <span className="badge badge-confirm text-[10px] tracking-[0.1em]">● CONFIRMED</span>
        </div>

        {/* Route strip */}
        <div
          className="flex items-center justify-between py-5 mb-6"
          style={{ borderTop: '1px solid #E0D5C0', borderBottom: '1px solid #E0D5C0' }}
        >
          <div>
            <div className="font-serif text-[32px] text-ink leading-none">{booking?.bus?.dep}</div>
            <div className="font-sans text-[13px] text-muted mt-1.5">{booking?.bus?.from}</div>
          </div>

          <div className="flex-1 px-5 text-center">
            <div className="font-sans text-[11px] text-muted mb-2">{booking?.bus?.dur}</div>
            <div className="relative h-px bg-border-light mx-4">
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[18px]">
                🚌
              </div>
            </div>
          </div>

          <div className="text-right">
            <div className="font-serif text-[32px] text-ink leading-none">{booking?.bus?.arr}</div>
            <div className="font-sans text-[13px] text-muted mt-1.5">{booking?.bus?.to}</div>
          </div>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          {[
            ['Passenger', booking?.passenger?.name || 'Traveler'],
            ['Bus Number', booking?.bus?.busNo],
            ['Seat(s)',    booking?.seats?.join(', ')],
            ['Ticket No', ticketNo],
            ['Date',      booking?.bus?.depFull?.split('T')[0] || '2025-03-15'],
            ['Class',     booking?.bus?.type],
          ].map(([k, v]) => (
            <div key={k}>
              <div className="font-sans text-[10px] text-muted tracking-[0.12em] uppercase font-semibold">
                {k}
              </div>
              <div className="font-serif text-[15px] text-ink mt-1">{v}</div>
            </div>
          ))}
        </div>

        {/* Perforation */}
        <div className="ticket-perf -mx-7 my-5">
          <div className="perf-dot" />
          <div className="perf-line" />
          <div className="perf-dot" />
        </div>

        {/* QR + Amount */}
        <div className="flex items-center gap-5">
          <div className="flex-shrink-0 p-2 border border-border-light rounded-lg">
            <QRGrid seed={ticketNo} size={84} />
          </div>
          <div>
            <div className="font-sans text-[11px] text-muted mb-1">Scan at boarding point</div>
            <div className="font-serif text-[15px] text-ink mb-2">{ticketNo}</div>
            <div className="font-serif text-[22px] text-gold">₹{booking?.total}</div>
            <div className="font-sans text-[11px] text-leaf font-semibold mt-1">● Paid · Confirmed</div>
          </div>
        </div>
      </div>
    </div>
  )
}
