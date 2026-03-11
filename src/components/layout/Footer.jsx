// src/components/layout/Footer.jsx
import { ElephantLogo } from '../ui/KeralaSymbols'

const LINKS = {
  Product: ['Book Tickets','Track Bus','Bus Passes','Group Booking'],
  Company: ['About KSRTC','Our Routes','Depots','Careers'],
  Support: ['Help Centre','Contact Us','Cancellations','Refund Policy'],
}

export default function Footer() {
  return (
    <footer className="bg-deep-green text-white pt-16 pb-8 px-8">
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-14">
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <ElephantLogo size={40} />
              <span className="font-serif text-[20px] text-white">KSRTC Swift</span>
            </div>
            <p className="font-sans text-[13px] text-white/45 leading-[1.8] max-w-[260px]">
              Kerala State Road Transport Corporation. Connecting communities across God's Own Country since 1965.
            </p>
          </div>
          {Object.entries(LINKS).map(([title, items]) => (
            <div key={title}>
              <div className="font-sans text-[11px] font-semibold tracking-[0.14em] uppercase text-amber-400 mb-4">{title}</div>
              <ul className="space-y-3">
                {items.map(item => (
                  <li key={item}>
                    <span className="font-sans text-[13px] text-white/45 cursor-pointer hover:text-amber-400 transition-colors duration-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-sans text-[12px] text-white/30">© 2025 Kerala State Road Transport Corporation.</p>
          <p className="font-sans text-[12px] text-white/30">Decode &amp; Recode · Hackathon 2025 · Built with ♥ in Kerala</p>
        </div>
      </div>
    </footer>
  )
}
