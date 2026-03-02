import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { addToBooking } from '../../store/bookingSlice'
import BookingNowModal from '../../components/BookingNowModal'
import GuestContactModal from '../../components/GuestContactModal/GuestContactModal'
import { useQuery } from '@tanstack/react-query'
import './style.scss'
import { requestsService } from '../../api/mockapi'

const ProductDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [quantity, setQuantity] = useState(1)
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const dispatch = useAppDispatch()
  const [showToast, setShowToast] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const bookedItem = useAppSelector(state => state.booking.items.find(i => i.productId === Number(id)))
  const currentUserId = useAppSelector(state => state.user.id)
  const [showNowModal, setShowNowModal] = useState(false)
  const [pendingNowQty, setPendingNowQty] = useState(null)
  const [showGuestModal, setShowGuestModal] = useState(false)

  useEffect(() => {
    const footer = document.querySelector('footer')
    if (footer) {
      footer.style.backgroundColor = '#fff'
    }
    return () => {
      if (footer) {
        footer.style.backgroundColor = ''
      }
    }
  }, [])

  const { data: productsData = {}, isLoading, refetch } = useQuery({
    queryKey: ['product', id],
    queryFn: () => requestsService.getProducts({ limit: 1000 }),
  })

  const products = productsData.data || []
  const product = products.find(p => p.id === Number(id))

  const galleryImages = [product?.image, product?.image, product?.image].filter(Boolean)

  const alreadyBookedQty = bookedItem ? bookedItem.quantity : 0
  const remainingAvailable = product ? Math.max(0, product.available_quantity - alreadyBookedQty) : 0

  const handleQuantityChange = (e) => {
    const maxAllowed = remainingAvailable || 1
    const value = Math.max(1, Math.min(maxAllowed, parseInt(e.target.value) || 1))
    setQuantity(value)
  }

  const handleBooking = () => {
    if (!product || remainingAvailable === 0) return
    dispatch(addToBooking({ product, quantity }))
    setToastMessage('товар добавлен в предварительные брони')
    setShowToast(true)
    setTimeout(() => setShowToast(false), 2500)
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % galleryImages.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)
  }

  if (isLoading) {
    return <div className="product-detail"><div className="loading">Загрузка...</div></div>
  }

  if (!product) {
    return (
      <div className="product-detail">
        <div className="not-found">
          <p>Товар не найден</p>
          <button onClick={() => navigate('/products')} className="btn">Вернуться в каталог</button>
        </div>
      </div>
    )
  }

  return (
    <div className="product-detail">
      <div className="product-detail__container">
        <div className="product-detail__gallery-section">
          <div className="gallery">
            <div className="gallery__main">
              <button className="gallery__arrow gallery__arrow--left" onClick={prevImage} aria-label="Предыдущее изображение">
                ‹
              </button>
              <div className="gallery__image-wrapper">
                <img 
                  src={galleryImages[currentImageIndex]} 
                  alt={`${product.name} - вид ${currentImageIndex + 1}`} 
                  className="gallery__image" 
                />
                {product.available_quantity === 0 && (
                  <div className="gallery__out-of-stock">Нет в наличии</div>
                )}
              </div>
              <button className="gallery__arrow gallery__arrow--right" onClick={nextImage} aria-label="Следующее изображение">
                ›
              </button>
            </div>
            <div className="gallery__indicators">
              {galleryImages.map((_, idx) => (
                <button
                  key={idx}
                  className={`gallery__dot ${idx === currentImageIndex ? 'active' : ''}`}
                  onClick={() => setCurrentImageIndex(idx)}
                  aria-label={`Изображение ${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="product-detail__info-section">
          <div className="product-detail__header">
            <h1 className="product-detail__title">{product.name}</h1>
            <span className="product-detail__article">Артикул: {product.id}</span>
            <div className="product-detail__price">{product.price} ₽</div>
          </div>
          <p className="product-detail__description">{product.description}</p>

          <div className='product-detail__counts'>
            <div className="product-detail__stock">Доступно: {remainingAvailable} шт.</div>
            {bookedItem && (
              <div className="product-detail__already-booked">Уже забронировано: {bookedItem.quantity}</div>
            )}
          </div>
          <div className="product-detail__booking">
            <div className="booking__quantity">
              <button className="qty-btn" onClick={() => setQuantity(Math.max(1, quantity - 1))} disabled={quantity <= 1}>−</button>
              <input 
                type="number" 
                min="1" 
                max={remainingAvailable}
                value={quantity}
                onChange={handleQuantityChange}
                className="qty-input"
                disabled={remainingAvailable === 0}
              />
              <button className="qty-btn" onClick={() => setQuantity(Math.min(remainingAvailable, quantity + 1))} disabled={quantity >= remainingAvailable}>+</button>
            </div>
            <div className="product-detail__booking-btns">
                <button 
                className="btn btn--booking btn--primary"
                onClick={handleBooking}
                disabled={remainingAvailable === 0}
                >
                Забронировать
                </button>
                <button 
                className="btn btn--booking btn--secondary"
                onClick={() => setShowNowModal(true)}
                disabled={remainingAvailable === 0}
                >
                Забронировать сейчас
                </button>
            </div>
          </div>

          {showToast && (
            <div className="product-detail__toast">{toastMessage}</div>
          )}
          <BookingNowModal
            open={showNowModal}
            product={product}
            initialQty={quantity}
            maxQty={remainingAvailable}
            onCancel={() => setShowNowModal(false)}
            onConfirm={(qty) => {
              // if user is logged in — create booking immediately
              if (currentUserId) {
                (async () => {
                  const body = { userId: currentUserId, status: 'в ожидании', items: [{ productId: product.id, quantity: qty }] }
                  const res = await requestsService.createBooking(body)
                  if (res?.success) {
                    setShowNowModal(false)
                    setToastMessage('товар забронирован')
                    setShowToast(true)
                    setTimeout(() => setShowToast(false), 2500)
                    try { await refetch() } catch (e) { }
                    setQuantity(1)
                  } else {
                    alert('Ошибка при создании брони')
                  }
                })()
              } else {
                // unauthenticated — show guest contact modal first
                setPendingNowQty(qty)
                setShowGuestModal(true)
              }
            }}
          />

          <GuestContactModal
            open={showGuestModal}
            initialEmail={''}
            initialPhone={''}
            onCancel={() => { setShowGuestModal(false); setPendingNowQty(null); setShowNowModal(false) }}
            onSave={async ({ email, phone }) => {
              // create booking for guest
              const qty = pendingNowQty || 1
              const body = { status: 'в ожидании', guestEmail: email, guestPhone: phone, items: [{ productId: product.id, quantity: qty }] }
              try {
                const res = await requestsService.createBooking(body)
                if (res?.success) {
                  setShowGuestModal(false)
                  setShowNowModal(false)
                  setToastMessage('товар забронирован')
                  setShowToast(true)
                  setTimeout(() => setShowToast(false), 2500)
                  try { await refetch() } catch (e) { }
                  setQuantity(1)
                } else {
                  alert('Ошибка при создании брони')
                }
              } catch (e) {
                alert('Ошибка при создании брони')
              }
            }}
          />
          {product.characteristics && product.characteristics.length > 0 && (
            <div className="product-detail__characteristics">
              <h2 className="specs__title">Характеристики</h2>
              <div className="specs-grid">
                {product.characteristics.map((char) => (
                  <div className='specs-gris__wrapper' key={char.id}>
                    <div className="specs-grid__label">{char.name}</div>
                    <div className="specs-grid__value">{char.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

    </div>
  )
}

export default ProductDetail
