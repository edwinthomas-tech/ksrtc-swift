// src/data/users.js

export const MOCK_USERS = [
  {
    id: 'USR001',
    name: 'Anjali Menon',
    email: 'anjali@example.com',
    password: 'demo123',
    phone: '+91 98765 43210',
    role: 'passenger',
    avatar: 'AM',
    joinedAt: '2024-01-15',
  },
  {
    id: 'USR_ADMIN',
    name: 'KSRTC Admin',
    email: 'admin@ksrtc.kerala.gov.in',
    password: 'admin123',
    phone: '+91 471 246 3799',
    role: 'admin',
    avatar: 'KA',
    joinedAt: '2023-06-01',
  },
]

export const MOCK_BOOKINGS = [
  {
    id: 'KL-89201234',
    userId: 'USR001',
    status: 'upcoming',
    bus: {
      id: 'BUS001',
      name: 'Volvo Super Fast',
      busNo: 'KL-01-AB-1234',
      type: 'AC Sleeper',
      from: 'Thiruvananthapuram',
      to: 'Bangalore',
      dep: '17:30',
      arr: '04:15',
      dur: '10h 45m',
    },
    seats: [12, 13],
    total: 2452,
    passengerName: 'Anjali Menon',
    passengerEmail: 'anjali@example.com',
    passengerPhone: '+91 98765 43210',
    bookedAt: '2025-03-10T09:22:00',
    journeyDate: '2025-03-15',
  },
  {
    id: 'KL-78100023',
    userId: 'USR001',
    status: 'completed',
    bus: {
      id: 'BUS005',
      name: 'Rajdhani AC',
      busNo: 'KL-04-JK-7890',
      type: 'AC Seater',
      from: 'Kochi',
      to: 'Chennai',
      dep: '18:00',
      arr: '06:30',
      dur: '12h 30m',
    },
    seats: [7],
    total: 980,
    passengerName: 'Anjali Menon',
    passengerEmail: 'anjali@example.com',
    passengerPhone: '+91 98765 43210',
    bookedAt: '2025-02-25T14:10:00',
    journeyDate: '2025-02-28',
  },
  {
    id: 'KL-65432100',
    userId: 'USR001',
    status: 'cancelled',
    bus: {
      id: 'BUS003',
      name: 'Kerala Express',
      busNo: 'KL-07-EF-9012',
      type: 'Non-AC Sleeper',
      from: 'Thiruvananthapuram',
      to: 'Mysore',
      dep: '22:30',
      arr: '09:00',
      dur: '10h 30m',
    },
    seats: [5],
    total: 720,
    passengerName: 'Anjali Menon',
    passengerEmail: 'anjali@example.com',
    passengerPhone: '+91 98765 43210',
    bookedAt: '2025-02-10T11:45:00',
    journeyDate: '2025-02-14',
    cancelledAt: '2025-02-13T08:00:00',
  },
]

// Admin analytics mock data
export const ADMIN_STATS = {
  totalBookings: 14832,
  todayBookings: 312,
  totalRevenue: 18450000,
  monthRevenue: 1240000,
  activeRoutes: 847,
  activeBuses: 2412,
  cancelRate: 4.2,
  avgRating: 4.6,
}

export const REVENUE_CHART = [
  { month: 'Sep', revenue: 980000, bookings: 8200 },
  { month: 'Oct', revenue: 1120000, bookings: 9400 },
  { month: 'Nov', revenue: 1050000, bookings: 8800 },
  { month: 'Dec', revenue: 1380000, bookings: 11600 },
  { month: 'Jan', revenue: 1240000, bookings: 10400 },
  { month: 'Feb', revenue: 1190000, bookings: 9900 },
  { month: 'Mar', revenue: 1420000, bookings: 11900 },
]

export const ROUTE_PERFORMANCE = [
  { route: 'TVM–BLR', bookings: 4200, revenue: 5150000 },
  { route: 'COK–MAA', bookings: 3100, revenue: 2108000 },
  { route: 'CCJ–MYQ', bookings: 2400, revenue: 1008000 },
  { route: 'TCR–CBE', bookings: 2800, revenue: 868000 },
  { route: 'KTM–BLR', bookings: 1900, revenue: 1691000 },
]
