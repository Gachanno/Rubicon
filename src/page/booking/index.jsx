import React, { useState } from 'react';
import { requestsService } from '../../api/mockapi';
import { useAppSelector, useAppDispatch } from '../../store/hooks';
import {
  removeFromBooking,
  updateBookingQuantity,
  clearBooking
} from '../../store/bookingSlice';
import ModalConfirm from '../../components/ModalConfirm';
import GuestContactModal from '../../components/GuestContactModal/GuestContactModal';
import './style.scss';
import { Link } from 'react-router';

const BookingPage = () => {
  const dispatch = useAppDispatch();
  const bookings = useAppSelector(state => state.booking.items);
  const userId = useAppSelector(state => state.user.id);
  const [modal, setModal] = useState({ open: false, action: null, payload: null });
  const [guestModal, setGuestModal] = useState({ open: false, action: null, payload: null })
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const handleChangeQty = (productId, quantity, maxQty) => {
    dispatch(updateBookingQuantity({ productId, quantity, maxQty }));
  };

  const handleRemove = (productId) => {
    setModal({ open: true, action: 'remove', payload: productId });
  };

  const handleClearAll = () => {
    setModal({ open: true, action: 'clearAll' });
  };

  const handleConfirmAll = () => {
    // if user logged in - show confirmation modal as before
    if (userId) {
      setModal({ open: true, action: 'confirmAll' });
      return
    }
    // otherwise show guest contact modal first
    setGuestModal({ open: true, action: 'confirmAll', payload: null })
  };

  const handleConfirm = (productId) => {
    if (userId) {
      setModal({ open: true, action: 'confirm', payload: productId });
      return
    }
    setGuestModal({ open: true, action: 'confirm', payload: productId })
  };

  const handleModalConfirm = async () => {
    if (modal.action === 'remove') {
      dispatch(removeFromBooking(modal.payload));
    } else if (modal.action === 'clearAll') {
      dispatch(clearBooking());
    } else if (modal.action === 'confirmAll') {
      if (bookings.length === 0) return;
      // Формируем тело запроса для создания брони
      const bookingItems = bookings.map(item => ({ productId: item.productId, quantity: item.quantity }));
      const body = {
        userId: userId || undefined,
        status: 'в ожидании',
        items: bookingItems
      };
      try {
        const res = await requestsService.createBooking(body);
        if (res?.success) {
          dispatch(clearBooking());
          setToastMessage('Бронь создана!');
          setShowToast(true);
          setTimeout(() => setShowToast(false), 2500);
        } else {
          setToastMessage('Ошибка при создании брони');
          setShowToast(true);
          setTimeout(() => setShowToast(false), 2500);
        }
      } catch {
        setToastMessage('Ошибка при создании брони');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2500);
      }
    } else if (modal.action === 'confirm') {
      // Создаём бронь для одного товара
      const item = bookings.find(b => b.productId === modal.payload);
      if (!item) return;
      const body = {
        userId: userId || undefined,
        status: 'в ожидании',
        items: [{ productId: item.productId, quantity: item.quantity }]
      };
      try {
        const res = await requestsService.createBooking(body);
        if (res?.success) {
          dispatch(removeFromBooking(modal.payload));
          setToastMessage('Бронь создана!');
          setShowToast(true);
          setTimeout(() => setShowToast(false), 2500);
        } else {
          setToastMessage('Ошибка при создании брони');
          setShowToast(true);
          setTimeout(() => setShowToast(false), 2500);
        }
      } catch {
        setToastMessage('Ошибка при создании брони');
        setShowToast(true);
        setTimeout(() => setShowToast(false), 2500);
      }
    }
    setModal({ open: false, action: null, payload: null });
  };

  // Guest modal save handler
  const handleGuestSave = async ({ email, phone }) => {
    if (guestModal.action === 'confirmAll') {
      if (bookings.length === 0) return setGuestModal({ open: false, action: null, payload: null })
      const bookingItems = bookings.map(item => ({ productId: item.productId, quantity: item.quantity }))
      const body = { status: 'в ожидании', guestEmail: email, guestPhone: phone, items: bookingItems }
      try {
        const res = await requestsService.createBooking(body)
        if (res?.success) {
          dispatch(clearBooking())
          setToastMessage('Бронь создана!')
          setShowToast(true)
          setTimeout(() => setShowToast(false), 2500)
        } else {
          setToastMessage('Ошибка при создании брони')
          setShowToast(true)
          setTimeout(() => setShowToast(false), 2500)
        }
      } catch {
        setToastMessage('Ошибка при создании брони')
        setShowToast(true)
        setTimeout(() => setShowToast(false), 2500)
      }
    } else if (guestModal.action === 'confirm') {
      const item = bookings.find(b => b.productId === guestModal.payload)
      if (!item) return setGuestModal({ open: false, action: null, payload: null })
      const body = { status: 'в ожидании', guestEmail: email, guestPhone: phone, items: [{ productId: item.productId, quantity: item.quantity }] }
      try {
        const res = await requestsService.createBooking(body)
        if (res?.success) {
          dispatch(removeFromBooking(guestModal.payload))
          setToastMessage('Бронь создана!')
          setShowToast(true)
          setTimeout(() => setShowToast(false), 2500)
        } else {
          setToastMessage('Ошибка при создании брони')
          setShowToast(true)
          setTimeout(() => setShowToast(false), 2500)
        }
      } catch {
        setToastMessage('Ошибка при создании брони')
        setShowToast(true)
        setTimeout(() => setShowToast(false), 2500)
      }
    }
    setGuestModal({ open: false, action: null, payload: null })
  }

  const handleModalCancel = () => {
    setModal({ open: false, action: null, payload: null });
  };

  return (
    <div className="booking-page">
      <h1 className="booking-title">Мои брони</h1>
      <div className="booking-list">
        {bookings.length === 0 ? (
          <div className="booking-empty">Нет предварительных броней</div>
        ) : (
          bookings.map(item => (
            <div className="booking-item" key={item.productId}>
              <div className="booking-info">
                <img src={item.product.image} alt={item.product.name} className="booking-img" />
                <div className="booking-details">
                  <Link className="booking-name" to={`/products/${item.productId}`}>{item.product.name}</Link>
                  <div className="booking-article">Артикул: {item.productId}</div>
                  <div className="booking-price">{item.product.price} ₽</div>
                </div>
              </div>
              <div className="booking-actions">
                <div className="booking__quantity">
                  <button className='qty-btn' onClick={() => handleChangeQty(item.productId, Math.max(1, item.quantity - 1), item.product.available_quantity)} disabled={item.quantity <= 1}>−</button>
                  <input className='qty-input' type="number" min="1" max={item.product.available_quantity} value={item.quantity} onChange={e => handleChangeQty(item.productId, Math.max(1, Math.min(item.product.available_quantity, parseInt(e.target.value) || 1)), item.product.available_quantity)} />
                  <button className='qty-btn' onClick={() => handleChangeQty(item.productId, Math.min(item.product.available_quantity, item.quantity + 1), item.product.available_quantity)} disabled={item.quantity >= item.product.available_quantity}>+</button>
                </div>
                <button className="btn btn--confirm" onClick={() => handleConfirm(item.productId)}>Подтвердить</button>
                <button className="btn btn--remove" onClick={() => handleRemove(item.productId)}>Отменить</button>
              </div>
            </div>
          ))
        )}
      </div>
      <div className="booking-footer">
        {bookings.length != 0 &&
          <>
            <button className="btn btn--remove-all" onClick={handleClearAll}>Отменить всё</button>
            <button className="btn btn--confirm-all" onClick={handleConfirmAll}>Подтвердить всё</button>
          </>
        }
      </div>
      <ModalConfirm
        open={modal.open}
        onConfirm={handleModalConfirm}
        onCancel={handleModalCancel}
        action={modal.action}
      />
      <GuestContactModal
        open={guestModal.open}
        initialEmail={''}
        initialPhone={''}
        onSave={handleGuestSave}
        onCancel={() => setGuestModal({ open: false, action: null, payload: null })}
      />
      {showToast && (
        <div className="booking-toast">{toastMessage}</div>
      )}
    </div>
  );
};

export default BookingPage;
