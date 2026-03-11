// src/pages/SeatSelection.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { BusSVG } from '../components/ui/KeralaSymbols'
import { Button } from '../components/ui/primitives'
import { generateSeatLayout } from '../data/mockBuses'
import { useStore } from '../store/useStore'

export default function SeatSelection() {
  const navigate = useNavigate()
  const { selectedBus, setSelectedSeats } = useStore()
  const [seats, setSeats] = useState(() =>
    selectedBus ? generateSeatLayout(selectedBus.id) : []
  )
  const [selected, setSelected] = useState([])

  if (!selectedBus) {
    navigate('/search')
    return null
  }

  const toggle = (seat) => {
    if (seat.status === 'booked') return
    const isSelected = selected.includes(seat.id)
    setSeats(prev => prev.map(s =>
      s.id === seat.id
        ? { ...s, status: isSelected ? 'available' : 'selected' }
        : s
    ))
    setSelected(prev =>
      isSelected ? prev.filter(id => id !== seat.id) : [...prev, seat.id]
    )
  }

  const handleContinue = () => {
    setSelectedSeats(selected)
    navigate('/checkout')
  }

  const total = selected.length * selectedBus.price

  // Build rows: 4 seats per row, aisle in middle
  const rows = Array.from({ length: 10 }, (_, r) => ({
    rowNum: r + 1,
    left:  seats.slice(r * 4, r * 4 + 2),
    right: seats.slice(r * 4 + 2, r * 4 + 4),
  }))

  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <div className="bg-forest pt-24 pb-8 px-5 md:px-10">
        <div className="max-w-5xl mx-auto">
          <button
            onClick={() => navigate('/search')}
            className="font-sans text-[13px] text-amber-400 mb-3 cursor-pointer bg-transparent border-none flex items-center gap-2 hover:text-white transition-colors"
          >
            ← Back to results
          </button>
          <h1 className="font-serif text-[28px] text-white">{selectedBus.name}</h1>
          <p className="font-sans text-[13px] text-white/55 mt-1">
            {selectedBus.from} → {selectedBus.to} · Departs {selectedBus.dep}
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-5 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-6 items-start">

          {/* ── SEAT MAP ── */}
          <motion.div
            className="bg-white border border-border-light rounded-2xl p-6 md:p-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {/* Bus front */}
            <div className="text-center mb-6 pb-6 border-b border-dashed border-border-light">
              <div className="inline-flex items-center gap-3 bg-cream border border-border px-6 py-3 rounded-full">
                <BusSVG width={64} />
                <div className="text-left">
                  <div className="font-sans text-[11px] text-muted tracking-[0.08em] uppercase font-semibold">Front</div>
                  <div className="font-serif text-[14px] text-forest">Driver's Cabin</div>
                </div>
              </div>
            </div>

            {/* Column headers */}
            <div className="flex justify-center mb-3">
              <div className="flex gap-2 items-center" style={{ width: 'fit-content' }}>
                {['A', 'B', '', 'C', 'D'].map((label, i) => (
                  <div
                    key={i}
                    className={`flex items-center justify-center font-sans text-[11px] font-semibold tracking-[0.08em] text-muted
                      ${i === 2 ? 'w-6' : 'w-[38px]'}`}
                  >
                    {label}
                  </div>
                ))}
                <div className="w-8" /> {/* Row num space */}
              </div>
            </div>

            {/* Seat rows */}
            <div className="flex flex-col gap-2 items-center">
              {rows.map((row) => (
                <div key={row.rowNum} className="flex items-center gap-2">
                  {/* Left seats */}
                  {row.left.map(seat => (
                    <motion.div
                      key={seat.id}
                      className={`seat ${
                        seat.status === 'booked'   ? 'seat-booked' :
                        seat.status === 'selected' ? 'seat-selected' :
                        'seat-available'
                      }`}
                      onClick={() => toggle(seat)}
                      whileHover={seat.status !== 'booked' ? { scale: 1.1 } : {}}
                      whileTap={seat.status !== 'booked' ? { scale: 0.95 } : {}}
                      layout
                    >
                      {seat.label}
                    </motion.div>
                  ))}

                  {/* Aisle */}
                  <div className="w-6 flex items-center justify-center">
                    <div className="w-px h-5 bg-border-light" />
                  </div>

                  {/* Right seats */}
                  {row.right.map(seat => (
                    <motion.div
                      key={seat.id}
                      className={`seat ${
                        seat.status === 'booked'   ? 'seat-booked' :
                        seat.status === 'selected' ? 'seat-selected' :
                        'seat-available'
                      }`}
                      onClick={() => toggle(seat)}
                      whileHover={seat.status !== 'booked' ? { scale: 1.1 } : {}}
                      whileTap={seat.status !== 'booked' ? { scale: 0.95 } : {}}
                      layout
                    >
                      {seat.label}
                    </motion.div>
                  ))}

                  {/* Row number */}
                  <div className="w-8 text-right font-sans text-[10px] text-muted font-semibold">
                    R{row.rowNum}
                  </div>
                </div>
              ))}
            </div>

            {/* Legend */}
            <div className="flex gap-6 justify-center mt-8 pt-6 border-t border-dashed border-border-light">
              {[
                ['seat-available', 'Available'],
                ['seat-selected',  'Selected'],
                ['seat-booked',    'Booked'],
              ].map(([cls, label]) => (
                <div key={cls} className="flex items-center gap-2">
                  <div className={`seat ${cls} w-6 h-6 !text-[9px] pointer-events-none rounded flex-none`} />
                  <span className="font-sans text-[12px] text-muted">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* ── SUMMARY PANEL ── */}
          <div className="lg:sticky lg:top-[88px] flex flex-col gap-4">
            {/* Trip info */}
            <motion.div
              className="bg-white border border-border-light rounded-2xl p-6"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h3 className="font-serif text-[18px] text-forest mb-4">Trip Summary</h3>
              <div className="space-y-3">
                {[
                  ['🚌', selectedBus.name],
                  ['🏷️', selectedBus.type],
                  ['📍', `${selectedBus.from} → ${selectedBus.to}`],
                  ['🕐', `${selectedBus.dep} → ${selectedBus.arr}`],
                  ['⏱', selectedBus.dur],
                  ['🅿️', selectedBus.busNo],
                ].map(([icon, val]) => (
                  <div key={val} className="flex gap-3 items-start">
                    <span className="text-[14px] flex-none mt-[1px]">{icon}</span>
                    <span className="font-sans text-[13px] text-charcoal">{val}</span>
                  </div>
                ))}
              </div>

              <div className="mt-5 pt-5 border-t border-border-light space-y-2">
                {[
                  ['Seats selected', selected.length || '—'],
                  ['Fare / seat',    `₹${selectedBus.price}`],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between items-center">
                    <span className="font-sans text-[13px] text-muted">{k}</span>
                    <span className="font-sans text-[13px] text-charcoal">{v}</span>
                  </div>
                ))}
                <div className="flex justify-between items-center pt-3 border-t border-border-light">
                  <span className="font-serif text-[18px] text-forest">Total</span>
                  <span className="font-serif text-[24px] text-gold">
                    {selected.length > 0 ? `₹${total}` : '—'}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Selected seats display */}
            <AnimatePresence>
              {selected.length > 0 && (
                <motion.div
                  className="bg-cream border border-border rounded-xl p-4"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <div className="label-upper mb-3">Selected Seats</div>
                  <div className="flex flex-wrap gap-2">
                    {selected.map(id => (
                      <span
                        key={id}
                        className="bg-white border border-border rounded font-sans text-[13px] font-semibold text-forest px-3 py-1 cursor-pointer hover:bg-red-50 hover:border-red-200 hover:text-red-500 transition-colors"
                        onClick={() => toggle(seats.find(s => s.id === id))}
                        title="Click to deselect"
                      >
                        {id} ×
                      </span>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              className="btn-forest w-full text-[14px] py-4 rounded-xl"
              style={{ opacity: selected.length === 0 ? 0.5 : 1 }}
              disabled={selected.length === 0}
              onClick={handleContinue}
              whileHover={selected.length > 0 ? { scale: 1.01 } : {}}
              whileTap={selected.length > 0 ? { scale: 0.99 } : {}}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: selected.length === 0 ? 0.5 : 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <span className="flex items-center justify-center gap-2 text-[14px]">
                Continue Booking
                {selected.length > 0 && <span className="bg-white/20 px-2 py-0.5 rounded text-[12px]">{selected.length} seat{selected.length > 1 ? 's' : ''}</span>}
                →
              </span>
            </motion.button>
          </div>
        </div>
      </div>
    </div>
  )
}
