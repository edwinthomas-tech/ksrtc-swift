// src/pages/Ticket.jsx
import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Download, MapPin, LayoutDashboard } from 'lucide-react'
import { ElephantLogo, QRCode } from '../components/ui/KeralaSymbols'
import { useStore } from '../store/useStore'

export default function Ticket() {
  const navigate   = useNavigate()
  const location   = useLocation()
  const { bookings, clearBookingFlow } = useStore()
  const [copied, setCopied] = useState(false)

  // Get the most recent booking (just confirmed)
  const bookingId = location.state?.bookingId
  const booking   = bookings.find(b => b.id === bookingId) || bookings[0]

  useEffect(() => {
    clearBookingFlow()
  }, [])

  if (!booking) {
    navigate('/')
    return null
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(booking.id)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-ivory flex items-center justify-center px-5 py-24">
      <div className="w-full max-w-[520px]">

        {/* Success header */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, type: 'spring', stiffness: 180 }}
        >
          <div className="w-20 h-20 rounded-full bg-white border-2 border-leaf flex items-center justify-center text-[36px] mx-auto mb-5 shadow-card">
            ✓
          </div>
          <h1 className="font-serif text-[32px] text-forest">Booking Confirmed</h1>
          <p className="font-cormorant italic text-[18px] text-muted mt-2">
            Have a pleasant journey, {booking.passengerName?.split(' ')[0]}.
          </p>
        </motion.div>

        {/* Ticket card */}
        <motion.div
          className="bg-white border border-border-light rounded-2xl overflow-hidden shadow-[0_8px_40px_rgba(30,61,47,0.12)]"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.15 }}
        >
          {/* Kerala gradient top bar */}
          <div className="h-2 bg-gradient-to-r from-forest via-gold to-saffron" />

          <div className="p-7 md:p-8">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <ElephantLogo size={38} />
                <div>
                  <div className="font-serif text-[18px] text-forest leading-none">KSRTC Swift</div>
                  <div className="font-sans text-[10px] text-muted tracking-[0.14em] uppercase mt-[2px]">
                    Kerala State Road Transport
                  </div>
                </div>
              </div>
              <span className="badge badge-confirm">● Confirmed</span>
            </div>

            {/* Route display */}
            <div className="flex items-center justify-between py-5 border-y border-border-light mb-5">
              <div>
                <div className="font-serif text-[32px] text-ink leading-none">{booking.bus.dep}</div>
                <div className="font-sans text-[12px] text-muted mt-1.5">{booking.bus.from}</div>
              </div>
              <div className="flex-1 text-center px-4">
                <div className="font-sans text-[11px] text-muted mb-2">{booking.bus.dur}</div>
                <div className="relative h-px bg-border-light">
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white px-2">
                    🚌
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="font-serif text-[32px] text-ink leading-none">{booking.bus.arr}</div>
                <div className="font-sans text-[12px] text-muted mt-1.5">{booking.bus.to}</div>
              </div>
            </div>

            {/* Details grid */}
            <div className="grid grid-cols-2 gap-4 mb-5">
              {[
                ['Passenger',  booking.passengerName],
                ['Bus No',     booking.bus.busNo],
                ['Seat(s)',    booking.seats.join(', ')],
                ['Bus Type',   booking.bus.type],
                ['Date',       booking.journeyDate],
                ['Status',     'Confirmed'],
              ].map(([k, v]) => (
                <div key={k}>
                  <div className="font-sans text-[10px] text-muted tracking-[0.12em] uppercase font-semibold">
                    {k}
                  </div>
                  <div className="font-serif text-[15px] text-ink mt-0.5">{v}</div>
                </div>
              ))}
            </div>

            {/* Perforation line */}
            <div className="flex items-center -mx-8 mb-5">
              <div className="w-4 h-4 rounded-full bg-ivory border border-border-light flex-none -ml-2" />
              <div className="flex-1 border-t-2 border-dashed border-border-light" />
              <div className="w-4 h-4 rounded-full bg-ivory border border-border-light flex-none -mr-2" />
            </div>

            {/* QR + Ticket ID */}
            <div className="flex items-center gap-5">
              <QRCode value={booking.id} size={88} />
              <div>
                <div className="font-sans text-[11px] text-muted tracking-[0.1em] uppercase mb-1">
                  Boarding Pass
                </div>
                <div
                  className="font-serif text-[17px] text-ink cursor-pointer hover:text-forest transition-colors"
                  onClick={handleCopy}
                  title="Click to copy"
                >
                  {booking.id}
                  {copied && (
                    <span className="ml-2 font-sans text-[11px] text-leaf">Copied!</span>
                  )}
                </div>
                <div className="font-sans text-[13px] text-gold font-semibold mt-1">
                  ₹{booking.total} · Paid
                </div>
                <div className="font-sans text-[11px] text-muted mt-2">
                  Show QR at boarding gate
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          className="flex gap-3 mt-6"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <button className="btn-forest flex-1 py-3.5 rounded-xl text-[13px]">
            <span className="flex items-center gap-2">
              <Download size={15} />
              Download PDF
            </span>
          </button>
          <button
            className="btn-outline flex-1 py-3.5 rounded-xl text-[12px]"
            onClick={() => navigate('/tracking')}
          >
            <span className="flex items-center gap-2">
              <MapPin size={14} />
              Track Bus
            </span>
          </button>
          <button
            className="btn-outline flex-1 py-3.5 rounded-xl text-[12px]"
            onClick={() => navigate('/dashboard')}
          >
            <span className="flex items-center gap-2">
              <LayoutDashboard size={14} />
              My Trips
            </span>
          </button>
        </motion.div>
      </div>
    </div>
  )
}
