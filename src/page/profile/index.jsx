import React, { useEffect, useState, useMemo } from 'react'
import './style.scss'
import { useAppSelector } from '../../store/hooks'
import { requestsService } from '../../api/mockapi'
import { setUser, clearUser } from '../../store'
import { useAppDispatch } from '../../store/hooks'
import { useSelector } from 'react-redux'
import { setPage, setSort, setTotal, setSortExplicit, setLimit } from '../../store/bookingsSlice'
import { EyeOpenIcon, EyeClosedIcon } from '../../components/auth/PasswordToggleIcon'
import products from '../../mocks/data/products.js'
import { IMaskInput } from 'react-imask'
import { Link } from 'react-router'

const Profile = () => {
  const [logoutModalOpen, setLogoutModalOpen] = useState(false)
  const [activeTab, setActiveTab] = useState('info')
  // ...монтируется выше, удаляем дублирующийся useEffect...
  const handleLogout = () => {
    dispatch(clearUser())
    window.location.href = '/'
  }
  const auth = useAppSelector(s => s.user)
  const userId = auth?.id
  const dispatch = useAppDispatch()

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [user, setUserData] = useState(null)
  // ...перемещено выше...
  const [form, setForm] = useState({})
  const [saving, setSaving] = useState(false)
  const [success, setSuccess] = useState('')
  const [editing, setEditing] = useState(false)
  const [errors, setErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const bookingsState = useSelector(s => s.bookingsTable)
  const dispatchStore = useAppDispatch()
  const [bookingsPageData, setBookingsPageData] = useState({ data: [], total: 0 })

  // Fetch bookings for bookings tab when table state changes
  useEffect(() => {
    let mounted = true
    const fetchBookings = async () => {
      if (activeTab !== 'bookings') return
      try {
        const params = {
          page: bookingsState.page,
          limit: bookingsState.limit,
          sortBy: bookingsState.sortBy,
          sortDir: bookingsState.sortDir,
          userId: userId
        }
        const resp = await requestsService.getBookings(params)
        if (!mounted) return
        setBookingsPageData({ data: resp.data || [], total: resp.total || 0 })
        dispatchStore(setTotal(resp.total || 0))
      } catch {
        // ignore for now
      }
    }

    fetchBookings()
    return () => { mounted = false }
  }, [activeTab, bookingsState.page, bookingsState.limit, bookingsState.sortBy, bookingsState.sortDir, userId, dispatchStore])

  const handleSortClick = (col) => {
    dispatchStore(setSort(col))
    dispatchStore(setPage(1))
  }

  const handleSortDoubleClick = () => {
    // reset to default: id asc
    dispatchStore(setSortExplicit({ col: 'id', dir: 'asc' }))
    dispatchStore(setPage(1))
  }

  const [cancelModalOpen, setCancelModalOpen] = useState(false)
  const [modalBookingId, setModalBookingId] = useState(null)
  const [modalBookingIndex, setModalBookingIndex] = useState(null)


  const openCancelModal = (bookingId, bookingIndex) => {
    setModalBookingId(bookingId)
    setModalBookingIndex(bookingIndex)
    setCancelModalOpen(true)
  }

  const closeCancelModal = () => {
    setCancelModalOpen(false)
    setModalBookingId(null)
  }

  const confirmCancel = async () => {
    if (!modalBookingId) return
    const res = await requestsService.updateBooking(modalBookingId, { status: 'отменено' })
    if (res.success) {
      // refresh current page
      const params = {
        page: bookingsState.page,
        limit: bookingsState.limit,
        sortBy: bookingsState.sortBy,
        sortDir: bookingsState.sortDir,
        userId: userId
      }
      const resp = await requestsService.getBookings(params)
      setBookingsPageData({ data: resp.data || [], total: resp.total || 0 })
      dispatchStore(setTotal(resp.total || 0))
    }
    closeCancelModal()
  }

  useEffect(() => {
    if (!userId) return
    setLoading(true)
    requestsService.getUserById(userId)
      .then(data => {
        setUserData(data)
        setForm({
          firstName: data.firstName || '',
          lastName: data.lastName || '',
          email: data.email || '',
          phone: data.phone || '',
          password: ''
        })
      })
      .catch(() => setError('Ошибка при загрузке данных'))
      .finally(() => setLoading(false))
  }, [userId])

  const original = useMemo(() => ({
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    email: user?.email || '',
    phone: user?.phone || ''
  }), [user])
  const isDirty = useMemo(() => {
    const baseChanged = JSON.stringify(original) !== JSON.stringify({
      firstName: form.firstName || '',
      lastName: form.lastName || '',
      email: form.email || '',
      phone: form.phone || ''
    })
    const passwordProvided = !!(form.password && form.password.length > 0)
    return baseChanged || passwordProvided
  }, [original, form])

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone) => {
    const phoneRegex = /^[\d\s()+-]+$/
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10
  }

  const getPasswordError = (password) => {
    if (!password) return '' // password is optional when editing
    if (password.length < 8) return 'Пароль должен быть минимум 8 символов'
    if (!/[A-Z]/.test(password)) return 'Пароль должен содержать хотя бы 1 заглавную букву'
    if (!/\d/.test(password)) return 'Пароль должен содержать хотя бы 1 цифру'
    return ''
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    setSuccess('')
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }))
    }
  }

  const handleSave = async () => {
    // Validate form
    const newErrors = {}

    // Validate firstName
    if (!form.firstName.trim()) {
      newErrors.firstName = 'Введите имя'
    } else if (form.firstName.trim().length < 2) {
      newErrors.firstName = 'Имя должно быть минимум 2 символа'
    }
    // Validate lastName
    if (!form.lastName.trim()) {
      newErrors.lastName = 'Введите фамилию'
    } else if (form.lastName.trim().length < 2) {
      newErrors.lastName = 'Фамилия должна быть минимум 2 символа'
    }

    // Validate email
    if (!form.email.trim()) {
      newErrors.email = 'Введите email'
    } else if (!validateEmail(form.email)) {
      newErrors.email = 'Некорректный формат email'
    }

    // Validate phone
    if (!form.phone.trim()) {
      newErrors.phone = 'Введите телефон'
    } else if (!validatePhone(form.phone)) {
      newErrors.phone = 'Некорректный номер телефона'
    }

    // Validate password (optional, but if provided must be valid)
    const passwordError = getPasswordError(form.password)
    if (passwordError) {
      newErrors.password = passwordError
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    // if nothing changed, just exit edit mode without sending request
    if (!isDirty) {
      setEditing(false)
      return
    }

    setSaving(true)
    setError(null)
    try {
      const updates = {}
      if (form.firstName !== original.firstName) updates.firstName = form.firstName
      if (form.lastName !== original.lastName) updates.lastName = form.lastName
      if (form.email !== original.email) updates.email = form.email
      if (form.phone !== original.phone) updates.phone = form.phone
      if (form.password && form.password.length > 0) updates.password = form.password

      const result = await requestsService.updateUser(userId, updates)
      if (result.success) {
        setUserData(result.user)
        setSuccess('Изменения сохранены')
        setEditing(false)
        setForm({
          firstName: result.user.firstName || '',
          lastName: result.user.lastName || '',
          email: result.user.email || '',
          phone: result.user.phone || '',
          password: ''
        })
        setErrors({})
        dispatch(setUser({ id: auth.id, role: auth.role, token: auth.token }))
      } else {
        setError('Ошибка при сохранении')
      }
    } catch {
      setError('Ошибка при сохранении')
    } finally {
      setSaving(false)
    }
  }

  if (!userId) {
    return <div className="profile">Пожалуйста, войдите в аккаунт</div>
  }


  // ...useEffect для открытия модалки logout уже есть выше, этот блок удалён...

  return (
    <div className="profile">
      <div className="profile__container">
        <aside className="profile__aside">
          <button className={`profile__tab ${activeTab === 'info' ? 'profile__tab--active' : ''}`} onClick={() => setActiveTab('info')}>Информация</button>
          <button className={`profile__tab ${activeTab === 'bookings' ? 'profile__tab--active' : ''}`} onClick={() => setActiveTab('bookings')}>Брони</button>
          <button className={`profile__tab ${activeTab === 'logout' ? 'profile__tab--active' : ''}`} onClick={() => setLogoutModalOpen(true)}>Выйти</button>
        </aside>

        <section className="profile__content">
          {loading && <div>Загрузка...</div>}
          {error && <div className="profile__error">{error}</div>}

          {!loading && user && activeTab === 'info' && (
            <div className="profile__info">
              <h2>Личная информация</h2>
              <div className="profile__row">
                <label>Роль:</label>
                <div className="profile__value">{user.role}</div>
              </div>

              {!editing ? (
                <div className="profile__view">
                  <div className="profile__row">
                    <label htmlFor="profile-firstName">Имя:</label>
                    <div className="profile__value">{user.firstName}</div>
                  </div>
                  <div className="profile__row">
                    <label htmlFor="profile-lastName">Фамилия:</label>
                    <div className="profile__value">{user.lastName}</div>
                  </div>
                  <div className="profile__row">
                    <label htmlFor="profile-email">Email:</label>
                    <div className="profile__value">{user.email}</div>
                  </div>
                  <div className="profile__row">
                    <label htmlFor="profile-password">Пароль:</label>
                    <div className="profile__value">*******</div>
                  </div>
                  <div className="profile__row">
                    <label htmlFor="profile-phone">Телефон:</label>
                    <div className="profile__value">{user.phone}</div>
                  </div>

                  <div className="profile__actions">
                    <button className="profile__save" onClick={() => { setEditing(true); setForm({ firstName: user.firstName || '', lastName: user.lastName || '', email: user.email || '', phone: user.phone || '', password: '' }); setErrors({}); }}>{'Изменить данные'}</button>
                  </div>
                </div>
              ) : (
                <div className="profile__form">
                  <div className="profile__form-group">
                    <label htmlFor="profile-firstName">Имя</label>
                    <input 
                      id="profile-firstName"
                      name="firstName" 
                      autoComplete="off"
                      value={form.firstName} 
                      onChange={handleChange}
                      className={errors.firstName ? 'profile__input--error' : ''}
                    />
                    {errors.firstName && <span className="profile__error-text">{errors.firstName}</span>}
                  </div>
                  <div className="profile__form-group">
                    <label htmlFor="profile-lastName">Фамилия</label>
                    <input 
                      id="profile-lastName"
                      name="lastName" 
                      autoComplete="off"
                      value={form.lastName} 
                      onChange={handleChange}
                      className={errors.lastName ? 'profile__input--error' : ''}
                    />
                    {errors.lastName && <span className="profile__error-text">{errors.lastName}</span>}
                  </div>

                  <div className="profile__form-group">
                    <label htmlFor="profile-email">Email</label>
                    <input 
                      id="profile-email"
                      name="email" 
                      autoComplete="off"
                      value={form.email} 
                      onChange={handleChange}
                      className={errors.email ? 'profile__input--error' : ''}
                    />
                    {errors.email && <span className="profile__error-text">{errors.email}</span>}
                  </div>

                  <div className="profile__form-group">
                    <div className="profile__password-group">
                      <label htmlFor="profile-password">Пароль</label>
                      <div className="profile__password-wrapper">
                        <input 
                          id="profile-password"
                          name="password" 
                          autoComplete="off"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="Оставьте пустым чтобы сохранить текущий пароль" 
                          value={form.password} 
                          onChange={handleChange}
                          className={errors.password ? 'profile__input--error' : ''}
                        />
                        <button
                          type="button"
                          className="profile__password-toggle"
                          onClick={() => setShowPassword(!showPassword)}
                          tabIndex={-1}
                        >
                          {showPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
                        </button>
                      </div>
                      <span className="profile__password-hint">Оставьте пустым, чтобы сохранить текущий пароль</span>
                    </div>
                    {errors.password && <span className="profile__error-text">{errors.password}</span>}
                  </div>

                  <div className="profile__form-group">
                    <label htmlFor="profile-phone">Телефон</label>
                    <IMaskInput
                      id="profile-phone"
                      name="phone"
                      autoComplete="off"
                      mask={'+{7} (000) 000 00 00'}
                      value={form.phone}
                      onAccept={(value) => handleChange({ target: { name: 'phone', value } })}
                      className={errors.phone ? 'profile__input--error' : ''}
                    />
                    {errors.phone && <span className="profile__error-text">{errors.phone}</span>}
                  </div>

                  <div className="profile__actions">
                    <button className="profile__save" onClick={handleSave} disabled={saving}>{saving ? 'Сохранение...' : 'Сохранить изменения'}</button>
                    <button className="profile__cancel" onClick={() => {
                      setEditing(false);
                      setForm({ firstName: user.firstName || '', lastName: user.lastName || '', email: user.email || '', phone: user.phone || '', password: '' });
                      setError('');
                      setSuccess('');
                      setErrors({});
                      setShowPassword(false);
                    }}>Отмена</button>
                  </div>
                  {success && <div className="profile__success">{success}</div>}
                </div>
              )}
            </div>
          )}

          {!loading && activeTab === 'bookings' && (
            <div className="profile__bookings">
              <h2>Мои брони</h2>
              <div className="profile__table-wrap">
                <table className="profile__table">
                  <thead>
                    <tr>
                      <th onClick={() => handleSortClick('id')} onDoubleClick={handleSortDoubleClick}># {bookingsState.sortBy === 'id' ? (bookingsState.sortDir === 'asc' ? '↑' : '↓') : ''}</th>
                      <th onClick={() => handleSortClick('itemsCount')} onDoubleClick={handleSortDoubleClick}>Товары {bookingsState.sortBy === 'itemsCount' ? (bookingsState.sortDir === 'asc' ? '↑' : '↓') : ''}</th>
                      <th onClick={() => handleSortClick('createdAt')} onDoubleClick={handleSortDoubleClick}>Создано {bookingsState.sortBy === 'createdAt' ? (bookingsState.sortDir === 'asc' ? '↑' : '↓') : ''}</th>
                      <th onClick={() => handleSortClick('expiresAt')} onDoubleClick={handleSortDoubleClick}>Истекает {bookingsState.sortBy === 'expiresAt' ? (bookingsState.sortDir === 'asc' ? '↑' : '↓') : ''}</th>
                      <th onClick={() => handleSortClick('status')} onDoubleClick={handleSortDoubleClick}>Статус {bookingsState.sortBy === 'status' ? (bookingsState.sortDir === 'asc' ? '↑' : '↓') : ''}</th>
                      <th onClick={() => handleSortClick('total')} onDoubleClick={handleSortDoubleClick}>Стоимость {bookingsState.sortBy === 'total' ? (bookingsState.sortDir === 'asc' ? '↑' : '↓') : ''}</th>
                      <th>Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookingsPageData.data.map((b) => {
                      // Считаем стоимость всей брони
                      const total = (b.items && b.items.length > 0)
                        ? b.items.reduce((sum, it) => {
                            const prod = products.find(p => p.id === it.productId || p.id === it.id);
                            return sum + (prod ? prod.price * it.quantity : 0);
                          }, 0)
                        : 0;
                      return (
                        <tr key={b.id}>
                          <td>{b.index}</td>
                          <td>
                            <ul className="profile__items-list">
                              {b.items && b.items.length > 0 ? b.items.map(it => (
                                <li key={it.id}><Link to={`/products/${it.productId}`}>{it.productName} x{it.quantity}</Link></li>
                              )) : <span className="profile__no-items">—</span>}
                            </ul>
                          </td>
                          <td>{new Date(b.createdAt).toLocaleDateString('ru-RU')}</td>
                          <td>{new Date(b.expiresAt).toLocaleDateString('ru-RU')}</td>
                          <td>{b.status}</td>
                          <td>{total.toLocaleString('ru-RU')} ₽</td>
                          <td>
                            {
                              b.status != 'отменено' &&
                              <button className="profile__cancel-btn" onClick={() => openCancelModal(b.id, b.index)} disabled={b.status === 'отменено'}>Отменить</button>
                            }
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
              <div className="profile__pagination">
                <label htmlFor="bookings-limit">Показывать по:</label>
                <select
                  className="profile__pagination-limit"
                  id="bookings-limit"
                  value={bookingsState.limit}
                  onChange={e => { dispatchStore(setPage(1)); dispatchStore(setLimit(Number(e.target.value))); }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>
                <button className="profile__pagination-btn" onClick={() => dispatchStore(setPage(Math.max(1, bookingsState.page - 1)))} disabled={bookingsState.page <= 1}>Назад</button>
                <span>
                  Страница
                  <input
                    className="profile__pagination-input"
                    type="number"
                    min={1}
                    max={Math.max(1, Math.ceil((bookingsState.total || bookingsPageData.total) / bookingsState.limit))}
                    value={bookingsState.page}
                    onChange={e => {
                      let val = Number(e.target.value);
                      if (!val || val < 1) val = 1;
                      if (val > Math.ceil((bookingsState.total || bookingsPageData.total) / bookingsState.limit)) val = Math.ceil((bookingsState.total || bookingsPageData.total) / bookingsState.limit);
                      dispatchStore(setPage(val));
                    }}
                  />
                  из {Math.max(1, Math.ceil((bookingsState.total || bookingsPageData.total) / bookingsState.limit))}
                </span>
                <button className="profile__pagination-btn" onClick={() => dispatchStore(setPage(bookingsState.page + 1))} disabled={bookingsState.page >= Math.ceil((bookingsState.total || bookingsPageData.total) / bookingsState.limit)}>Вперёд</button>
              </div>
            </div>
          )}

          {/* Вкладка 'Выйти' не содержит отдельной кнопки, модалка открывается автоматически */}

          {cancelModalOpen && (
            <div className="profile__modal-backdrop">
              <div className="profile__modal">
                <div>Вы уверены, что хотите отменить бронирование #{modalBookingIndex}?</div>
                <div className="profile__modal-actions">
                  <button className='profile__modal-btn profile__modal-btn--keep' onClick={closeCancelModal}>Нет</button>
                  <button className="profile__modal-btn profile__modal-btn--cancel" onClick={confirmCancel}>Отменить</button>
                </div>
              </div>
            </div>
          )}

          {logoutModalOpen && (
            <div className="profile__modal-backdrop">
              <div className="profile__modal">
                <div className="profile__modal-title">Вы точно хотите выйти с аккаунта?</div>
                <div className="profile__modal-actions">
                  <button className="profile__modal-btn profile__modal-btn--keep" onClick={() => { setLogoutModalOpen(false);}}>Нет</button>
                  <button className="profile__modal-btn profile__modal-btn--cancel" onClick={handleLogout}>Выйти</button>
                </div>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default Profile
