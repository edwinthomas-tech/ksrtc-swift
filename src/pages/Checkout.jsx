// src/pages/Checkout.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'
import { useStore } from '../store/useStore'

export default function Checkout() {
  const navigate = useNavigate()
  const { selectedBus, selectedSeats, setBookingPassenger, addBooking, user } = useStore()
  const [form, setForm] = useState({
    name:   user?.name  || '',
    email:  user?.email || '',
    phone:  user?.phone || '',
    gender: 'male',
    age:    '',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  if (!selectedBus) { navigate('/search'); return null }

  const total = selectedSeats.length * selectedBus.price

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const validate = () => {
    const e = {}
    if (!form.name.trim())    e.name  = 'Name is required'
    if (!form.email.trim())   e.email = 'Email is required'
    if (!form.phone.trim())   e.phone = 'Phone is required'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleConfirm = async () => {
    if (!validate()) return
    setSubmitting(true)
    await new Promise(r => setTimeout(r, 1200))
    setBookingPassenger(form)
    const booking = addBooking({
      bus: selectedBus,
      seats: selectedSeats,
      total,
      passengerName:  form.name,
      passengerEmail: form.email,
      passengerPhone: form.phone,
      journeyDate:    new Date().toISOString().split('T')[0],
    })
    navigate('/ticket', { state: { bookingId: booking.id } })
  }

  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <div className="bg-forest pt-24 pb-8 px-5">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/seats')}
            className="font-sans text-[13px] text-amber-400 mb-3 cursor-pointer bg-transparent border-none flex items-center gap-2 hover:text-white transition-colors"
          >← Back to seats</button>
          <h1 className="font-serif text-[28px] text-white">Passenger Details</h1>
          <p className="font-sans text-[13px] text-white/55 mt-1">Complete your booking</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-5 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-6">

          {/* Form */}
          <motion.div
            className="bg-white border border-border-light rounded-2xl p-7 md:p-9"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="font-serif text-[20px] text-forest mb-7">Who's travelling?</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {/* Full name — full width */}
              <div className="md:col-span-2">
                <label className="label-upper block mb-2">Full Name</label>
                <input
                  className={`k-input ${errors.name ? 'border-red-400 focus:border-red-400' : ''}`}
                  value={form.name}
                  onChange={e => set('name', e.target.value)}
                  placeholder="As on government ID"
                />
                {errors.name && <p className="font-sans text-[12px] text-red-500 mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="label-upper block mb-2">Email</label>
                <input
                  type="email"
                  className={`k-input ${errors.email ? 'border-red-400' : ''}`}
                  value={form.email}
                  onChange={e => set('email', e.target.value)}
                  placeholder="ticket@example.com"
                />
                {errors.email && <p className="font-sans text-[12px] text-red-500 mt-1">{errors.email}</p>}
              </div>

              {/* Phone */}
              <div>
                <label className="label-upper block mb-2">Phone</label>
                <input
                  type="tel"
                  className={`k-input ${errors.phone ? 'border-red-400' : ''}`}
                  value={form.phone}
                  onChange={e => set('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                />
                {errors.phone && <p className="font-sans text-[12px] text-red-500 mt-1">{errors.phone}</p>}
              </div>

              {/* Gender */}
              <div>
                <label className="label-upper block mb-2">Gender</label>
                <select
                  className="k-input bg-white"
                  value={form.gender}
                  onChange={e => set('gender', e.target.value)}
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other / Prefer not to say</option>
                </select>
              </div>

              {/* Age */}
              <div>
                <label className="label-upper block mb-2">Age</label>
                <input
                  type="number"
                  className="k-input"
                  value={form.age}
                  onChange={e => set('age', e.target.value)}
                  placeholder="e.g. 28"
                  min="1" max="120"
                />
              </div>
            </div>

            {/* Cancellation policy */}
            <div className="mt-7 p-5 bg-cream rounded-xl border border-border">
              <div className="font-sans font-semibold text-[13px] text-forest mb-2">Cancellation Policy</div>
              <ul className="space-y-1">
                {[
                  'Free cancellation up to 24 hours before departure',
                  '50% refund if cancelled within 24 hours',
                  'No refund after bus departure',
                ].map(p => (
                  <li key={p} className="font-sans text-[13px] text-charcoal flex gap-2">
                    <span className="text-gold flex-none">·</span>{p}
                  </li>
                ))}
              </ul>
            </div>

            {/* Confirm button */}
            <motion.button
              className="btn-forest w-full py-[15px] rounded-xl text-[14px] mt-7"
              onClick={handleConfirm}
              disabled={submitting}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <span className="flex items-center justify-center gap-2">
                {submitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Processing…
                  </>
                ) : (
                  <>
                    <ShieldCheck size={16} />
                    Confirm Booking — ₹{total}
                  </>
                )}
              </span>
            </motion.button>
          </motion.div>

          {/* Order summary */}
          <motion.div
            className="bg-white border border-border-light rounded-2xl p-6 self-start lg:sticky lg:top-[88px]"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <h3 className="font-serif text-[18px] text-forest mb-5">Your Order</h3>
            <div className="space-y-2.5 mb-5">
              {[
                ['🚌', selectedBus.name],
                ['🏷️', selectedBus.type],
                ['📍', `${selectedBus.from} → ${selectedBus.to}`],
                ['🕐', `Departs ${selectedBus.dep}`],
                ['💺', `Seats: ${selectedSeats.join(', ')}`],
              ].map(([icon, val]) => (
                <div key={val} className="flex gap-3">
                  <span className="text-[13px]">{icon}</span>
                  <span className="font-sans text-[13px] text-charcoal">{val}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-border-light pt-4 flex justify-between items-center mb-4">
              <span className="font-serif text-[20px] text-forest">Total</span>
              <span className="font-serif text-[26px] text-gold">₹{total}</span>
            </div>

            <div className="bg-leaf/5 border border-leaf/20 rounded-lg p-3 flex items-start gap-2.5">
              <ShieldCheck size={15} className="text-leaf flex-none mt-[1px]" />
              <span className="font-sans text-[12px] text-charcoal">Secure payment · No hidden charges</span>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
