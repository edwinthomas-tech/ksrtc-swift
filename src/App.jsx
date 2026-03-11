// src/App.jsx
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Landing       from './pages/Landing'
import Search        from './pages/Search'
import SeatSelection from './pages/SeatSelection'
import Checkout      from './pages/Checkout'
import Ticket        from './pages/Ticket'
import Dashboard     from './pages/Dashboard'
import Login         from './pages/Login'
import Admin         from './pages/Admin'

const NO_FOOTER = ['/login']
const NO_NAV    = ['/admin']

const PageTransition = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -10 }}
    transition={{ duration: 0.3, ease: 'easeInOut' }}
  >
    {children}
  </motion.div>
)

export default function App() {
  const location = useLocation()
  const showNav    = !NO_NAV.includes(location.pathname)
  const showFooter = !NO_FOOTER.includes(location.pathname) && !location.pathname.startsWith('/admin')

  return (
    <>
      {showNav && <Navbar />}
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/"          element={<PageTransition><Landing /></PageTransition>} />
          <Route path="/search"    element={<PageTransition><Search /></PageTransition>} />
          <Route path="/seats"     element={<PageTransition><SeatSelection /></PageTransition>} />
          <Route path="/checkout"  element={<PageTransition><Checkout /></PageTransition>} />
          <Route path="/ticket"    element={<PageTransition><Ticket /></PageTransition>} />
          <Route path="/dashboard" element={<PageTransition><Dashboard /></PageTransition>} />
          <Route path="/login"     element={<PageTransition><Login /></PageTransition>} />
          <Route path="/admin"     element={<Admin />} />
          <Route path="*" element={
            <div className="min-h-screen bg-ivory flex items-center justify-center">
              <div className="text-center">
                <div className="font-serif text-[80px] text-border leading-none">404</div>
                <h2 className="font-serif text-[24px] text-forest mt-4 mb-2">Page Not Found</h2>
                <a href="/" className="btn-forest px-8 py-3 rounded-xl inline-block mt-4"><span>Back Home</span></a>
              </div>
            </div>
          } />
        </Routes>
      </AnimatePresence>
      {showFooter && <Footer />}
    </>
  )
}
