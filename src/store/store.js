import { configureStore } from '@reduxjs/toolkit'
import userReducer from './userSlice'
import bookingsReducer from './bookingsSlice'
import bookingReducer from './bookingSlice'

const store = configureStore({
  reducer: {
    user: userReducer,
    bookingsTable: bookingsReducer,
    booking: bookingReducer
  }
})

// Persist user (subscribe to store changes)
store.subscribe(() => {
  try {
    const state = store.getState()
    const toPersist = {
      user: {
        id: state.user.id,
        role: state.user.role
      },
      token: state.user.token
    }
    localStorage.setItem('auth', JSON.stringify(toPersist))
  } catch {
    // ignore
  }
})

export default store
