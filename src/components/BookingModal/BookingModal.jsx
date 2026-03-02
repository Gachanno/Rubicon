import React, { useEffect, useState } from 'react'
import './BookingModal.scss'

const BookingModal = ({ open, product, initialQty = 1, maxQty = 1, onCancel, onConfirm, mode = 'prebooking' }) => {
  const [qty, setQty] = useState(initialQty)

  useEffect(() => {
    setQty(initialQty)
  }, [initialQty, product, open])

  if (!open || !product) return null

  const handleChange = (e) => {
    const v = Math.max(1, Math.min(maxQty, parseInt(e.target.value) || 1))
    setQty(v)
  }

  return (
    <div className="booking-modal__overlay">
      <div className="booking-modal__window">
        <h3 className="booking-modal__title">Забронировать {product.name}</h3>
        <div className="booking-modal__body">
          <label className="booking-modal__label">Количество</label>
          <div className="booking__quantity">
            <button className="qty-btn" onClick={() => setQty(Math.max(1, qty - 1))} disabled={qty <= 1}>−</button>
            <input className="qty-input" type="number" min="1" max={maxQty} value={qty} onChange={handleChange} />
            <button className="qty-btn" onClick={() => setQty(Math.min(maxQty, qty + 1))} disabled={qty >= maxQty}>+</button>
          </div>
        </div>
        <div className="booking-modal__actions">
          <button className="booking-modal__btn booking-modal__btn--cancel" onClick={onCancel}>Отменить</button>
          <button className="booking-modal__btn booking-modal__btn--confirm" onClick={() => onConfirm(qty)}>
            {mode === 'now' ? 'Забронировать' : 'Добавить в предварительные бронь'}
          </button>
        </div>
      </div>
    </div>
  )
}

export default BookingModal
