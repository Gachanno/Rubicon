import store from './store'
export { setUser, clearUser } from './userSlice'
export { useAppDispatch, useAppSelector } from './hooks'
export { addToBooking, removeFromBooking, updateBookingQuantity, clearBooking } from './bookingSlice'

export { store }
export default store
