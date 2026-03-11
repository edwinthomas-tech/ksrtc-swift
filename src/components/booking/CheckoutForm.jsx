// src/components/booking/CheckoutForm.jsx
import { useState } from 'react'
import { Shield } from 'lucide-react'

export default function CheckoutForm({ booking, onConfirm }) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', gender: 'male', age: '',
  })
  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }))

  const valid = form.name && form.email && form.phone

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!valid) return
    onConfirm({ ...booking, passenger: form })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[1fr_290px] gap-6">

      {/* ── FORM ── */}
      <form onSubmit={handleSubmit} className="card p-8">
        <h3 className="font-serif text-[22px] text-forest mb-7">Passenger Details</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Full name — full width */}
          <div className="md:col-span-2">
            <label className="label-upper block mb-2">Full Name</label>
            <input
              type="text"
              className="k-input"
              value={form.name}
              onChange={set('name')}
              placeholder="As per government ID"
              required
            />
          </div>

          <div>
            <label className="label-upper block mb-2">Email</label>
            <input
              type="email"
              className="k-input"
              value={form.email}
              onChange={set('email')}
              placeholder="ticket@example.com"
              required
            />
          </div>

          <div>
            <label className="label-upper block mb-2">Phone</label>
            <input
              type="tel"
              className="k-input"
              value={form.phone}
              onChange={set('phone')}
              placeholder="+91 98765 43210"
              required
            />
          </div>

          <div>
            <label className="label-upper block mb-2">Gender</label>
            <select className="k-input" value={form.gender} onChange={set('gender')}>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other / Prefer not to say</option>
            </select>
          </div>

          <div>
            <label className="label-upper block mb-2">Age</label>
            <input
              type="number"
              className="k-input"
              value={form.age}
              onChange={set('age')}
              placeholder="e.g. 28"
              min="1" max="120"
            />
          </div>
        </div>

        {/* Cancellation policy */}
        <div className="mt-7 p-4 bg-cream rounded-xl border border-border-light">
          <div className="font-sans text-[12px] font-semibold text-forest mb-1.5 tracking-[0.04em] uppercase">
            Cancellation Policy
          </div>
          <p className="font-sans text-[12.5px] text-charcoal leading-[1.7]">
            Free cancellation up to 24 hours before departure. 50% refund for cancellations
            within 24 hours. No refund after scheduled departure.
          </p>
        </div>

        <button
          type="submit"
          className={`btn-forest w-full !rounded-xl !py-4 !text-[14px] mt-7
                      ${!valid ? 'opacity-50 cursor-not-allowed' : ''}`}
          disabled={!valid}
        >
          <span className="flex items-center gap-2 justify-center">
            <Shield size={15} />
            Confirm &amp; Pay — ₹{booking?.total}
          </span>
        </button>
      </form>

      {/* ── ORDER SUMMARY ── */}
      <div className="card p-6 self-start sticky top-[84px]">
        <h4 className="font-serif text-[18px] text-forest mb-5">Your Order</h4>

        <div className="space-y-2.5 mb-5">
          {[
            ['🚌', booking?.bus?.name],
            ['📍', `${booking?.bus?.from} → ${booking?.bus?.to}`],
            ['🕐', `Departs ${booking?.bus?.dep}`],
            ['💺', `Seats: ${booking?.seats?.join(', ')}`],
            ['📅', booking?.bus?.depFull?.split('T')[0] || '2025-03-15'],
          ].map(([icon, text]) => (
            <div key={text} className="flex gap-3">
              <span className="text-[14px] flex-shrink-0">{icon}</span>
              <span className="font-sans text-[13px] text-charcoal">{text}</span>
            </div>
          ))}
        </div>

        <div className="border-t border-border-light pt-4 flex justify-between items-center">
          <span className="font-serif text-[20px] text-forest">Total</span>
          <span className="font-serif text-[26px] text-gold">₹{booking?.total}</span>
        </div>

        {/* Trust badge */}
        <div className="mt-5 flex items-center gap-2 justify-center bg-ivory
                        rounded-lg border border-border-light py-3 px-4">
          <Shield size={14} className="text-leaf" />
          <span className="font-sans text-[11.5px] text-charcoal">
            Secure payment · No hidden fees
          </span>
        </div>
      </div>
    </div>
  )
}
