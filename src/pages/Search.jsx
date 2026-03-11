// src/pages/Search.jsx
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { SlidersHorizontal, ArrowUpDown } from 'lucide-react'
import { BusSVG } from '../components/ui/KeralaSymbols'
import { Badge, Skeleton } from '../components/ui/primitives'
import { BUSES } from '../data/mockBuses'
import { useStore } from '../store/useStore'

const FILTERS = [
  { id: 'all',     label: 'All Services' },
  { id: 'ac',      label: 'AC' },
  { id: 'non-ac',  label: 'Non-AC' },
  { id: 'sleeper', label: 'Sleeper' },
]

const SORTS = [
  { value: 'dep',   label: 'Departure' },
  { value: 'price', label: 'Lowest price' },
  { value: 'seats', label: 'Most seats' },
  { value: 'rating',label: 'Top rated' },
]

function getBusClass(type) {
  if (type.includes('AC Sleeper'))    return { variant: 'sleeper', label: 'AC Sleeper' }
  if (type.includes('AC Seater'))     return { variant: 'ac',      label: 'AC Seater' }
  if (type.includes('Non-AC Sleeper'))return { variant: 'express', label: 'Non-AC Sleeper' }
  return { variant: 'express', label: type }
}

function BusCardSkeleton() {
  return (
    <div className="bg-white border border-border-light rounded-xl p-7 mb-4">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          <Skeleton className="h-5 w-2/5 mb-4" />
          <div className="flex items-center gap-8 mb-4">
            <div><Skeleton className="h-8 w-16 mb-2" /><Skeleton className="h-3 w-20" /></div>
            <Skeleton className="h-3 w-24" />
            <div><Skeleton className="h-8 w-16 mb-2" /><Skeleton className="h-3 w-20" /></div>
          </div>
          <div className="flex gap-2">
            <Skeleton className="h-6 w-16" /><Skeleton className="h-6 w-20" /><Skeleton className="h-6 w-14" />
          </div>
        </div>
        <div className="text-right ml-6">
          <Skeleton className="h-10 w-24 mb-3" />
          <Skeleton className="h-4 w-20 mb-4" />
          <Skeleton className="h-10 w-28" />
        </div>
      </div>
    </div>
  )
}

