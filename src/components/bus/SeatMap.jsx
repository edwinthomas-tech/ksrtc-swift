// src/components/bus/SeatMap.jsx
import { useState } from 'react'
import { generateSeatLayout } from '../../data/mockBuses'
import BusSVG from '../ui/BusSVG'

function Seat({ seat, onClick }) {
  const statusClass = {
    available: 'seat seat-available',
    booked:    'seat seat-booked',
    selected:  'seat seat-selected',
  }[seat.status]

  return (
    <button
      type="button"
      className={statusClass}
      onClick={() => onClick(seat)}
      disabled={seat.status === 'booked'}
      aria-label={`Seat ${seat.label} — ${seat.status}`}
      title={`Seat ${seat.label}`}
    >
      {seat.label}
    </button>
  )
}

export default function SeatMap({ bus, onContinue }) {
  const [seats, setSeats] = useState(() => generateSeatLayout(bus.id))
  const [selected, setSelected] = useState([])

  const toggle = (seat) => {
    if (seat.status === 'booked') return
    const isSelected = seat.status === 'selected'
    setSeats((prev) =>
      prev.map((s) =>
        s.id === seat.id ? { ...s, status: isSelected ? 'available' : 'selected' } : s
      )
    )
    setSelected((prev) =>
      isSelected ? prev.filter((id) => id !== seat.id) : [...prev, seat.id]
    )
  }

  // Build rows of 4 (2+aisle+2)
  const rows = Array.from({ length: 10 }, (_, r) => ({
    row: r + 1,
    left:  seats.slice(r * 4, r * 4 + 2),
    right: seats.slice(r * 4 + 2, r * 4 + 4),
  }))

  const total = selected.length * bus.price
  const available = seats.filter((s) => s.status === 'available').length
  const booked    = seats.filter((s) => s.status === 'booked').length

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 items-start">

      {/* ── SEAT MAP PANEL ── */}
      <div className="card p-7">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="font-serif text-[20px] text-forest">Select Your Seats</h3>
            <p className="body-sm mt-1">{bus.name} · {bus.type}</p>
          </div>
          <div className="text-right">
            <div className="font-sans text-[12px] text-muted">{bus.totalSeats} total</div>
            <div className="font-sans text-[13px] font-semibold text-forest">{available} available</div>
          </div>
        </div>

        {/* Bus front */}
        <div className="flex justify-center mb-6 pb-6 border-b border-dashed border-border-light">
          <div className="flex items-center gap-4 bg-cream border border-border-light
                          px-6 py-3 rounded-full">
            <BusSVG width={80} />
            <span className="font-sans text-[13px] text-charcoal">Front · Driver</span>
          </div>
        </div>

        {/* Column labels */}
        <div className="flex justify-center gap-2 mb-3">
          {['A', 'B', '', 'C', 'D'].map((l, i) => (
            <div
              key={i}
              className={`${i === 2 ? 'w-6' : 'w-[38px]'} text-center
                          font-sans text-[11px] font-semibold text-muted tracking-[0.1em] uppercase`}
            >
              {l}
            </div>
          ))}
        </div>

        {/* Rows */}
        <div className="flex flex-col gap-2">
          {rows.map(({ row, left, right }) => (
            <div key={row} className="flex items-center gap-2 justify-center">
              {/* Row number */}
              <div className="w-4 text-[10px] text-border font-sans text-right mr-1">
                {row}
              </div>

              {/* Left seats */}
              {left.map((s) => <Seat key={s.id} seat={s} onClick={toggle} />)}

              {/* Aisle */}
              <div className="w-6 h-[38px] flex items-center justify-center">
                <div className="w-px h-full bg-border-light" />
              </div>

              {/* Right seats */}
              {right.map((s) => <Seat key={s.id} seat={s} onClick={toggle} />)}
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-7 mt-7 pt-6
                        border-t border-dashed border-border-light">
          {[
            ['seat seat-available pointer-events-none', 'Available'],
            ['seat seat-selected pointer-events-none',  'Selected'],
            ['seat seat-booked pointer-events-none',    'Booked'],
          ].map(([cls, label]) => (
            <div key={label} className="flex items-center gap-2">
              <div className={`${cls} !w-[22px] !h-[22px] !rounded text-[9px]`} />
              <span className="font-sans text-[12px] text-muted">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── SUMMARY PANEL ── */}
      <div className="sticky top-[84px] flex flex-col gap-4">
        {/* Trip info */}
        <div className="card p-5">
          <h4 className="font-serif text-[17px] text-forest mb-4">Trip Summary</h4>
          <div className="space-y-2.5">
            {[
              ['🚌', bus.name],
              ['📍', `${bus.from} → ${bus.to}`],
              ['🕐', `${bus.dep} → ${bus.arr}`],
              ['⏱', bus.dur],
              ['🏢', bus.depot],
            ].map(([icon, text]) => (
              <div key={text} className="flex gap-3 items-start">
                <span className="text-[14px] flex-shrink-0">{icon}</span>
                <span className="font-sans text-[13px] text-charcoal">{text}</span>
              </div>
            ))}
          </div>

          <div className="mt-5 pt-4 border-t border-border-light space-y-2">
            {[
              ['Seats selected', selected.length],
              ['Fare / seat',    `₹${bus.price}`],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between font-sans text-[13px]">
                <span className="text-muted">{k}</span>
                <span className="text-charcoal">{v}</span>
              </div>
            ))}
            <div className="flex justify-between pt-3 border-t border-border-light">
              <span className="font-serif text-[18px] text-forest">Total</span>
              <span className="font-serif text-[22px] text-gold">₹{total}</span>
            </div>
          </div>
        </div>

        {/* Selected seat chips */}
        {selected.length > 0 && (
          <div className="card p-4">
            <div className="label-upper mb-3">Selected Seats</div>
            <div className="flex gap-2 flex-wrap">
              {selected.map((id) => (
                <span
                  key={id}
                  className="font-sans text-[12px] font-semibold text-forest
                             bg-cream border border-border px-3 py-1 rounded"
                >
                  Seat {id}
                </span>
              ))}
            </div>
          </div>
        )}

        <button
          className={`btn-forest !rounded-xl !py-[15px] w-full !text-[13px]
                      ${selected.length === 0 ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={selected.length === 0}
          onClick={() => onContinue({ bus, seats: selected, total })}
        >
          <span>Continue Booking →</span>
        </button>

        <p className="font-sans text-[11px] text-muted text-center">
          You can cancel up to 24 hrs before departure
        </p>
      </div>
    </div>
  )
}
