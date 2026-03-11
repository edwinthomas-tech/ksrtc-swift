// src/components/layout/Nav.jsx
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import ElephantLogo from '../ui/ElephantLogo'

const NAV_LINKS = [
  { label: 'Routes',   to: '/routes' },
  { label: 'Tracking', to: '/tracking' },
  { label: 'Passes',   to: '/passes' },
  { label: 'Support',  to: '/support' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 16)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const navBg = scrolled || !isHome
    ? 'bg-ivory/95 backdrop-blur-sm border-b border-border-light shadow-[0_2px_16px_rgba(30,61,47,0.06)]'
    : 'bg-transparent'

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${navBg}`}
    >
      <div className="max-w-[1100px] mx-auto px-8 h-[68px] flex items-center justify-between">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 no-underline group">
          <ElephantLogo size={44} />
          <div>
            <div className="font-serif text-[20px] text-forest leading-none tracking-[0.01em]">
              KSRTC Swift
            </div>
            <div className="font-sans text-[9px] text-muted tracking-[0.2em] uppercase font-semibold mt-0.5">
              Kerala State Road Transport
            </div>
          </div>
        </Link>

        {/* Links — desktop */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(({ label, to }) => (
            <Link key={label} to={to} className="nav-link">
              {label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <Link to="/login">
            <button className="btn-outline !py-[9px] !px-5 !text-[12px] !rounded-md">
              Sign In
            </button>
          </Link>
          <Link to="/dashboard">
            <button className="btn-forest !py-[10px] !px-5 !rounded-md">
              <span className="!text-[12px]">Dashboard</span>
            </button>
          </Link>
        </div>
      </div>
    </header>
  )
}
