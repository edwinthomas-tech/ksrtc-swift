/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        serif:      ['"Instrument Serif"', 'Georgia', 'serif'],
        cormorant:  ['"Cormorant Garamond"', 'serif'],
        sans:       ['Jost', 'system-ui', 'sans-serif'],
      },
      colors: {
        ivory:      '#F5F0E8',
        cream:      '#EDE7D9',
        parchment:  '#DDD5C4',
        forest:     '#1E3D2F',
        'deep-green':'#162C22',
        leaf:       '#2E5C40',
        sage:       '#4A7C5E',
        gold:       '#C8922A',
        saffron:    '#E07B1A',
        amber:      '#D4A43A',
        rust:       '#8B3A1A',
        ink:        '#1A1410',
        charcoal:   '#3D2E22',
        muted:      '#7A6E60',
        border:     '#C8B99A',
        'border-light': '#E0D5C0',
      },
      animation: {
        'elephant-walk': 'elephantWalk 3s ease-in-out infinite',
        'trunk-wave':    'trunkWave 4s ease-in-out infinite',
        'bus-roll':      'busRoll 14s linear infinite',
        'kolam-spin':    'kolamSpin 40s linear infinite',
        'rise':          'riseUp 0.7s cubic-bezier(0.16,1,0.3,1) forwards',
        'marquee':       'marquee 28s linear infinite',
        'pulse-dot':     'pulseDot 2s ease-in-out infinite',
        'float':         'float 4s ease-in-out infinite',
        'shimmer':       'shimmer 1.5s infinite',
      },
      keyframes: {
        riseUp: {
          from: { opacity: '0', transform: 'translateY(32px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        elephantWalk: {
          '0%,100%': { transform: 'rotate(-1deg) translateY(0)' },
          '50%':     { transform: 'rotate(1deg) translateY(-4px)' },
        },
        trunkWave: {
          '0%,100%': { transform: 'rotate(0deg)' },
          '30%':     { transform: 'rotate(15deg)' },
          '60%':     { transform: 'rotate(-8deg)' },
        },
        busRoll: {
          from: { transform: 'translateX(-160px)', opacity: '0' },
          '8%':  { opacity: '1' },
          '92%': { opacity: '1' },
          to:   { transform: 'translateX(calc(100vw + 160px))', opacity: '0' },
        },
        kolamSpin: { to: { transform: 'rotate(360deg)' } },
        marquee: {
          from: { transform: 'translateX(0)' },
          to:   { transform: 'translateX(-50%)' },
        },
        pulseDot: {
          '0%,100%': { opacity: '1' },
          '50%':     { opacity: '0.3' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-400px 0' },
          '100%': { backgroundPosition: '400px 0' },
        },
      },
      boxShadow: {
        'card':   '0 4px 24px rgba(30,61,47,0.08)',
        'card-hover': '0 16px 48px rgba(30,61,47,0.14)',
        'search': '0 20px 60px rgba(30,61,47,0.12), 0 2px 8px rgba(30,61,47,0.06)',
        'gold':   '0 8px 24px rgba(200,146,42,0.35)',
      },
    },
  },
  plugins: [],
}
