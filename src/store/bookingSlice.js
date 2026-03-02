import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [] // { productId, product, quantity }
}

const bookingSlice = createSlice({
  name: 'booking',
  initialState,
  reducers: {
    addToBooking: (state, action) => {
      const { product, quantity } = action.payload
      const existing = state.items.find(item => item.productId === product.id)
      const maxQty = product.available_quantity || 1
      if (existing) {
        existing.quantity = Math.min(existing.quantity + quantity, maxQty)
      } else {
        state.items.push({ productId: product.id, product, quantity: Math.min(quantity, maxQty) })
      }
    },
    removeFromBooking: (state, action) => {
      state.items = state.items.filter(item => item.productId !== action.payload)
    },
    updateBookingQuantity: (state, action) => {
      const { productId, quantity, maxQty } = action.payload
      const item = state.items.find(item => item.productId === productId)
      if (item) {
        item.quantity = Math.max(1, Math.min(quantity, maxQty))
      }
    },
    clearBooking: (state) => {
      state.items = []
    }
  }
})

export const { addToBooking, removeFromBooking, updateBookingQuantity, clearBooking } = bookingSlice.actions
export default bookingSlice.reducer
