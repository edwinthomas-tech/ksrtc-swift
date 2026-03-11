// src/components/ui/primitives.jsx
import { clsx } from 'clsx'

// ── BUTTON ────────────────────────────────────────────────────────
export function Button({
  children,
  variant = 'forest',
  size = 'md',
  className = '',
  disabled = false,
  onClick,
  type = 'button',
  ...props
}) {
  const base = 'inline-flex items-center justify-center gap-2 font-sans font-semibold tracking-[0.08em] uppercase cursor-pointer transition-all duration-200 border-none select-none'

  const variants = {
    forest: 'btn-forest',
    gold:   'btn-gold',
    outline:'btn-outline',
    ghost:  'btn-ghost',
  }

  const sizes = {
    sm: 'text-[12px] px-4 py-[8px] rounded-md',
    md: 'text-[13px] px-6 py-[11px] rounded-lg',
    lg: 'text-[14px] px-8 py-[14px] rounded-lg',
    xl: 'text-[15px] px-10 py-[16px] rounded-xl',
  }

  return (
    <button
      type={type}
      className={clsx(
        base,
        variants[variant],
        sizes[size],
        disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        className
      )}
      disabled={disabled}
      onClick={onClick}
      {...props}
    >
      {variant === 'forest' ? <span className="flex items-center gap-2">{children}</span> : children}
    </button>
  )
}

// ── INPUT ─────────────────────────────────────────────────────────
export function Input({
  label,
  icon,
  error,
  className = '',
  containerClass = '',
  ...props
}) {
  return (
    <div className={clsx('flex flex-col gap-2', containerClass)}>
      {label && (
        <label className="label-upper">{label}</label>
      )}
      <div className="relative">
        {icon && (
          <span className="absolute left-[14px] top-1/2 -translate-y-1/2 text-sage pointer-events-none">
            {icon}
          </span>
        )}
        <input
          className={clsx(
            'k-input',
            icon && 'pl-[42px]',
            error && 'border-red-400 focus:border-red-400 focus:ring-red-100',
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="text-[12px] text-red-500 font-sans">{error}</p>}
    </div>
  )
}

// ── SELECT ────────────────────────────────────────────────────────
export function Select({ label, options, className = '', containerClass = '', ...props }) {
  return (
    <div className={clsx('flex flex-col gap-2', containerClass)}>
      {label && <label className="label-upper">{label}</label>}
      <select
        className={clsx('k-input bg-white appearance-none cursor-pointer', className)}
        {...props}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  )
}

// ── BADGE ─────────────────────────────────────────────────────────
export function Badge({ children, variant = 'ac', className = '' }) {
  const variants = {
    ac:      'badge-ac',
    sleeper: 'badge-sleeper',
    express: 'badge-express',
    live:    'badge-live',
    confirm: 'badge-confirm',
  }
  return (
    <span className={clsx('badge', variants[variant], className)}>
      {children}
    </span>
  )
}

// ── CARD ──────────────────────────────────────────────────────────
export function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={clsx('card', hover && 'card-hover', className)}
      {...props}
    >
      {children}
    </div>
  )
}

// ── SKELETON ──────────────────────────────────────────────────────
export function Skeleton({ className = '' }) {
  return <div className={clsx('skeleton', className)} />
}

// ── DIVIDER WITH ORNAMENT ─────────────────────────────────────────
export function GoldDivider({ className = '' }) {
  return (
    <div className={clsx('flex items-center gap-3', className)}>
      <div className="flex-1 h-px bg-border-light" />
      <div className="w-1.5 h-1.5 rounded-full bg-gold rotate-45" />
      <div className="flex-1 h-px bg-border-light" />
    </div>
  )
}

// ── STAR RATING ───────────────────────────────────────────────────
export function Stars({ rating, className = '' }) {
  return (
    <span className={clsx('flex items-center gap-0.5', className)}>
      {Array.from({ length: 5 }, (_, i) => (
        <span key={i} className={i < Math.floor(rating) ? 'text-gold' : 'text-border'}>
          ★
        </span>
      ))}
    </span>
  )
}

// ── STATUS INDICATOR ──────────────────────────────────────────────
export function StatusDot({ status }) {
  const colors = {
    upcoming:  'bg-leaf',
    completed: 'bg-muted',
    cancelled: 'bg-red-400',
    live:      'bg-leaf animate-pulse-dot',
  }
  const labels = {
    upcoming: 'Upcoming', completed: 'Completed', cancelled: 'Cancelled', live: 'Live',
  }
  return (
    <span className="inline-flex items-center gap-2">
      <span className={clsx('w-2 h-2 rounded-full', colors[status])} />
      <span className="label-upper !text-[10px]">{labels[status]}</span>
    </span>
  )
}
