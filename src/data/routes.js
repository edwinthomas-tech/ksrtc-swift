// src/data/routes.js

export const POPULAR_ROUTES = [
  {
    from: 'Thiruvananthapuram', fromCode: 'TVM',
    to: 'Bangalore',           toCode: 'BLR',
    trips: '48/day', price: '₹560', duration: '10h 45m',
    icon: '🌴',
    highlight: 'Most popular',
  },
  {
    from: 'Kochi',    fromCode: 'COK',
    to: 'Chennai',    toCode: 'MAA',
    trips: '32/day', price: '₹680', duration: '12h 30m',
    icon: '🎡',
    highlight: 'Overnight',
  },
  {
    from: 'Kozhikode', fromCode: 'CCJ',
    to: 'Mysore',      toCode: 'MYQ',
    trips: '18/day', price: '₹420', duration: '9h 15m',
    icon: '🏔️',
    highlight: 'Scenic route',
  },
  {
    from: 'Thrissur',   fromCode: 'TCR',
    to: 'Coimbatore',   toCode: 'CBE',
    trips: '24/day', price: '₹310', duration: '5h 30m',
    icon: '⚡',
    highlight: 'Quick hop',
  },
  {
    from: 'Kottayam',  fromCode: 'KTM',
    to: 'Bangalore',   toCode: 'BLR',
    trips: '15/day', price: '₹890', duration: '11h',
    icon: '✝️',
    highlight: 'Via Kumily',
  },
  {
    from: 'Palakkad', fromCode: 'PKD',
    to: 'Chennai',    toCode: 'MAA',
    trips: '20/day', price: '₹540', duration: '8h 45m',
    icon: '🏰',
    highlight: 'Express service',
  },
]

// Tracking stops for live demo
export const TRACKING_ROUTE = {
  busNo: 'KL-01-AB-1234',
  name: 'KSRTC Volvo Super Fast',
  from: 'Thiruvananthapuram',
  to: 'Bangalore',
  depTime: '17:30',
  stops: [
    { name: 'Trivandrum',  abbr: 'TVM',  eta: '17:30', dist: 0 },
    { name: 'Kollam',      abbr: 'KLM',  eta: '18:45', dist: 71 },
    { name: 'Kottayam',    abbr: 'KTM',  eta: '19:50', dist: 145 },
    { name: 'Ernakulam',   abbr: 'EKM',  eta: '21:00', dist: 214 },
    { name: 'Thrissur',    abbr: 'TCR',  eta: '22:15', dist: 290 },
    { name: 'Palakkad',    abbr: 'PKD',  eta: '23:30', dist: 360 },
    { name: 'Coimbatore',  abbr: 'CBE',  eta: '01:00', dist: 430 },
    { name: 'Bangalore',   abbr: 'BLR',  eta: '04:15', dist: 680 },
  ],
}

export const TICKER_ITEMS = [
  'Trivandrum → Bangalore · 48 daily departures',
  'Kochi → Chennai · 32 daily departures',
  'Kozhikode → Mysore · 18 daily departures',
  'New Volvo fleet deployed on premium routes',
  'Online booking — no convenience fee',
  'Thrissur → Coimbatore · 24 daily departures',
  'Kannur → Bangalore · Night service available',
  'Group booking discounts — 10+ passengers',
]
