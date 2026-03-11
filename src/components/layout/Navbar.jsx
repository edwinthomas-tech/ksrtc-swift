// src/components/layout/Navbar.jsx
import { useState, useEffect } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { ElephantLogo } from '../ui/KeralaSymbols'
import { useStore } from '../../store/useStore'
import { clsx } from 'clsx'

const NAV_LINKS = [
  { label: 'Routes',   href: '/routes' },
  { label: 'Tracking', href: '/tracking' },
  { label: 'Passes',   href: '/passes' },
  { label: 'Support',  href: '/support' },
]

export default function Navbar() {
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const { isAuthenticated, user, logout } = useStore()
  const navigate  = useNavigate()
  const location  = useLocation()

  // Hero pages where nav starts transparent
  const isHeroPage = ['/', '/home'].includes(location.pathname)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const shouldShowBg = scrolled || !isHeroPage

  return (
    <>
      <nav className={clsx(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        'flex items-center justify-between px-6 md:px-10 h-[68px]',
        shouldShowBg
          ? 'bg-ivory/95 backdrop-blur-md border-b border-border-light shadow-[0_2px_20px_rgba(30,61,47,0.06)]'
          : 'bg-transparent'
      )}>
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 no-underline group">
          <div className="group-hover:[animation:elephantWalk_2s_ease-in-out_infinite]">
            <ElephantLogo size={42} />
          </div>
          <div>
            <div className="font-serif text-[20px] text-forest leading-none tracking-[0.01em]">
              KSRTC Swift
            </div>
            <div className="font-sans text-[9px] text-muted tracking-[0.2em] uppercase font-semibold mt-[1px]">
              Kerala State Road Transport
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => (
            <Link
              key={link.href}
              to={link.href}
              className="nav-link"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-3">
          {isAuthenticated ? (
            <>
              <Link to="/dashboard">
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-[13px] font-sans font-medium text-charcoal hover:bg-cream transition-colors duration-200 cursor-pointer border-none bg-transparent">
                  <div className="w-7 h-7 rounded-full bg-forest text-ivory flex items-center justify-center text-[11px] font-serif font-bold">
                    {user?.avatar}
                  </div>
                  {user?.name?.split(' ')[0]}
                </button>
              </Link>
              <button
                className="btn-outline text-[12px] px-4 py-[8px] rounded-lg"
                onClick={logout}
              >
                Sign Out
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="btn-outline text-[12px] px-5 py-[9px] rounded-lg">
                  Sign In
                </button>
              </Link>
              <Link to="/dashboard">
                <button className="btn-forest text-[12px] px-5 py-[9px] rounded-lg">
                  <span>Dashboard</span>
                </button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile menu toggle */}
        <button
          className="md:hidden p-2 rounded-lg border border-border-light bg-white/80 text-charcoal cursor-pointer"
          onClick={() => setMenuOpen(v => !v)}
        >
          {menuOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 md:hidden" onClick={() => setMenuOpen(false)}>
          <div className="absolute inset-0 bg-ink/20 backdrop-blur-sm" />
          <div
            className="absolute top-[68px] left-0 right-0 bg-ivory border-b border-border-light shadow-xl p-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1 mb-6">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="font-sans text-[14px] font-medium text-charcoal py-3 px-4 rounded-lg hover:bg-cream transition-colors no-underline"
                  onClick={() => setMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <Link to="/login" onClick={() => setMenuOpen(false)}>
                <button className="btn-outline w-full py-3 rounded-lg">Sign In</button>
              </Link>
              <Link to="/dashboard" onClick={() => setMenuOpen(false)}>
                <button className="btn-forest w-full py-3 rounded-lg"><span>Dashboard</span></button>
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
