// src/store/useStore.js
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { MOCK_USERS, MOCK_BOOKINGS } from '../data/users'

export const useStore = create(
  persist(
    (set, get) => ({

      // ── AUTH ──────────────────────────────────────────────
      user: null,
      isAuthenticated: false,

      login: (email, password) => {
        const user = MOCK_USERS.find(
          u => u.email === email && u.password === password
        )
        if (user) {
          const { password: _, ...safeUser } = user
          set({ user: safeUser, isAuthenticated: true })
          return { success: true, user: safeUser }
        }
        return { success: false, error: 'Invalid email or password' }
      },

      signup: (name, email, password, phone) => {
        const exists = MOCK_USERS.find(u => u.email === email)
        if (exists) return { success: false, error: 'Email already registered' }
        const newUser = {
          id: `USR${Date.now()}`,
          name, email, phone,
          role: 'passenger',
          avatar: name.split(' ').map(n => n[0]).join('').slice(0, 2).toUpperCase(),
          joinedAt: new Date().toISOString(),
        }
        set({ user: newUser, isAuthenticated: true })
        return { success: true, user: newUser }
      },

      logout: () => set({ user: null, isAuthenticated: false }),

      // ── SEARCH ────────────────────────────────────────────
      searchQuery: null,
      setSearchQuery: (q) => set({ searchQuery: q }),

      // ── BOOKING FLOW ──────────────────────────────────────
      selectedBus: null,
      selectedSeats: [],
      bookingPassenger: null,

      selectBus: (bus) => set({ selectedBus: bus, selectedSeats: [] }),
      setSelectedSeats: (seats) => set({ selectedSeats: seats }),
      setBookingPassenger: (p) => set({ bookingPassenger: p }),

      clearBookingFlow: () => set({
        selectedBus: null,
        selectedSeats: [],
        bookingPassenger: null,
      }),

      // ── BOOKINGS ──────────────────────────────────────────
      bookings: MOCK_BOOKINGS,

      addBooking: (booking) => {
        const newBooking = {
          ...booking,
          id: `KL-${Date.now().toString().slice(-8)}`,
          status: 'upcoming',
          bookedAt: new Date().toISOString(),
        }
        set(state => ({ bookings: [newBooking, ...state.bookings] }))
        return newBooking
      },

      cancelBooking: (bookingId) => {
        set(state => ({
          bookings: state.bookings.map(b =>
            b.id === bookingId
              ? { ...b, status: 'cancelled', cancelledAt: new Date().toISOString() }
              : b
          )
        }))
      },

      getUserBookings: () => {
        const { user, bookings } = get()
        if (!user) return []
        return bookings.filter(b => b.passengerEmail === user.email)
      },
    }),
    {
      name: 'ksrtc-swift-store',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
        bookings: state.bookings,
      }),
    }
  )
)