export default function Search() {
  const navigate = useNavigate()
  const { searchQuery, selectBus } = useStore()
  const [buses, setBuses]       = useState([])
  const [loading, setLoading]   = useState(true)
  const [filter, setFilter]     = useState('all')
  const [sort, setSort]         = useState('dep')

  const query = searchQuery || { from: 'Thiruvananthapuram', to: 'Bangalore', date: '2025-03-15' }

  useEffect(() => {
    setLoading(true)
    setBuses([])
    const t = setTimeout(() => {
      // Filter by route (for demo, show all or by from/to)
      const matching = BUSES.filter(b =>
        b.from.toLowerCase().includes(query.from?.toLowerCase()?.slice(0, 4) || '') ||
        query.from === 'Thiruvananthapuram'
      )
      setBuses(matching.length ? matching : BUSES)
      setLoading(false)
    }, 900)
    return () => clearTimeout(t)
  }, [query.from, query.to])

  const filtered = buses.filter(b => {
    if (filter === 'all')     return true
    if (filter === 'ac')      return b.type.includes('AC') && !b.type.includes('Non')
    if (filter === 'non-ac')  return b.type.includes('Non-AC')
    if (filter === 'sleeper') return b.type.includes('Sleeper')
    return true
  })

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'price')  return a.price - b.price
    if (sort === 'seats')  return b.seats - a.seats
    if (sort === 'rating') return b.rating - a.rating
    return a.dep.localeCompare(b.dep)
  })

  const handleSelect = (bus) => {
    selectBus(bus)
    navigate('/seats')
  }

  return (
    <div className="min-h-screen bg-ivory">
      {/* Header band */}
      <div className="bg-forest pt-24 pb-8 px-5 md:px-10">
        <div className="max-w-4xl mx-auto">
          <button
            onClick={() => navigate('/')}
            className="font-sans text-[13px] text-amber-400 mb-3 cursor-pointer bg-transparent border-none flex items-center gap-2 hover:text-white transition-colors"
          >
            ← Back to Search
          </button>
          <h1 className="font-serif text-[32px] text-white leading-tight">
            {query.from}{' '}
            <span className="text-gold italic">→</span>{' '}
            {query.to}
          </h1>
          <p className="font-sans text-[13px] text-white/55 mt-2">
            {query.date} · {sorted.length} services available
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-5 py-8">
        {/* Filter + Sort bar */}
        <div className="flex flex-wrap items-center gap-3 mb-8">
          <div className="flex items-center gap-1.5">
            <SlidersHorizontal size={14} className="text-muted" />
            <span className="font-sans text-[12px] text-muted">Filter:</span>
          </div>
          {FILTERS.map(f => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-4 py-[7px] rounded-md font-sans text-[12px] font-semibold tracking-[0.06em] uppercase cursor-pointer transition-all duration-200
                ${filter === f.id
                  ? 'bg-forest text-ivory border border-forest'
                  : 'bg-white text-charcoal border border-border-light hover:border-border'}`}
            >
              {f.label}
            </button>
          ))}

          <div className="ml-auto flex items-center gap-2">
            <ArrowUpDown size={14} className="text-muted" />
            <select
              value={sort}
              onChange={e => setSort(e.target.value)}
              className="k-input !w-auto !py-[7px] !px-3 text-[12px] bg-white font-sans cursor-pointer"
            >
              {SORTS.map(s => (
                <option key={s.value} value={s.value}>{s.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Skeleton loading */}
        {loading && Array(3).fill(0).map((_, i) => <BusCardSkeleton key={i} />)}

        {/* No results */}
        {!loading && sorted.length === 0 && (
          <div className="text-center py-20">
            <div className="text-[48px] mb-4">🚌</div>
            <h3 className="font-serif text-[22px] text-forest mb-2">No buses found</h3>
            <p className="body-sm text-muted">Try adjusting your filters or search for a different route.</p>
          </div>
        )}

        {/* Bus cards */}
        <AnimatePresence>
          {!loading && sorted.map((bus, i) => {
            const { variant, label } = getBusClass(bus.type)
            const isLow = bus.seats < 15
            return (
              <motion.div
                key={bus.id}
                className="bus-card mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: i * 0.09 }}
              >
                <div className="p-6 md:p-7">
                  <div className="flex flex-col md:flex-row justify-between items-start gap-5">
                    {/* Left */}
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2.5 mb-3">
                        <span className="font-serif text-[18px] text-forest">{bus.name}</span>
                        <Badge variant={variant}>{label}</Badge>
                        {bus.busClass === 'premium' && (
                          <span className="font-sans text-[10px] font-semibold tracking-[0.1em] uppercase px-2 py-[2px] rounded bg-amber-50 border border-amber-200 text-amber-700">
                            Premium
                          </span>
                        )}
                      </div>

                      {/* Time route */}
                      <div className="flex items-center gap-5 mb-4">
                        <div>
                          <div className="font-serif text-[28px] text-ink leading-none">{bus.dep}</div>
                          <div className="font-sans text-[12px] text-muted mt-1">{bus.from}</div>
                        </div>
                        <div className="flex-1 max-w-[100px] text-center">
                          <div className="font-sans text-[11px] text-muted mb-1.5">{bus.dur}</div>
                          <div className="h-px bg-border-light relative">
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-gold" />
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-border" />
                          </div>
                        </div>
                        <div>
                          <div className="font-serif text-[28px] text-ink leading-none">{bus.arr}</div>
                          <div className="font-sans text-[12px] text-muted mt-1">{bus.to}</div>
                        </div>
                      </div>

                      {/* Amenities + rating */}
                      <div className="flex flex-wrap items-center gap-2">
                        {bus.amenities.map(a => (
                          <span key={a} className="font-sans text-[11px] text-charcoal bg-cream border border-border-light px-2.5 py-[3px] rounded">
                            {a}
                          </span>
                        ))}
                        <span className="font-sans text-[12px] text-gold font-semibold ml-1">★ {bus.rating}</span>
                        <span className="font-sans text-[11px] text-muted">({bus.reviews} reviews)</span>
                        <span className="font-sans text-[11px] text-muted ml-1">{bus.depot}</span>
                      </div>

                      {bus.operatorNote && (
                        <div className="mt-3 font-sans text-[12px] text-sage italic">{bus.operatorNote}</div>
                      )}
                    </div>

                    {/* Right */}
                    <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-start w-full md:w-auto gap-4 md:gap-0">
                      <div className="md:text-right">
                        <div className="font-sans text-[11px] text-muted mb-1">Starts from</div>
                        <div className="font-serif text-[32px] text-forest leading-none">₹{bus.price}</div>
                        <div className={`font-sans text-[12px] mt-1.5 font-medium ${isLow ? 'text-red-500' : 'text-leaf'}`}>
                          {isLow ? `⚠ Only ${bus.seats} left!` : `✓ ${bus.seats} seats available`}
                        </div>
                      </div>
                      <motion.button
                        className="btn-forest text-[13px] px-6 py-[11px] rounded-xl mt-0 md:mt-4 flex-none"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSelect(bus)}
                      >
                        <span>Select Seats →</span>
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}
