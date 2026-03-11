// src/pages/Landing.jsx
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeftRight, Search } from 'lucide-react'
import { ElephantLogo, BusSVG, KolamDecor, Ornament } from '../components/ui/KeralaSymbols'
import { Button } from '../components/ui/primitives'
import { POPULAR_ROUTES, TRACKING_ROUTE, TICKER_ITEMS } from '../data/routes'
import { useStore } from '../store/useStore'

// ── ANIMATION VARIANTS ────────────────────────────────────────────
const rise = {
  hidden: { opacity: 0, y: 36 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
}
const stagger = { show: { transition: { staggerChildren: 0.12 } } }

// ── HERO ──────────────────────────────────────────────────────────
function Hero() {
  const navigate = useNavigate()
  const { setSearchQuery } = useStore()
  const [from, setFrom] = useState('Thiruvananthapuram')
  const [to,   setTo]   = useState('Bangalore')
  const [date, setDate] = useState(() => {
    const d = new Date(); d.setDate(d.getDate() + 1)
    return d.toISOString().split('T')[0]
  })
  const [tripType, setTripType] = useState('one-way')

  const swap = () => { setFrom(to); setTo(from) }

  const handleSearch = () => {
    setSearchQuery({ from, to, date })
    navigate('/search')
  }

  const quickFill = (f, t) => { setFrom(f); setTo(t) }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-5 pb-16 pt-28 overflow-hidden
      bg-gradient-to-br from-ivory via-cream to-[#E8DFC8]">

      {/* Tile pattern */}
      <div className="absolute inset-0 tile-pattern pointer-events-none" />

      {/* Kolam decorations */}
      <div className="absolute -top-16 -right-16 pointer-events-none hidden md:block">
        <KolamDecor size={320} opacity={0.13} />
      </div>
      <div className="absolute -bottom-20 -left-20 pointer-events-none hidden md:block">
        <KolamDecor size={380} opacity={0.08} />
      </div>

      {/* Animated bus rolling */}
      <div className="absolute bottom-14 left-0 right-0 pointer-events-none overflow-hidden h-[90px]">
        <div className="animate-bus-roll absolute bottom-0">
          <BusSVG width={150} />
        </div>
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 w-full max-w-[860px] text-center"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        {/* Ornament label */}
        <motion.div variants={rise} className="flex items-center justify-center gap-3 mb-5">
          <div className="w-10 h-px bg-border" />
          <span className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-gold">
            God's Own Country · Since 1965
          </span>
          <div className="w-10 h-px bg-border" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={rise}
          className="font-serif text-forest leading-[1.08] mb-3"
          style={{ fontSize: 'clamp(2.6rem, 6vw, 4.8rem)' }}
        >
          Journey Across Kerala,
          <br />
          <em className="italic text-gold">In Comfort.</em>
        </motion.h1>

        <motion.p variants={rise}
          className="font-cormorant italic font-light text-charcoal mb-12"
          style={{ fontSize: 'clamp(17px, 2.2vw, 22px)', lineHeight: 1.7 }}
        >
          Book seats on 2,400 daily services — from backwater towns to city centres.
        </motion.p>

        {/* Search Box */}
        <motion.div
          variants={rise}
          className="bg-white rounded-2xl p-6 md:p-8 shadow-search border border-border-light text-left"
        >
          {/* Trip type tabs */}
          <div className="flex gap-2 mb-6">
            {[['one-way', 'One Way'], ['round-trip', 'Round Trip']].map(([v, l]) => (
              <button
                key={v}
                onClick={() => setTripType(v)}
                className={`px-4 py-[7px] rounded-md font-sans text-[12px] font-semibold tracking-[0.06em] uppercase cursor-pointer transition-all duration-200
                  ${tripType === v
                    ? 'bg-forest text-ivory border border-forest'
                    : 'bg-transparent text-muted border border-border-light hover:border-border'}`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Fields grid */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr_1fr] gap-3 items-end">
            {/* From */}
            <div className="flex flex-col gap-2">
              <label className="label-upper">From</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sage">📍</span>
                <input
                  className="k-input pl-10"
                  value={from}
                  onChange={e => setFrom(e.target.value)}
                  placeholder="City or depot…"
                />
              </div>
            </div>

            {/* Swap */}
            <div className="pb-px">
              <button
                onClick={swap}
                className="w-10 h-[50px] rounded-lg bg-cream border border-border flex items-center justify-center text-gold cursor-pointer
                  hover:bg-forest hover:text-ivory hover:border-forest transition-all duration-200"
              >
                <ArrowLeftRight size={16} />
              </button>
            </div>

            {/* To */}
            <div className="flex flex-col gap-2">
              <label className="label-upper">To</label>
              <div className="relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-sage">🏁</span>
                <input
                  className="k-input pl-10"
                  value={to}
                  onChange={e => setTo(e.target.value)}
                  placeholder="Destination…"
                />
              </div>
            </div>

            {/* Date */}
            <div className="flex flex-col gap-2">
              <label className="label-upper">Journey Date</label>
              <input
                type="date"
                className="k-input"
                value={date}
                min={new Date().toISOString().split('T')[0]}
                onChange={e => setDate(e.target.value)}
              />
            </div>
          </div>

          {/* Quick routes + CTA */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-5">
            <div className="flex flex-wrap gap-2">
              {[
                ['Thiruvananthapuram', 'Bangalore'],
                ['Kochi', 'Chennai'],
                ['Kozhikode', 'Mysore'],
              ].map(([f, t]) => (
                <button
                  key={f + t}
                  className="route-chip"
                  onClick={() => quickFill(f, t)}
                >
                  <span className="w-[6px] h-[6px] rounded-full bg-gold flex-none" />
                  {f.replace('Thiruvananthapuram', 'TVM')} → {t}
                </button>
              ))}
            </div>

            <button
              className="btn-forest text-[14px] px-7 py-[13px] rounded-xl w-full md:w-auto flex-none"
              onClick={handleSearch}
            >
              <span className="flex items-center gap-2">
                <Search size={16} />
                Search Buses
              </span>
            </button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div variants={rise} className="flex flex-wrap justify-center gap-10 mt-10">
          {[['2,400+','Daily Buses'],['800+','Routes'],['1.2M+','Monthly Riders'],['4.8 ★','Avg Rating']].map(([n, l]) => (
            <div key={l} className="text-center">
              <div className="font-serif text-[24px] text-forest leading-none">{n}</div>
              <div className="font-sans text-[12px] text-muted mt-1 tracking-[0.04em]">{l}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

// ── TICKER ────────────────────────────────────────────────────────
function Ticker() {
  const doubled = [...TICKER_ITEMS, ...TICKER_ITEMS]
  return (
    <div className="bg-forest text-amber-400 py-[10px] overflow-hidden whitespace-nowrap">
      <div className="inline-flex gap-0 animate-marquee">
        {doubled.map((item, i) => (
          <span key={i} className="font-sans text-[12px] font-medium tracking-[0.1em] uppercase px-10 inline-flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-amber-400 flex-none opacity-70" />
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

// ── BUS TRACKING SECTION ──────────────────────────────────────────
function TrackingSection() {
  const [progress, setProgress] = useState(2)
  const stops = TRACKING_ROUTE.stops

  useEffect(() => {
    const t = setInterval(() => setProgress(p => (p + 1) % stops.length), 2400)
    return () => clearInterval(t)
  }, [])

  return (
    <section className="py-24 px-5 bg-cream">
      <div className="max-w-5xl mx-auto">
        <Ornament label="Live Bus Tracking" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="heading-lg mb-2">
            Know exactly where your bus is,{' '}
            <em className="italic text-gold">in real time.</em>
          </h2>
          <p className="body-sm text-muted mb-12">Track bus {TRACKING_ROUTE.busNo} · {TRACKING_ROUTE.from} → {TRACKING_ROUTE.to}</p>
        </motion.div>

        <motion.div
          className="bg-white rounded-2xl p-8 md:p-10 border border-border-light shadow-card"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {/* Bus info header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-10">
            <div className="flex items-center gap-5">
              <BusSVG width={100} />
              <div>
                <div className="font-serif text-[19px] text-forest">{TRACKING_ROUTE.name}</div>
                <div className="body-sm text-muted mt-1">{TRACKING_ROUTE.busNo} · Departed {TRACKING_ROUTE.depTime}</div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="w-2 h-2 rounded-full bg-leaf animate-pulse-dot" />
                  <span className="font-sans text-[12px] text-leaf font-medium">On time · Live tracking active</span>
                </div>
              </div>
            </div>
            <div className="text-left md:text-right">
              <div className="label-upper mb-1">Currently at</div>
              <div className="font-serif text-[26px] text-forest">{stops[progress].name}</div>
              <div className="font-sans text-[12px] text-gold mt-1">
                Next: {stops[Math.min(progress + 1, stops.length - 1)].name}
              </div>
            </div>
          </div>

          {/* Progress bar + stops */}
          <div className="relative pt-4">
            {/* Track line */}
            <div className="absolute top-[18px] left-[3%] right-[3%] h-[3px] bg-border-light rounded-full">
              <div
                className="h-full rounded-full bg-gradient-to-r from-leaf to-gold transition-all duration-[2s] ease-in-out"
                style={{ width: `${(progress / (stops.length - 1)) * 100}%` }}
              />
            </div>

            {/* Stops */}
            <div className="flex justify-between relative z-10">
              {stops.map((stop, i) => (
                <div key={stop.name} className="flex flex-col items-center gap-2 flex-1">
                  <div className={`stop-node ${i < progress ? 'passed' : i === progress ? 'active' : ''}`} />
                  <div className={`font-sans text-[10px] font-semibold tracking-[0.04em] text-center transition-colors duration-500
                    ${i === progress ? 'text-gold' : i < progress ? 'text-leaf' : 'text-muted'}`}>
                    {stop.abbr}
                  </div>
                  {i === progress && (
                    <div className="font-sans text-[9px] text-gold animate-pulse-dot">● NOW</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ── TOP ROUTES ────────────────────────────────────────────────────
function TopRoutes() {
  const navigate = useNavigate()
  const { setSearchQuery } = useStore()

  const go = (route) => {
    setSearchQuery({ from: route.from, to: route.to, date: new Date(Date.now() + 86400000).toISOString().split('T')[0] })
    navigate('/search')
  }

  return (
    <section className="py-24 px-5 bg-ivory">
      <div className="max-w-5xl mx-auto">
        <Ornament label="Popular Routes" />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="heading-lg mb-2">Where Kerala travels.</h2>
          <p className="body-sm text-muted">Connecting cities, towns and communities across the state.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {POPULAR_ROUTES.map((route, i) => (
            <motion.div
              key={i}
              className="bus-card p-6 cursor-pointer"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              onClick={() => go(route)}
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-cream border border-border flex items-center justify-center text-[18px] flex-none">
                  {route.icon}
                </div>
                <div className="flex-1">
                  {route.highlight && (
                    <div className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase text-gold mb-1">
                      {route.highlight}
                    </div>
                  )}
                  <div className="font-serif text-[16px] text-forest leading-tight">
                    {route.from} <span className="text-gold">→</span> {route.to}
                  </div>
                </div>
              </div>
              <div className="flex items-end justify-between">
                <div>
                  <div className="font-sans text-[12px] text-muted">{route.trips}</div>
                  <div className="font-sans text-[12px] text-muted mt-0.5">{route.duration}</div>
                </div>
                <div className="text-right">
                  <div className="font-serif text-[20px] text-gold leading-none">From {route.price}</div>
                  <div className="font-sans text-[11px] text-sage mt-1">View schedules →</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── TESTIMONIALS ──────────────────────────────────────────────────
const TESTIMONIALS = [
  { name:'Anjali Menon', loc:'Kochi', stars:5, text:'Booking was seamless and the bus was spotless. The new KSRTC is genuinely world-class.', init:'AM' },
  { name:'Rahul Nair', loc:'Thrissur', stars:5, text:'Online ticket with QR worked flawlessly. No queues, no stress — exactly what Kerala needed.', init:'RN' },
  { name:'Priya Krishnan', loc:'Trivandrum', stars:4, text:'The live tracking kept my family calm all night. Arrived 10 minutes early. Perfect.', init:'PK' },
]

function Testimonials() {
  return (
    <section className="py-24 px-5 bg-forest relative overflow-hidden">
      <div className="absolute -right-24 -top-24 opacity-[0.07] pointer-events-none">
        <KolamDecor size={400} opacity={1} />
      </div>
      <div className="max-w-5xl mx-auto relative z-10">
        <Ornament label="Traveller Stories" dark />
        <motion.h2
          className="font-serif text-white mb-12"
          style={{ fontSize: 'clamp(28px, 4vw, 40px)' }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Loved by <em className="italic text-gold">Kerala.</em>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TESTIMONIALS.map((t, i) => (
            <motion.div
              key={i}
              className="bg-white/6 border border-amber-400/20 rounded-xl p-7"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
            >
              <div className="flex gap-1 mb-4">
                {Array(t.stars).fill(0).map((_, j) => (
                  <span key={j} className="text-gold text-[15px]">★</span>
                ))}
              </div>
              <p className="font-cormorant italic font-light text-white/80 text-[17px] leading-[1.7] mb-5">
                "{t.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gold to-saffron flex items-center justify-center font-serif text-[14px] text-white">
                  {t.init}
                </div>
                <div>
                  <div className="font-sans font-semibold text-[14px] text-white">{t.name}</div>
                  <div className="font-sans text-[12px] text-white/45">{t.loc}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ── APP DOWNLOAD BANNER ───────────────────────────────────────────
function AppBanner() {
  return (
    <section className="py-20 px-5 bg-cream">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="bg-forest rounded-3xl px-8 md:px-14 py-12 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="absolute -right-12 -bottom-12 opacity-10 pointer-events-none">
            <KolamDecor size={280} opacity={1} animate={false} />
          </div>
          <div className="relative z-10">
            <div className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-amber-400 mb-3">
              Mobile App
            </div>
            <h3 className="font-serif text-[32px] text-white mb-3 leading-tight">
              Book on the go.<br />
              <em className="italic text-gold">Always with you.</em>
            </h3>
            <p className="font-sans text-[14px] text-white/55 max-w-md">
              Download the KSRTC Swift app. Track your bus, manage bookings and get live updates — all from your phone.
            </p>
          </div>
          <div className="flex flex-col gap-3 flex-none relative z-10">
            <button className="flex items-center gap-3 bg-white text-forest px-6 py-3.5 rounded-xl cursor-pointer hover:bg-ivory transition-colors border-none">
              <span className="text-[22px]">📱</span>
              <div className="text-left">
                <div className="font-sans text-[10px] font-medium tracking-[0.06em] text-muted">Download on the</div>
                <div className="font-sans font-bold text-[14px]">App Store</div>
              </div>
            </button>
            <button className="flex items-center gap-3 bg-white text-forest px-6 py-3.5 rounded-xl cursor-pointer hover:bg-ivory transition-colors border-none">
              <span className="text-[22px]">🤖</span>
              <div className="text-left">
                <div className="font-sans text-[10px] font-medium tracking-[0.06em] text-muted">Get it on</div>
                <div className="font-sans font-bold text-[14px]">Google Play</div>
              </div>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// ── PAGE ──────────────────────────────────────────────────────────
export default function Landing() {
  return (
    <>
      <Hero />
      <Ticker />
      <TrackingSection />
      <TopRoutes />
      <Testimonials />
      <AppBanner />
    </>
  )
}
