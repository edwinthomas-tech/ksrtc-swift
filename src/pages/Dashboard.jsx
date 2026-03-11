// src/pages/Dashboard.jsx
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Download, MapPin, X } from 'lucide-react'
import { ElephantLogo } from '../components/ui/KeralaSymbols'
import { useStore } from '../store/useStore'

const TABS = ['All', 'Upcoming', 'Completed', 'Cancelled']

const STATUS_STYLE = {
  upcoming:  { label: 'Upcoming',  bg: 'bg-leaf/10',      text: 'text-leaf',      dot: 'bg-leaf' },
  completed: { label: 'Completed', bg: 'bg-muted/10',     text: 'text-muted',     dot: 'bg-muted' },
  cancelled: { label: 'Cancelled', bg: 'bg-red-50',       text: 'text-red-500',   dot: 'bg-red-400' },
}

export default function Dashboard() {
  const navigate = useNavigate()
  const { bookings, cancelBooking, isAuthenticated, user } = useStore()
  const [tab, setTab] = useState('All')
  const [cancelling, setCancelling] = useState(null)

  const filtered = bookings.filter(b => {
    if (tab === 'All')       return true
    return b.status.toLowerCase() === tab.toLowerCase()
  })

  const handleCancel = async (id) => {
    setCancelling(id)
    await new Promise(r => setTimeout(r, 600))
    cancelBooking(id)
    setCancelling(null)
  }

  const stats = {
    total:    bookings.length,
    upcoming: bookings.filter(b => b.status === 'upcoming').length,
    spent:    bookings.filter(b => b.status !== 'cancelled').reduce((s, b) => s + b.total, 0),
  }

  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <div className="bg-forest pt-24 pb-10 px-5">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="ornament-line opacity-40 !bg-amber-400" />
                <span className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-amber-400">
                  Passenger Portal
                </span>
              </div>
              <h1 className="font-serif text-[32px] text-white">
                {isAuthenticated ? `Welcome, ${user?.name?.split(' ')[0]}.` : 'My Journeys'}
              </h1>
              <p className="font-sans text-[13px] text-white/55 mt-1">
                Manage your bookings and travel history
              </p>
            </div>
            {isAuthenticated && (
              <div className="hidden md:flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gold/20 border-2 border-gold/40 flex items-center justify-center font-serif text-[18px] text-gold">
                  {user.avatar}
                </div>
                <div>
                  <div className="font-sans font-semibold text-[14px] text-white">{user.name}</div>
                  <div className="font-sans text-[12px] text-white/45">{user.email}</div>
                </div>
              </div>
            )}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mt-8">
            {[
              ['Total Trips',  stats.total,          '🚌'],
              ['Upcoming',     stats.upcoming,        '📅'],
              [`₹${stats.spent.toLocaleString()}`, 'Total spent', '💳'],
            ].map(([n, l, icon]) => (
              <div key={l} className="bg-white/8 border border-white/10 rounded-xl p-4 text-center">
                <div className="text-[24px] mb-2">{icon}</div>
                <div className="font-serif text-[22px] text-white leading-none">{n}</div>
                <div className="font-sans text-[11px] text-white/50 mt-1.5">{l}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-5 py-8">
        {/* Tabs */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-lg font-sans text-[13px] font-semibold cursor-pointer transition-all duration-200
                ${tab === t
                  ? 'bg-forest text-ivory border border-forest'
                  : 'bg-white text-charcoal border border-border-light hover:border-border'}`}
            >
              {t}
              {t !== 'All' && (
                <span className={`ml-2 font-sans text-[11px] px-1.5 py-0.5 rounded-full
                  ${tab === t ? 'bg-white/20 text-white' : 'bg-cream text-muted'}`}>
                  {bookings.filter(b => b.status.toLowerCase() === t.toLowerCase()).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-20">
            <ElephantLogo size={64} className="mx-auto mb-4 opacity-30" />
            <h3 className="font-serif text-[22px] text-forest mb-2">No bookings yet</h3>
            <p className="font-sans text-[14px] text-muted mb-6">Your travel history will appear here.</p>
            <Link to="/">
              <button className="btn-forest px-8 py-3 rounded-xl"><span>Book a Journey</span></button>
            </Link>
          </div>
        )}

        {/* Booking cards */}
        <div className="space-y-4">
          {filtered.map((booking, i) => {
            const s = STATUS_STYLE[booking.status]
            return (
              <motion.div
                key={booking.id}
                className="bus-card"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                layout
              >
                <div className="p-6 md:p-7">
                  <div className="flex flex-col md:flex-row justify-between gap-5">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span className="font-serif text-[17px] text-forest">{booking.bus.name}</span>
                        <span className={`inline-flex items-center gap-1.5 font-sans text-[10px] font-semibold tracking-[0.1em] uppercase px-2.5 py-1 rounded-full ${s.bg} ${s.text}`}>
                          <span className={`w-1.5 h-1.5 rounded-full ${s.dot}`} />
                          {s.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-4 mb-3">
                        <div>
                          <div className="font-serif text-[22px] text-ink leading-none">{booking.bus.dep}</div>
                          <div className="font-sans text-[11px] text-muted mt-1">{booking.bus.from}</div>
                        </div>
                        <div className="text-center">
                          <div className="font-sans text-[10px] text-muted">{booking.bus.dur}</div>
                          <div className="w-14 h-px bg-border-light my-1 relative">
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gold" />
                          </div>
                        </div>
                        <div>
                          <div className="font-serif text-[22px] text-ink leading-none">{booking.bus.arr}</div>
                          <div className="font-sans text-[11px] text-muted mt-1">{booking.bus.to}</div>
                        </div>
                      </div>

                      <div className="font-sans text-[12px] text-muted space-y-0.5">
                        <div>Seat{booking.seats.length > 1 ? 's' : ''}: {booking.seats.join(', ')} · {booking.bus.busNo}</div>
                        <div>Booking ID: <span className="font-semibold text-charcoal">{booking.id}</span></div>
                        {booking.journeyDate && <div>Journey: {booking.journeyDate}</div>}
                      </div>
                    </div>

                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-4">
                      <div className="md:text-right">
                        <div className="font-serif text-[26px] text-gold leading-none">₹{booking.total}</div>
                        <div className="font-sans text-[11px] text-muted mt-1">{booking.bus.type}</div>
                      </div>

                      <div className="flex gap-2 flex-wrap justify-end">
                        {booking.status === 'upcoming' && (
                          <>
                            <button
                              className="btn-forest text-[12px] px-4 py-2 rounded-lg"
                              onClick={() => navigate('/tracking')}
                            >
                              <span className="flex items-center gap-1.5">
                                <MapPin size={13} />
                                Track
                              </span>
                            </button>
                            <button
                              className="btn-ghost text-[12px] px-4 py-2 rounded-lg !text-red-400 hover:!bg-red-50 hover:!border-red-200"
                              onClick={() => handleCancel(booking.id)}
                              disabled={cancelling === booking.id}
                            >
                              {cancelling === booking.id
                                ? <span className="w-3 h-3 border border-red-300 border-t-red-500 rounded-full animate-spin" />
                                : <X size={14} />}
                            </button>
                          </>
                        )}
                        <button className="btn-outline text-[12px] px-4 py-2 rounded-lg">
                          <span className="flex items-center gap-1.5">
                            <Download size={13} />
                            Ticket
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
