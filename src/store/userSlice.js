import { createSlice } from '@reduxjs/toolkit'

// Helper to load persisted auth
const loadPersistedUser = () => {
  try {
    const raw = localStorage.getItem('auth')
    if (!raw) return { id: null, role: null, token: null }
    const parsed = JSON.parse(raw)
    return {
      id: parsed.user?.id ?? null,
      role: parsed.user?.role ?? null,
      token: parsed.token ?? null
    }
  } catch {
    return { id: null, role: null, token: null }
  }
}

const initialUser = loadPersistedUser()

const userSlice = createSlice({
  name: 'user',
  initialState: {
    id: initialUser.id,
    role: initialUser.role,
    token: initialUser.token
  },
  reducers: {
    setUser(state, action) {
      state.id = action.payload.id
      state.role = action.payload.role
      if (action.payload.token) state.token = action.payload.token
    },
    clearUser(state) {
      state.id = null
      state.role = null
      state.token = null
    }
  }
})

export const { setUser, clearUser } = userSlice.actions
export default userSlice.reducer
