// src/pages/Login.jsx
import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ElephantLogo, KolamDecor } from '../components/ui/KeralaSymbols'
import { useStore } from '../store/useStore'

export default function Login() {
  const navigate = useNavigate()
  const { login, signup } = useStore()
  const [mode, setMode]       = useState('login')  // 'login' | 'signup'
  const [form, setForm]       = useState({ name:'', email:'', password:'', phone:'' })
  const [error, setError]     = useState('')
  const [loading, setLoading] = useState(false)

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }))

  const handleSubmit = async () => {
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 700))

    let result
    if (mode === 'login') {
      result = login(form.email, form.password)
    } else {
      result = signup(form.name, form.email, form.password, form.phone)
    }

    setLoading(false)
    if (result.success) {
      navigate(result.user.role === 'admin' ? '/admin' : '/dashboard')
    } else {
      setError(result.error)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-ivory via-cream to-[#E8DFC8] flex items-center justify-center px-5 py-20 relative overflow-hidden">
      {/* Kolam deco */}
      <div className="absolute -top-20 -right-20 pointer-events-none hidden md:block">
        <KolamDecor size={380} opacity={0.1} />
      </div>
      <div className="absolute -bottom-24 -left-24 pointer-events-none hidden md:block">
        <KolamDecor size={300} opacity={0.07} />
      </div>

      <motion.div
        className="bg-white border border-border-light rounded-2xl shadow-search p-10 w-full max-w-[420px] relative z-10"
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, type: 'spring', stiffness: 160 }}
      >
        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <motion.div
            animate={{ rotate: [0, -2, 2, -2, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, repeatDelay: 4 }}
          >
            <ElephantLogo size={60} />
          </motion.div>
          <h1 className="font-serif text-[26px] text-forest mt-3">
            {mode === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="font-sans text-[13px] text-muted mt-1 text-center">
            {mode === 'login'
              ? 'Sign in to your KSRTC Swift account'
              : 'Join KSRTC Swift for easy booking'}
          </p>
        </div>

        {/* Demo hint */}
        {mode === 'login' && (
          <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 mb-5">
            <div className="font-sans text-[12px] font-semibold text-amber-700 mb-1">Demo Credentials</div>
            <div className="font-sans text-[12px] text-amber-600">
              User: anjali@example.com / demo123<br />
              Admin: admin@ksrtc.kerala.gov.in / admin123
            </div>
          </div>
        )}

        {/* Fields */}
        <div className="space-y-4">
          {mode === 'signup' && (
            <div>
              <label className="label-upper block mb-2">Full Name</label>
              <input className="k-input" value={form.name} onChange={e => set('name', e.target.value)} placeholder="Anjali Menon" />
            </div>
          )}
          <div>
            <label className="label-upper block mb-2">Email</label>
            <input type="email" className="k-input" value={form.email} onChange={e => set('email', e.target.value)} placeholder="you@example.com" />
          </div>
          {mode === 'signup' && (
            <div>
              <label className="label-upper block mb-2">Phone</label>
              <input type="tel" className="k-input" value={form.phone} onChange={e => set('phone', e.target.value)} placeholder="+91 98765 43210" />
            </div>
          )}
          <div>
            <label className="label-upper block mb-2">Password</label>
            <input type="password" className="k-input" value={form.password} onChange={e => set('password', e.target.value)} placeholder="••••••••" />
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 mt-4">
            <p className="font-sans text-[13px] text-red-600">{error}</p>
          </div>
        )}

        {/* Submit */}
        <motion.button
          className="btn-forest w-full py-[14px] rounded-xl text-[14px] mt-6"
          onClick={handleSubmit}
          disabled={loading}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
        >
          <span className="flex items-center justify-center gap-2">
            {loading
              ? <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Processing…</>
              : mode === 'login' ? 'Sign In' : 'Create Account'}
          </span>
        </motion.button>

        {/* Toggle mode */}
        <p className="font-sans text-[13px] text-muted text-center mt-5">
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button
            className="text-forest font-semibold cursor-pointer bg-transparent border-none hover:text-gold transition-colors"
            onClick={() => { setMode(m => m === 'login' ? 'signup' : 'login'); setError('') }}
          >
            {mode === 'login' ? 'Sign Up' : 'Sign In'}
          </button>
        </p>

        <Link to="/">
          <p className="font-sans text-[12px] text-muted text-center mt-3 cursor-pointer hover:text-charcoal transition-colors">
            ← Back to Home
          </p>
        </Link>
      </motion.div>
    </div>
  )
}
