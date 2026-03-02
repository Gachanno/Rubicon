import { createSlice } from '@reduxjs/toolkit'

const bookingsSlice = createSlice({
  name: 'bookingsTable',
  initialState: {
    page: 1,
    limit: 5,
    total: 0,
    sortBy: 'id',
    sortDir: 'asc'
  },
  reducers: {
    setPage(state, action) { state.page = action.payload },
    setLimit(state, action) { state.limit = action.payload },
    setSort(state, action) {
      const col = action.payload
      if (state.sortBy === col) {
        state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc'
      } else {
        state.sortBy = col
        state.sortDir = 'asc'
      }
    },
    // explicit set (col, dir)
    setSortExplicit(state, action) {
      state.sortBy = action.payload.col
      state.sortDir = action.payload.dir
    },
    setTotal(state, action) { state.total = action.payload },
    reset(state) { state.page = 1; state.limit = 5; state.sortBy = 'id'; state.sortDir = 'asc'; state.total = 0 }
  }
})

export const { setPage, setLimit, setSort, setTotal, reset, setSortExplicit } = bookingsSlice.actions
export default bookingsSlice.reducer
