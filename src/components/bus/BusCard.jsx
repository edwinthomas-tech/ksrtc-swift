// src/components/bus/BusCard.jsx
import { Wifi, Usb, Star, Clock, MapPin } from 'lucide-react'

const AMENITY_ICONS = {
  'WiFi':          <Wifi size={12} />,
  'USB Charging':  <Usb size={12} />,
  'Blanket':       '🛏',
  'Snack Box':     '🍱',
  'Reading Light': '💡',
}

const TYPE_BADGE = {
  'AC Sleeper':    'badge-sleeper',
  'AC Seater':     'badge-ac',
  'Non-AC Sleeper':'badge-express',
  'Non-AC Seater': 'badge-express',
}

export default function BusCard({ bus, onSelect, index = 0 }) {
  const badgeClass = TYPE_BADGE[bus.type] || 'badge-ac'
  const seatsLow   = bus.seats < 15

  return (
    <article
      className="bus-card p-6 md:p-7"
      style={{ animationDelay: `${index * 80}ms` }}
      onClick={() => onSelect(bus)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onSelect(bus)}
    >
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-5">

        {/* ── LEFT ── */}
        <div className="flex-1 min-w-0">
          {/* Name + Badge */}
          <div className="flex items-center gap-2.5 mb-3 flex-wrap">
            <h3 className="font-serif text-[18px] text-forest leading-none">
              {bus.name}
            </h3>
            <span className={`badge ${badgeClass}`}>{bus.type}</span>
            {bus.busClass === 'premium' && (
              <span className="badge badge-live">Premium</span>
            )}
          </div>

          {/* Time + Route */}
          <div className="flex items-center gap-5 mb-4">
            <div>
              <div className="font-serif text-[28px] text-ink leading-none">{bus.dep}</div>
              <div className="font-sans text-[12px] text-muted mt-1">{bus.fromCode || bus.from}</div>
            </div>

            {/* Journey line */}
            <div className="flex-1 max-w-[130px] text-center">
              <div className="font-sans text-[11px] text-muted mb-1.5 flex items-center justify-center gap-1">
                <Clock size={11} /> {bus.dur}
              </div>
              <div className="relative h-px bg-border-light">
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-border" />
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold" />
                {/* Moving dot */}
                <div className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-gold"
                     style={{ left: '40%', animation: 'float 2s ease-in-out infinite' }} />
              </div>
            </div>

            <div>
              <div className="font-serif text-[28px] text-ink leading-none">{bus.arr}</div>
              <div className="font-sans text-[12px] text-muted mt-1">{bus.toCode || bus.to}</div>
            </div>
          </div>

          {/* Amenities + Rating + Depot */}
          <div className="flex items-center gap-3 flex-wrap">
            {bus.amenities.slice(0, 3).map((a) => (
              <span
                key={a}
                className="inline-flex items-center gap-1.5 font-sans text-[11px] text-charcoal
                           bg-ivory border border-border-light px-2.5 py-1 rounded"
              >
                {AMENITY_ICONS[a] || '•'} {a}
              </span>
            ))}
            <span className="inline-flex items-center gap-1 font-sans text-[12px] text-gold font-semibold">
              <Star size={11} fill="currentColor" /> {bus.rating}
              <span className="text-muted font-normal">({bus.reviews})</span>
            </span>
            <span className="inline-flex items-center gap-1 font-sans text-[11px] text-muted">
              <MapPin size={11} /> {bus.depot}
            </span>
          </div>

          {/* Operator note */}
          {bus.operatorNote && (
            <div className="mt-2 font-sans text-[11.5px] text-sage italic">
              {bus.operatorNote}
            </div>
          )}
        </div>

        {/* ── RIGHT ── */}
        <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start gap-4 flex-shrink-0">
          <div className="text-right">
            <div className="font-sans text-[11px] text-muted mb-1">Starts from</div>
            <div className="font-serif text-[32px] text-forest leading-none">₹{bus.price}</div>
            <div className={`font-sans text-[12px] mt-1.5 ${seatsLow ? 'text-rust font-semibold' : 'text-leaf'}`}>
              {seatsLow ? `⚠ Only ${bus.seats} seats left` : `✓ ${bus.seats} seats available`}
            </div>
          </div>

          <button
            className="btn-forest !rounded-xl !py-[11px] !px-6 !text-[12px] flex-shrink-0"
            onClick={(e) => { e.stopPropagation(); onSelect(bus) }}
          >
            <span>Select Seats →</span>
          </button>
        </div>
      </div>
    </article>
  )
}
