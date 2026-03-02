import React, { useState } from 'react'
import './BookingNowModal.scss'

const BookingNowModal = ({ open, product, initialQty = 1, maxQty = 1, onCancel, onConfirm }) => {
  const [qty, setQty] = useState(initialQty)

  if (!open || !product) return null

  const handleChange = (e) => {
    const v = Math.max(1, Math.min(maxQty, parseInt(e.target.value) || 1))
    setQty(v)
  }

  return (
    <div className="booking-now__overlay">
      <div className="booking-now__window">
        <h3 className="booking-now__title">Забронировать {product.name}</h3>
        <div className="booking-now__body">
          <label className="booking-now__label">Количество</label>
          <div className="booking__quantity">
            <button className='qty-btn' onClick={() => setQty(Math.max(1, qty - 1))} disabled={qty <= 1}>−</button>
            <input className='qty-input'  type="number" min="1" max={maxQty} value={qty} onChange={handleChange} />
            <button className='qty-btn' onClick={() => setQty(Math.min(maxQty, qty + 1))} disabled={qty >= maxQty}>+</button>
          </div>
        </div>
        <div className="booking-now__actions">
          <button className="btn btn--cancel" onClick={onCancel}>Отменить</button>
          <button className="btn btn--confirm" onClick={() => onConfirm(qty)}>Забронировать</button>
        </div>
      </div>
    </div>
  )
}

export default BookingNowModal
