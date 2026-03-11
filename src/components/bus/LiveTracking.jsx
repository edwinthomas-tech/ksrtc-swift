// src/components/bus/LiveTracking.jsx
import { useState, useEffect } from 'react'
import { TRACKING_ROUTE } from '../../data/routes'
import BusSVG from '../ui/BusSVG'

export default function LiveTracking() {
  const { stops, busNo, name, from, to, depTime } = TRACKING_ROUTE
  const [progress, setProgress] = useState(2) // start mid-journey

  useEffect(() => {
    const t = setInterval(() => {
      setProgress((p) => (p + 1) % stops.length)
    }, 2400)
    return () => clearInterval(t)
  }, [])

  const pct = (progress / (stops.length - 1)) * 100

  return (
    <section className="py-24 px-5 bg-cream">
      <div className="max-w-[960px] mx-auto">

        {/* Header */}
        <div className="ornament">
          <div className="ornament-line" />
          <span className="ornament-label">Live Bus Tracking</span>
          <div className="ornament-line" />
        </div>
        <h2 className="font-serif text-forest text-[clamp(1.8rem,4vw,2.8rem)] mb-2">
          Know exactly where your bus is,{' '}
          <em className="italic text-gold">in real time.</em>
        </h2>
        <p className="body-sm text-muted mb-12">
          Demonstrating live GPS tracking for {name}
        </p>

        {/* Track card */}
        <div className="bg-white border border-border-light rounded-2xl p-8
                        shadow-card">

          {/* Bus header */}
          <div className="flex flex-col md:flex-row items-start md:items-center
                          justify-between gap-5 mb-10">
            <div className="flex items-center gap-5">
              <BusSVG width={100} />
              <div>
                <h3 className="font-serif text-[18px] text-forest mb-1">{name}</h3>
                <div className="font-sans text-[13px] text-muted">
                  {busNo} · Departed {depTime}
                </div>
                {/* Live badge */}
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className="w-2 h-2 rounded-full bg-leaf"
                    style={{ animation: 'pulseDot 2s ease-in-out infinite' }}
                  />
                  <span className="font-sans text-[12px] text-leaf font-semibold">
                    On time · Live tracking active
                  </span>
                </div>
              </div>
            </div>

            {/* Current stop callout */}
            <div className="bg-cream border border-border-light rounded-xl px-5 py-4 text-right">
              <div className="label-upper mb-1">Currently At</div>
              <div className="font-serif text-[24px] text-forest leading-none">
                {stops[progress].name}
              </div>
              <div className="font-sans text-[12px] text-gold mt-1">
                Next: {stops[Math.min(progress + 1, stops.length - 1)].name}
              </div>
              <div className="font-sans text-[11px] text-muted mt-1">
                ETA: {stops[progress].eta}
              </div>
            </div>
          </div>

          {/* Progress track */}
          <div className="relative">
            {/* Background line */}
            <div className="absolute top-[5px] left-[4%] right-[4%] h-[3px]
                            bg-border-light rounded-full z-0">
              {/* Fill */}
              <div
                className="absolute left-0 top-0 h-full rounded-full"
                style={{
                  width: `${pct}%`,
                  background: `linear-gradient(90deg, #2E5C40, #C8922A)`,
                  transition: 'width 2.2s cubic-bezier(0.4, 0, 0.2, 1)',
                }}
              />
            </div>

            {/* Stops */}
            <div className="relative z-10 flex justify-between">
              {stops.map((stop, i) => {
                const isPassed = i < progress
                const isActive = i === progress
                return (
                  <div key={stop.name} className="flex flex-col items-center gap-2 flex-1">
                    {/* Node */}
                    <div
                      className={`stop-node ${isPassed ? 'passed' : ''} ${isActive ? 'active' : ''}`}
                    />
                    {/* Label */}
                    <div
                      className="font-sans text-[10px] text-center leading-tight"
                      style={{
                        color: isActive ? '#C8922A' : isPassed ? '#2E5C40' : '#7A6E60',
                        fontWeight: isActive ? 700 : 400,
                        transition: 'color 0.5s ease',
                      }}
                    >
                      {stop.abbr}
                    </div>
                    {/* NOW badge */}
                    {isActive && (
                      <div
                        className="font-sans text-[8px] font-bold text-gold tracking-widest uppercase"
                        style={{ animation: 'pulseDot 1.5s ease infinite' }}
                      >
                        NOW
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          {/* Distance bar */}
          <div className="mt-8 pt-6 border-t border-border-light
                          flex flex-wrap gap-6 justify-between items-center">
            {[
              ['Distance covered', `${Math.round((stops[progress].dist / stops[stops.length-1].dist) * stops[stops.length-1].dist)} km`],
              ['Remaining', `${stops[stops.length-1].dist - stops[progress].dist} km`],
              ['ETA Bangalore', stops[stops.length - 1].eta],
              ['Passengers', '38 aboard'],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="font-sans text-[11px] text-muted tracking-[0.06em] uppercase mb-1">{k}</div>
                <div className="font-serif text-[18px] text-forest">{v}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
