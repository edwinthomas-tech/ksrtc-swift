// src/pages/Admin.jsx
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, Legend
} from 'recharts'
import { ElephantLogo } from '../components/ui/KeralaSymbols'
import { ADMIN_STATS, REVENUE_CHART, ROUTE_PERFORMANCE, MOCK_BOOKINGS } from '../data/users'
import { useStore } from '../store/useStore'

const COLORS = ['#1E3D2F', '#C8922A', '#4A7C5E', '#E07B1A', '#8B3A1A']

const NAV_ITEMS = [
  { id: 'overview',  label: 'Overview',   icon: '📊' },
  { id: 'bookings',  label: 'Bookings',   icon: '🎫' },
  { id: 'routes',    label: 'Routes',     icon: '🗺️' },
  { id: 'buses',     label: 'Fleet',      icon: '🚌' },
]

function StatCard({ icon, label, value, sub, color = 'text-forest' }) {
  return (
    <motion.div
      className="bg-white border border-border-light rounded-xl p-5"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
    >
      <div className="text-[26px] mb-3">{icon}</div>
      <div className={`font-serif text-[28px] ${color} leading-none`}>{value}</div>
      <div className="font-sans text-[13px] text-charcoal font-medium mt-1">{label}</div>
      {sub && <div className="font-sans text-[12px] text-muted mt-1">{sub}</div>}
    </motion.div>
  )
}

