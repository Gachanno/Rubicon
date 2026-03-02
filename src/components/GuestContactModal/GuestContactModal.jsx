import React, { useState, useEffect } from 'react'
import './GuestContactModal.scss'

const GuestContactModal = ({ open, initialEmail = '', initialPhone = '', onCancel, onSave }) => {
  const [email, setEmail] = useState(initialEmail)
  const [phone, setPhone] = useState(initialPhone)
  const [saveForLater, setSaveForLater] = useState(false)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    setEmail(initialEmail)
    setPhone(initialPhone)
    setErrors({})
    // if saved in localStorage, prefill
    try {
      const raw = localStorage.getItem('guestContact')
      if (raw) {
        const parsed = JSON.parse(raw)
        if (parsed?.email) setEmail(parsed.email)
        if (parsed?.phone) setPhone(formatPhoneInput(parsed.phone))
      }
    } catch (e) {}
  }, [initialEmail, initialPhone, open])

  if (!open) return null

  const validate = () => {
    const errs = {}
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Введите корректный email'
    const cleaned = (phone || '').replace(/\D/g, '')
    if (!cleaned || cleaned.length < 11) errs.phone = 'Телефон должен содержать минимум 11 цифр'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  const handleSave = () => {
    if (!validate()) return
    if (saveForLater) {
      try { localStorage.setItem('guestContact', JSON.stringify({ email, phone })) } catch (e) {}
    }
    onSave({ email, phone })
  }

  // phone input formatting
  function formatPhoneInput(value) {
    const cleaned = (value || '').replace(/\D/g, '')
    if (cleaned.length === 0) return ''
    if (cleaned[0] !== '7' && cleaned[0] !== '8') {
      // assume starts with country code missing -> prepend 7
    }
    // normalize to start with 7
    let digits = cleaned
    if (digits.length === 10) digits = '7' + digits
    if (digits.length > 11) digits = digits.slice(0, 11)
    const d = digits
    if (d.length <= 1) return `+${d}`
    if (d.length <= 4) return `+${d[0]} (${d.slice(1)}`
    if (d.length <= 7) return `+${d[0]} (${d.slice(1,4)}) ${d.slice(4)}`
    if (d.length <= 9) return `+${d[0]} (${d.slice(1,4)}) ${d.slice(4,7)}-${d.slice(7)}`
    return `+${d[0]} (${d.slice(1,4)}) ${d.slice(4,7)}-${d.slice(7,9)}-${d.slice(9,11)}`
  }

  const onPhoneChange = (val) => {
    setPhone(formatPhoneInput(val))
  }

  return (
    <div className="guest-modal__overlay">
      <div className="guest-modal__window">
        <h3 className="guest-modal__title">Контактные данные</h3>
        <div className="guest-modal__body">
          <label className="guest-modal__label">Email</label>
          <input className={`guest-modal__input ${errors.email ? 'guest-modal__input--error' : ''}`} value={email} onChange={e => setEmail(e.target.value)} />
          {errors.email && <div className="guest-modal__error">{errors.email}</div>}

          <label className="guest-modal__label">Телефон</label>
          <input className={`guest-modal__input ${errors.phone ? 'guest-modal__input--error' : ''}`} value={phone} onChange={e => onPhoneChange(e.target.value)} placeholder="+7 (9xx) xxx-xx-xx" />
          {errors.phone && <div className="guest-modal__error">{errors.phone}</div>}

          <label className="guest-modal__checkbox"><input type="checkbox" checked={saveForLater} onChange={e => setSaveForLater(e.target.checked)} /> Сохранить для автозаполнения в дальнейшем</label>
        </div>
        <div className="guest-modal__actions">
          <button className="btn btn--secondary" onClick={onCancel}>Отменить</button>
          <button className="btn btn--primary" onClick={handleSave}>Сохранить</button>
        </div>
      </div>
    </div>
  )
}

export default GuestContactModal
