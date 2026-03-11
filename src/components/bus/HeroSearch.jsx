// src/components/bus/HeroSearch.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, ArrowLeftRight, Calendar, MapPin, Flag } from 'lucide-react'
import KolamDecor from '../ui/KolamDecor'
import BusSVG from '../ui/BusSVG'
import { POPULAR_CITIES } from '../../data/mockBuses'

const QUICK_ROUTES = [
  { label: 'TVM → Bangalore', from: 'Thiruvananthapuram', to: 'Bangalore' },
  { label: 'Kochi → Chennai',  from: 'Kochi',             to: 'Chennai'   },
  { label: 'Kozhikode → Mysore', from: 'Kozhikode',       to: 'Mysore'    },
]

export default function HeroSearch() {
  const navigate = useNavigate()
  const [from, setFrom] = useState('Thiruvananthapuram')
  const [to,   setTo]   = useState('Bangalore')
  const [date, setDate] = useState('2025-03-15')
  const [trip, setTrip] = useState('one-way')

  const today = new Date().toISOString().split('T')[0]

  const swap = () => { const t = from; setFrom(to); setTo(t) }

  const handleSearch = (e) => {
    e.preventDefault()
    navigate(`/search?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`)
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center
                        pt-28 pb-16 px-5 overflow-hidden"
      style={{
        background: 'linear-gradient(160deg, #F5F0E8 0%, #EDE7D9 45%, #E5DAC8 100%)',
      }}
    >
      {/* Tile dot pattern */}
      <div className="tile-pattern absolute inset-0 pointer-events-none" />

      {/* Kolam top-right */}
      <div className="absolute -top-16 -right-16 pointer-events-none">
        <KolamDecor size={340} opacity={0.13} />
      </div>
      {/* Kolam bottom-left */}
      <div className="absolute -bottom-20 -left-20 pointer-events-none">
        <KolamDecor size={400} opacity={0.07} speed="55s" />
      </div>

      {/* Rolling bus */}
      <div className="absolute bottom-14 left-0 right-0 pointer-events-none overflow-hidden h-[80px]">
        <div className="absolute bottom-0 animate-bus-roll">
          <BusSVG width={170} />
        </div>
      </div>

      {/* ── CONTENT ── */}
      <div className="relative z-10 w-full max-w-[860px] text-center">

        {/* Ornament */}
        <div className="ornament justify-center animate-rise">
          <div className="ornament-line" />
          <span className="ornament-label">God's Own Country · Since 1965</span>
          <div className="ornament-line" />
        </div>

        {/* Headline */}
        <h1 className="font-serif text-forest leading-[1.08] mb-4
                       text-[clamp(2.4rem,6vw,4.6rem)] animate-rise delay-100">
          Journey Across Kerala,
          <br />
          <em className="italic text-gold">In Comfort.</em>
        </h1>

        <p className="font-cormorant italic font-light text-charcoal
                      text-[clamp(16px,2.2vw,21px)] leading-[1.7]
                      mb-12 animate-rise delay-200">
          Book seats on 2,400 daily services — from backwater towns to city centres.
        </p>

        {/* ── SEARCH BOX ── */}
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-2xl p-7 md:p-8 shadow-search border border-border-light
                     text-left animate-rise delay-300"
        >
          {/* Trip type tabs */}
          <div className="flex gap-2 mb-6">
            {['one-way', 'round-trip'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTrip(t)}
                className={`px-4 py-[7px] rounded-md text-[12px] font-sans font-semibold
                            tracking-[0.06em] uppercase cursor-pointer transition-all
                            ${trip === t
                              ? 'bg-forest text-ivory border border-forest'
                              : 'bg-transparent text-muted border border-border-light hover:border-border hover:text-charcoal'
                            }`}
              >
                {t === 'one-way' ? 'One Way' : 'Round Trip'}
              </button>
            ))}
          </div>

          {/* Fields row */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_1fr] gap-3 items-end">
            {/* From */}
            <div>
              <label className="label-upper block mb-2">From</label>
              <div className="relative">
                <MapPin size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sage pointer-events-none" />
                <input
                  list="cities-from"
                  className="k-input pl-9"
                  value={from}
                  onChange={(e) => setFrom(e.target.value)}
                  placeholder="City or depot…"
                  required
                />
                <datalist id="cities-from">
                  {POPULAR_CITIES.map((c) => <option key={c} value={c} />)}
                </datalist>
              </div>
            </div>

            {/* Swap button */}
            <div className="pb-[2px]">
              <button
                type="button"
                onClick={swap}
                className="w-10 h-[48px] rounded-lg bg-cream border border-border text-gold
                           flex items-center justify-center cursor-pointer
                           hover:bg-forest hover:text-ivory hover:border-forest
                           transition-all duration-200 group"
                aria-label="Swap cities"
              >
                <ArrowLeftRight size={16} className="transition-transform group-hover:rotate-180 duration-300" />
              </button>
            </div>

            {/* To */}
            <div>
              <label className="label-upper block mb-2">To</label>
              <div className="relative">
                <Flag size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sage pointer-events-none" />
                <input
                  list="cities-to"
                  className="k-input pl-9"
                  value={to}
                  onChange={(e) => setTo(e.target.value)}
                  placeholder="Destination…"
                  required
                />
                <datalist id="cities-to">
                  {POPULAR_CITIES.map((c) => <option key={c} value={c} />)}
                </datalist>
              </div>
            </div>

            {/* Date */}
            <div>
              <label className="label-upper block mb-2">Journey Date</label>
              <div className="relative">
                <Calendar size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sage pointer-events-none" />
                <input
                  type="date"
                  className="k-input pl-9"
                  value={date}
                  min={today}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          {/* Quick routes + Search CTA */}
          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {QUICK_ROUTES.map((r) => (
                <button
                  key={r.label}
                  type="button"
                  className="route-chip"
                  onClick={() => { setFrom(r.from); setTo(r.to) }}
                >
                  <svg width="7" height="7" viewBox="0 0 8 8" fill="none">
                    <rect x="4" y="0.5" width="5" height="5" rx="0.5" fill="#C8922A" transform="rotate(45 4 4)" />
                  </svg>
                  {r.label}
                </button>
              ))}
            </div>

            <button
              type="submit"
              className="btn-forest !rounded-xl !py-[13px] !px-8 !text-[13px]"
            >
              <span className="flex items-center gap-2">
                <Search size={15} />
                Search Buses
              </span>
            </button>
          </div>
        </form>

        {/* Stats row */}
        <div className="mt-11 flex flex-wrap gap-12 justify-center animate-rise delay-500">
          {[
            ['2,400+', 'Daily Buses'],
            ['800+',   'Routes'],
            ['1.2M+',  'Monthly Riders'],
            ['4.8 ★',  'Avg Rating'],
          ].map(([n, l]) => (
            <div key={l} className="text-center">
              <div className="font-serif text-[24px] text-forest leading-none">{n}</div>
              <div className="font-sans text-[12px] text-muted mt-1 tracking-[0.04em]">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