export default function Admin() {
  const navigate  = useNavigate()
  const { user, isAuthenticated, bookings } = useStore()
  const [section, setSection] = useState('overview')

  if (!isAuthenticated || user?.role !== 'admin') {
    return (
      <div className="min-h-screen bg-ivory flex items-center justify-center">
        <div className="text-center">
          <div className="text-[48px] mb-4">🔒</div>
          <h2 className="font-serif text-[24px] text-forest mb-2">Admin Access Required</h2>
          <p className="font-sans text-[14px] text-muted mb-6">Please sign in with admin credentials.</p>
          <button className="btn-forest px-8 py-3 rounded-xl" onClick={() => navigate('/login')}>
            <span>Go to Login</span>
          </button>
        </div>
      </div>
    )
  }

  const allBookings = [...bookings, ...MOCK_BOOKINGS].slice(0, 8)

  return (
    <div className="min-h-screen bg-ivory flex">
      {/* Sidebar */}
      <aside className="w-64 bg-forest fixed left-0 top-0 bottom-0 z-30 flex flex-col hidden md:flex">
        <div className="flex items-center gap-3 p-6 border-b border-white/10">
          <ElephantLogo size={36} />
          <div>
            <div className="font-serif text-[16px] text-white leading-none">KSRTC Swift</div>
            <div className="font-sans text-[10px] text-white/40 tracking-[0.14em] uppercase mt-0.5">Admin Panel</div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => setSection(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg font-sans text-[13px] font-medium cursor-pointer transition-all duration-200 border-none text-left
                ${section === item.id
                  ? 'bg-white/12 text-white'
                  : 'text-white/55 hover:text-white hover:bg-white/6'}`}
            >
              <span className="text-[16px]">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3 px-4 py-3">
            <div className="w-8 h-8 rounded-full bg-gold/20 flex items-center justify-center font-serif text-[13px] text-gold">
              {user.avatar}
            </div>
            <div>
              <div className="font-sans text-[13px] text-white font-medium">{user.name}</div>
              <div className="font-sans text-[11px] text-white/40">Administrator</div>
            </div>
          </div>
          <button
            className="w-full mt-2 font-sans text-[12px] text-white/40 hover:text-white/70 py-2 cursor-pointer bg-transparent border-none text-left px-4 transition-colors"
            onClick={() => navigate('/')}
          >
            ← Back to site
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 md:ml-64 min-h-screen">
        <div className="bg-white border-b border-border-light px-8 py-5 pt-8 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-[26px] text-forest">
              {NAV_ITEMS.find(n => n.id === section)?.label}
            </h1>
            <p className="font-sans text-[13px] text-muted mt-1">
              {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </p>
          </div>
          <div className="hidden md:flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-leaf animate-pulse-dot" />
            <span className="font-sans text-[12px] text-leaf font-medium">Live data</span>
          </div>
        </div>

        <div className="p-6 md:p-8">
          {/* OVERVIEW */}
          {section === 'overview' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              {/* KPI grid */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                <StatCard icon="🎫" label="Total Bookings"  value={ADMIN_STATS.totalBookings.toLocaleString()} sub="+312 today" color="text-forest" />
                <StatCard icon="💰" label="Monthly Revenue" value={`₹${(ADMIN_STATS.monthRevenue/100000).toFixed(1)}L`} sub="Mar 2025" color="text-gold" />
                <StatCard icon="🚌" label="Active Buses"    value={ADMIN_STATS.activeBuses.toLocaleString()} sub="On road now" color="text-leaf" />
                <StatCard icon="🗺️" label="Active Routes"   value={ADMIN_STATS.activeRoutes} sub="Across Kerala" color="text-forest" />
              </div>

              {/* Charts row */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Revenue chart */}
                <div className="lg:col-span-2 bg-white border border-border-light rounded-xl p-6">
                  <h3 className="font-serif text-[18px] text-forest mb-1">Revenue (7 months)</h3>
                  <p className="font-sans text-[12px] text-muted mb-5">Monthly ticket revenue in ₹</p>
                  <ResponsiveContainer width="100%" height={220}>
                    <LineChart data={REVENUE_CHART}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E0D5C0" />
                      <XAxis dataKey="month" tick={{ fontFamily: 'Jost', fontSize: 12, fill: '#7A6E60' }} />
                      <YAxis tick={{ fontFamily: 'Jost', fontSize: 11, fill: '#7A6E60' }} tickFormatter={v => `₹${v/100000}L`} />
                      <Tooltip
                        contentStyle={{ fontFamily: 'Jost', fontSize: 12, border: '1px solid #E0D5C0', borderRadius: 8 }}
                        formatter={v => [`₹${v.toLocaleString()}`, 'Revenue']}
                      />
                      <Line type="monotone" dataKey="revenue" stroke="#C8922A" strokeWidth={2.5} dot={{ fill: '#C8922A', r: 4 }} activeDot={{ r: 6 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Route pie */}
                <div className="bg-white border border-border-light rounded-xl p-6">
                  <h3 className="font-serif text-[18px] text-forest mb-1">Top Routes</h3>
                  <p className="font-sans text-[12px] text-muted mb-4">By bookings share</p>
                  <ResponsiveContainer width="100%" height={220}>
                    <PieChart>
                      <Pie data={ROUTE_PERFORMANCE} dataKey="bookings" nameKey="route" cx="50%" cy="50%" outerRadius={80} label={({ route }) => route}>
                        {ROUTE_PERFORMANCE.map((_, i) => (
                          <Cell key={i} fill={COLORS[i % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip contentStyle={{ fontFamily: 'Jost', fontSize: 12 }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Bookings bar chart */}
              <div className="bg-white border border-border-light rounded-xl p-6">
                <h3 className="font-serif text-[18px] text-forest mb-1">Daily Bookings</h3>
                <p className="font-sans text-[12px] text-muted mb-5">Bookings per month</p>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={REVENUE_CHART}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#E0D5C0" />
                    <XAxis dataKey="month" tick={{ fontFamily: 'Jost', fontSize: 12, fill: '#7A6E60' }} />
                    <YAxis tick={{ fontFamily: 'Jost', fontSize: 11, fill: '#7A6E60' }} />
                    <Tooltip contentStyle={{ fontFamily: 'Jost', fontSize: 12, border: '1px solid #E0D5C0', borderRadius: 8 }} />
                    <Bar dataKey="bookings" fill="#1E3D2F" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>
          )}

          {/* BOOKINGS TABLE */}
          {section === 'bookings' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="bg-white border border-border-light rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-border-light flex items-center justify-between">
                  <h3 className="font-serif text-[18px] text-forest">All Bookings</h3>
                  <span className="font-sans text-[12px] text-muted">{allBookings.length} records</span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-cream">
                      <tr>
                        {['Booking ID', 'Passenger', 'Route', 'Date', 'Seats', 'Amount', 'Status'].map(h => (
                          <th key={h} className="text-left px-5 py-3 font-sans text-[11px] font-semibold tracking-[0.1em] uppercase text-muted">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {allBookings.map((b, i) => (
                        <tr key={b.id} className={`border-t border-border-light ${i % 2 === 0 ? 'bg-white' : 'bg-ivory/50'} hover:bg-cream/50 transition-colors`}>
                          <td className="px-5 py-4 font-sans text-[12px] font-semibold text-forest">{b.id}</td>
                          <td className="px-5 py-4 font-sans text-[13px] text-charcoal">{b.passengerName}</td>
                          <td className="px-5 py-4 font-sans text-[12px] text-charcoal">{b.bus.from?.slice(0,3)} → {b.bus.to?.slice(0,3)}</td>
                          <td className="px-5 py-4 font-sans text-[12px] text-muted">{b.journeyDate}</td>
                          <td className="px-5 py-4 font-sans text-[12px] text-charcoal">{b.seats.join(', ')}</td>
                          <td className="px-5 py-4 font-serif text-[15px] text-gold">₹{b.total}</td>
                          <td className="px-5 py-4">
                            <span className={`font-sans text-[10px] font-semibold tracking-[0.08em] uppercase px-2.5 py-1 rounded-full
                              ${b.status === 'upcoming'  ? 'bg-leaf/10 text-leaf' :
                                b.status === 'completed' ? 'bg-muted/10 text-muted' :
                                'bg-red-50 text-red-500'}`}>
                              {b.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* ROUTES */}
          {section === 'routes' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {ROUTE_PERFORMANCE.map((r, i) => (
                  <div key={i} className="bg-white border border-border-light rounded-xl p-6">
                    <div className="font-serif text-[18px] text-forest mb-3">{r.route}</div>
                    <div className="space-y-2">
                      <div className="flex justify-between">
                        <span className="font-sans text-[12px] text-muted">Bookings</span>
                        <span className="font-sans text-[13px] font-semibold text-charcoal">{r.bookings.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="font-sans text-[12px] text-muted">Revenue</span>
                        <span className="font-serif text-[15px] text-gold">₹{(r.revenue/100000).toFixed(1)}L</span>
                      </div>
                    </div>
                    <div className="mt-4 h-1.5 bg-border-light rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-forest to-gold rounded-full"
                        style={{ width: `${(r.bookings / 4200) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* FLEET */}
          {section === 'buses' && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <div className="bg-white border border-border-light rounded-xl p-6">
                <div className="text-center py-16">
                  <div className="text-[48px] mb-4">🚌</div>
                  <h3 className="font-serif text-[22px] text-forest mb-2">Fleet Management</h3>
                  <p className="font-sans text-[14px] text-muted">Coming soon — full fleet analytics and management.</p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </main>
    </div>
  )
}
