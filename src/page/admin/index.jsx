import React, { useState, useEffect } from 'react'
import './style.scss'
import { useAppSelector } from '../../store/hooks'
import { useAppDispatch } from '../../store/hooks'
import { useSelector } from 'react-redux'
import { setPage, setLimit, setTotal, setSort } from '../../store/bookingsSlice'
import { useNavigate } from 'react-router'
import { requestsService } from '../../api/mockapi'
import { Link } from 'react-router'

const formatPhoneInput = (value) => {
  const cleaned = value.replace(/\D/g, '')
  if (cleaned.length <= 2) return cleaned
  if (cleaned.length <= 5) return `+${cleaned.slice(0, 1)} (${cleaned.slice(1, 2)}) ${cleaned.slice(2)}`
  if (cleaned.length <= 8) return `+${cleaned.slice(0, 1)} (${cleaned.slice(1, 3)}) ${cleaned.slice(3, 5)}-${cleaned.slice(5)}`
  return `+${cleaned.slice(0, 1)} (${cleaned.slice(1, 3)}) ${cleaned.slice(3, 5)}-${cleaned.slice(5, 7)}-${cleaned.slice(7, 11)}`
}

const AdminPanel = () => {
  const navigate = useNavigate()
  const auth = useAppSelector(s => s.user)
  const userId = auth?.id
  const userRole = auth?.role
  // Проверка прав доступа
  const isAdmin = userRole === 'Администратор'
  const isManager = userRole === 'Менеджер'
  const hasAccess = isAdmin || isManager

  /* Bookings table (pagination + limit) */
  const bookingsState = useSelector(s => s.bookingsTable)
  const dispatchStore = useAppDispatch()
  const [bookingsPageData, setBookingsPageData] = useState({ data: [], total: 0 })
  const [activeTab, setActiveTab] = useState(isAdmin ? 'users' : 'products')


  useEffect(() => {
    if (activeTab !== 'bookings') return
    let mounted = true
    const fetchBookings = async () => {
      try {
        const params = {
          page: bookingsState.page,
          limit: bookingsState.limit,
          sortBy: bookingsState.sortBy,
          sortDir: bookingsState.sortDir
        }
        const resp = await requestsService.getBookings(params)
        if (!mounted) return
        setBookingsPageData({ data: resp.data || [], total: resp.total || 0 })
        dispatchStore(setTotal(resp.total || 0))
      } catch {
        // ignore
      }
    }
    fetchBookings()
    return () => { mounted = false }
  }, [activeTab, bookingsState.page, bookingsState.limit, bookingsState.sortBy, bookingsState.sortDir, dispatchStore])

  
  const [users, setUsers] = useState([])
  const [usersPage, setUsersPage] = useState(1)
  const [usersLimit, setUsersLimit] = useState(5)
  const [loading, setLoading] = useState(false)
  // Categories state (visible to manager and admin)
  const [categories, setCategories] = useState([])
  const [categoriesPage, setCategoriesPage] = useState(1)
  const [categoriesLimit, setCategoriesLimit] = useState(5)
  const [categoryAddModal, setCategoryAddModal] = useState(false)
  const [categoryAddForm, setCategoryAddForm] = useState({ name: '', description: '', parentId: '' })
  const [categoryAddErrors, setCategoryAddErrors] = useState({})
  const [deleteModal, setDeleteModal] = useState({ open: false, id: null })
  const [categoryDeleteModal, setCategoryDeleteModal] = useState({ open: false, id: null })
  const [_editingCategoryId, setEditingCategoryId] = useState(null)
  const [categoryEditForm, setCategoryEditForm] = useState({})
  const [_categoryEditErrors, setCategoryEditErrors] = useState({})
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({})
  const [_editErrors, setEditErrors] = useState({})
  const [_saveModal, _setSaveModal] = useState({ open: false, id: null })
  const [toast, setToast] = useState({ show: false, message: '' })
  const [sortBy, setSortBy] = useState('id')
  const [sortDir, setSortDir] = useState('asc')
  const [categoriesSortBy, setCategoriesSortBy] = useState('id')
  const [categoriesSortDir, setCategoriesSortDir] = useState('asc')
  // Products state (admin)
  const [productsPageData, setProductsPageData] = useState({ data: [], total: 0 })
  const [productsPage, setProductsPage] = useState(1)
  const [productsLimit, setProductsLimit] = useState(5)
  const [productsSortBy, setProductsSortBy] = useState('id')
  const [productsSortDir, setProductsSortDir] = useState('asc')
  const [editingProductId, setEditingProductId] = useState(null)
  const [productEditForm, setProductEditForm] = useState({})
  const [_productEditErrors, _setProductEditErrors] = useState({})
  const [productDeleteModal, setProductDeleteModal] = useState({ open: false, id: null })
  const [productAddModal, setProductAddModal] = useState(false)
  const [productAddForm, setProductAddForm] = useState({ name: '', price: 0, available_quantity: 0, description: '', category: '' })
  const [productAddErrors, setProductAddErrors] = useState({})
  // Bookings edit/cancel state
  const [editingBookingId, setEditingBookingId] = useState(null)
  const [bookingEditForm, setBookingEditForm] = useState({ status: '' })
  const [bookingCancelModal, setBookingCancelModal] = useState({ open: false, id: null })
  useEffect(() => {
    if (!isAdmin) return
    let mounted = true
    const load = async () => {
      setLoading(true)
      try {
        const data = await requestsService.getAllUsers()
        if (!mounted) return
        setUsers(data || [])
        setUsersPage(1)
        setUsersLimit(5)
        // also load categories for admin/manager
        try {
          const cats = await requestsService.getCategories()
          if (!mounted) setCategories(cats || [])
          else setCategories(cats || [])
        } catch {
          // ignore
        }
      } catch {
        // ignore
      } finally {
        setLoading(false)
      }
    }
    load()
    return () => { mounted = false }
  }, [isAdmin])

  useEffect(() => {
    if (activeTab !== 'products') return
    let mounted = true
    const load = async () => {
      try {
        const params = { page: productsPage, limit: productsLimit, sortBy: productsSortBy, sortDir: productsSortDir }
        const resp = await requestsService.getProducts(params)
        if (!mounted) return
        setProductsPageData({ data: resp.data || [], total: resp.total || 0 })
      } catch {
        // ignore
      }
    }
    load()
    return () => { mounted = false }
  }, [activeTab, productsPage, productsLimit, productsSortBy, productsSortDir])

  

  if (!userId) {
    return <div className="admin-panel">Пожалуйста, войдите в аккаунт</div>
  }

  if (!hasAccess) {
    return (
      <div className="admin-panel">
        <div className="admin-error">
          <h2>Доступ запрещён</h2>
          <p>У вас нет прав для доступа к админ-панели</p>
          <button onClick={() => navigate('/')}>Вернуться на главную</button>
        </div>
      </div>
    )
  }

  const handleSort = (field) => {
    if (sortBy === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setSortBy(field)
      setSortDir('asc')
    }
  }

  const handleCategorySort = (field) => {
    if (categoriesSortBy === field) {
      setCategoriesSortDir(categoriesSortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setCategoriesSortBy(field)
      setCategoriesSortDir('asc')
    }
  }

  const getSortedUsers = () => {
    const sorted = [...users].sort((a, b) => {
      let aVal = a[sortBy]
      let bVal = b[sortBy]
      if (sortBy === 'createdAt') {
        aVal = new Date(aVal)
        bVal = new Date(bVal)
      }
      if (typeof aVal === 'string') aVal = aVal.toLowerCase()
      if (typeof bVal === 'string') bVal = bVal.toLowerCase()
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1
      return 0
    })
    return sorted
  }

  const openDelete = (id) => setDeleteModal({ open: true, id })
  const closeDelete = () => setDeleteModal({ open: false, id: null })

  const confirmDelete = async () => {
    const id = deleteModal.id
    if (!id) return
    const res = await requestsService.deleteUser(id)
    if (res?.success) {
      setUsers(prev => prev.filter(u => u.id !== id))
      setToast({ show: true, message: `Пользователь ${id} удалён` })
      setTimeout(() => setToast({ show: false, message: '' }), 3000)
    }
    closeDelete()
  }

  const startEdit = (user) => {
    setEditingId(user.id)
    setEditForm({
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      email: user.email || '',
      phone: user.phone || '',
      role: user.role || 'Пользователь'
    })
    setEditErrors({})
  }

  const cancelEdit = () => { setEditingId(null); setEditForm({}); setEditErrors({}) }

  const validateEmail = (email) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return regex.test(email)
  }

  const validatePhone = (phone) => {
    const cleaned = phone.replace(/\D/g, '')
    return cleaned.length >= 11
  }

  const saveEdit = async (id) => {
    const errors = {}
    if (!validateEmail(editForm.email)) errors.email = 'Некорректный email'
    if (!validatePhone(editForm.phone)) errors.phone = 'Телефон должен содержать минимум 11 цифр'
    if (Object.keys(errors).length > 0) {
      setEditErrors(errors)
      return
    }

    const updates = { ...editForm }
    // prevent editing of id, password, createdAt on backend
    const res = await requestsService.updateUser(id, updates)
    if (res?.success) {
      setUsers(prev => prev.map(u => u.id === id ? res.user : u))
      cancelEdit()
      setToast({ show: true, message: `Данные пользователя ${id} изменены` })
      setTimeout(() => setToast({ show: false, message: '' }), 3000)
    } else {
      // show generic error
      setEditErrors({ form: 'Ошибка при сохранении' })
    }
  }

  

  const handleBookingsSortClick = (col) => {
    dispatchStore(setSort(col))
    dispatchStore(setPage(1))
  }

  // Products helpers
  const handleProductSort = (field) => {
    if (productsSortBy === field) {
      setProductsSortDir(productsSortDir === 'asc' ? 'desc' : 'asc')
    } else {
      setProductsSortBy(field)
      setProductsSortDir('asc')
    }
    setProductsPage(1)
  }

  const startProductEdit = (p) => {
    setEditingProductId(p.id)
    setProductEditForm({
      name: p.name || '',
      price: p.price || 0,
      available_quantity: p.available_quantity || 0,
      description: p.description || '',
      category: p.category || []
    })
    _setProductEditErrors({})
  }

  const cancelProductEdit = () => { setEditingProductId(null); setProductEditForm({}); _setProductEditErrors({}) }

  const saveProductEdit = async (id) => {
    const payload = { ...productEditForm }
    // ensure numeric fields are numbers
    payload.price = Number(payload.price)
    payload.available_quantity = Number(payload.available_quantity)
    try {
      const res = await requestsService.updateProduct(id, payload)
      if (res?.success && res.product) {
        setProductsPageData(prev => ({ ...prev, data: prev.data.map(it => it.id === id ? res.product : it) }))
        setToast({ show: true, message: `Товар ${id} обновлён` })
      } else {
        setProductsPageData(prev => ({ ...prev, data: prev.data.map(it => it.id === id ? ({ ...it, ...payload }) : it) }))
        setToast({ show: true, message: `Товар ${id} обновлён (локально)` })
      }
      cancelProductEdit()
      setTimeout(() => setToast({ show: false, message: '' }), 3000)
    } catch {
      setProductsPageData(prev => ({ ...prev, data: prev.data.map(it => it.id === id ? ({ ...it, ...payload }) : it) }))
      cancelProductEdit()
      setToast({ show: true, message: `Товар ${id} обновлён (локально)` })
      setTimeout(() => setToast({ show: false, message: '' }), 3000)
    }
  }

  const openProductDelete = (id) => setProductDeleteModal({ open: true, id })
  const closeProductDelete = () => setProductDeleteModal({ open: false, id: null })
  const confirmProductDelete = async () => {
    const id = productDeleteModal.id
    if (!id) return
    try {
      const res = await requestsService.deleteProduct(id)
      if (res?.success) {
        setProductsPageData(prev => ({ ...prev, data: prev.data.filter(p => p.id !== id), total: Math.max(0, (prev.total || 1) - 1) }))
        setToast({ show: true, message: `Товар ${id} удалён` })
      } else {
        setProductsPageData(prev => ({ ...prev, data: prev.data.filter(p => p.id !== id) }))
        setToast({ show: true, message: `Товар ${id} удалён (локально)` })
      }
    } catch {
      setProductsPageData(prev => ({ ...prev, data: prev.data.filter(p => p.id !== id) }))
      setToast({ show: true, message: `Товар ${id} удалён (локально)` })
    }
    closeProductDelete()
    setTimeout(() => setToast({ show: false, message: '' }), 3000)
  }

  // Categories helpers (client-side edit/delete)
  const _startCategoryEdit = (cat) => {
    setEditingCategoryId(cat.id)
    setCategoryEditForm({
      name: cat.name || '',
      description: cat.description || '',
      parentId: cat.parentId ?? '',
      icon: cat.icon || ''
    })
    setCategoryEditErrors({})
  }

  const _cancelCategoryEdit = () => { setEditingCategoryId(null); setCategoryEditForm({}); setCategoryEditErrors({}) }

  const _saveCategoryEdit = (id) => {
    const errors = {}
    if (!categoryEditForm.name || categoryEditForm.name.trim().length === 0) errors.name = 'Введите название'
    if (Object.keys(errors).length > 0) {
      setCategoryEditErrors(errors)
      return
    }
    const updated = {
      id,
      name: categoryEditForm.name,
      description: categoryEditForm.description,
      parentId: categoryEditForm.parentId === '' ? null : Number(categoryEditForm.parentId),
      icon: categoryEditForm.icon || '/dataImg/noimagebig.png'
    }
    setCategories(prev => prev.map(c => c.id === id ? updated : c))
    _cancelCategoryEdit()
    setToast({ show: true, message: `Категория ${id} обновлена` })
    setTimeout(() => setToast({ show: false, message: '' }), 3000)
  }

  const _openCategoryDelete = (id) => setCategoryDeleteModal({ open: true, id })
  const _closeCategoryDelete = () => setCategoryDeleteModal({ open: false, id: null })
  const _confirmCategoryDelete = () => {
    const id = categoryDeleteModal.id
    if (!id) return
    setCategories(prev => prev.filter(c => c.id !== id))
    _closeCategoryDelete()
    setToast({ show: true, message: `Категория ${id} удалена` })
    setTimeout(() => setToast({ show: false, message: '' }), 3000)
  }

  

  const sortedUsers = getSortedUsers()
  const usersTotal = sortedUsers.length
  const pagedUsers = sortedUsers.slice((usersPage - 1) * usersLimit, (usersPage - 1) * usersLimit + usersLimit)
  const getSortIndicator = (field) => {
    if (sortBy !== field) return ''
    return sortDir === 'asc' ? ' ↑' : ' ↓'
  }

  const getCatSortIndicator = (field) => {
    if (categoriesSortBy !== field) return ''
    return categoriesSortDir === 'asc' ? ' ↑' : ' ↓'
  }

  const getSortedCategories = () => {
    const arr = [...(categories || [])]
    arr.sort((a, b) => {
      let aVal = a[categoriesSortBy]
      let bVal = b[categoriesSortBy]
      if (categoriesSortBy === 'id' || categoriesSortBy === 'parentId') {
        aVal = aVal ?? 0
        bVal = bVal ?? 0
      }
      if (typeof aVal === 'string') aVal = aVal.toLowerCase()
      if (typeof bVal === 'string') bVal = bVal.toLowerCase()
      if (aVal < bVal) return categoriesSortDir === 'asc' ? -1 : 1
      if (aVal > bVal) return categoriesSortDir === 'asc' ? 1 : -1
      return 0
    })
    return arr
  }
  const sortedCategories = getSortedCategories()

  return (
    <div className="admin-panel">
      <div className="admin-container">
        <aside className="admin-sidebar">
          <h2 className="admin-title">Админ-панель</h2>
          
          {/* Админ видит все вкладки */}
          {isAdmin && (
            <>
              <button
                className={`admin-tab ${activeTab === 'users' ? 'admin-tab--active' : ''}`}
                onClick={() => setActiveTab('users')}
              >
                Пользователи
              </button>
            </>
          )}

            {/* Менеджер и админ видят категории */}
            {hasAccess && (
              <button
                className={`admin-tab ${activeTab === 'categories' ? 'admin-tab--active' : ''}`}
                onClick={() => setActiveTab('categories')}
              >
                Категории
              </button>
            )}

          {/* Все (админ и менеджер) видят эти вкладки */}
          <button
            className={`admin-tab ${activeTab === 'products' ? 'admin-tab--active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            Товары
          </button>

          <button
            className={`admin-tab ${activeTab === 'bookings' ? 'admin-tab--active' : ''}`}
            onClick={() => setActiveTab('bookings')}
          >
            Брони
          </button>
        </aside>

        <section className="admin-content">
          {/* Вкладка "Пользователи" (только для админов) */}
          {activeTab === 'users' && isAdmin && (
            <div className="admin-users">
              <h2>Управление пользователями</h2>
              {loading ? (
                <div>Загрузка...</div>
              ) : (
                <>
                {/* pagination controls moved after the table to match profile layout */}

                <div className="admin-users-table">
                  <table>
                    <thead>
                      <tr>
                        <th onClick={() => handleSort('id')} style={{ cursor: 'pointer' }}>id{getSortIndicator('id')}</th>
                        <th onClick={() => handleSort('firstName')} style={{ cursor: 'pointer' }}>Имя{getSortIndicator('firstName')}</th>
                        <th onClick={() => handleSort('email')} style={{ cursor: 'pointer' }}>Email{getSortIndicator('email')}</th>
                        <th onClick={() => handleSort('phone')} style={{ cursor: 'pointer' }}>Телефон{getSortIndicator('phone')}</th>
                        <th onClick={() => handleSort('role')} style={{ cursor: 'pointer' }}>Роль{getSortIndicator('role')}</th>
                        <th onClick={() => handleSort('createdAt')} style={{ cursor: 'pointer' }}>Создан{getSortIndicator('createdAt')}</th>
                        <th>Действия</th>
                      </tr>
                    </thead>
                    <tbody>
                      {pagedUsers.map(u => (
                        <tr key={u.id}>
                          <td>{u.id}</td>
                          <td>
                            {editingId === u.id ? (
                              <>
                                <input value={editForm.firstName} onChange={e => setEditForm(prev=>({...prev, firstName: e.target.value}))} placeholder="Имя" className="admin-edit-input" />
                                <input value={editForm.lastName} onChange={e => setEditForm(prev=>({...prev, lastName: e.target.value}))} placeholder="Фамилия" className="admin-edit-input" />
                              </>
                            ) : (
                                <>
                                    {u.firstName} {u.lastName}
                                </>
                            )}
                          </td>
                          <td>
                            {editingId === u.id ? (
                              <>
                                <input value={editForm.email} onChange={e => setEditForm(prev=>({...prev, email: e.target.value}))} placeholder="Email" className={`admin-edit-input ${_editErrors.email ? 'admin-edit-input--error' : ''}`} />
                                {_editErrors.email && <div className="admin-field-error">{_editErrors.email}</div>}
                              </>
                            ) : u.email}
                          </td>
                          <td>
                            {editingId === u.id ? (
                              <>
                                <input value={editForm.phone} onChange={e => setEditForm(prev=>({...prev, phone: formatPhoneInput(e.target.value)}))} placeholder="+7 (9XX) XX-XX-XXXX" className={`admin-edit-input ${_editErrors.phone ? 'admin-edit-input--error' : ''}`} />
                                {_editErrors.phone && <div className="admin-field-error">{_editErrors.phone}</div>}
                              </>
                            ) : u.phone}
                          </td>
                          <td>
                            {editingId === u.id ? (
                              <select value={editForm.role} onChange={e => setEditForm(prev=>({...prev, role: e.target.value}))} className="admin-edit-input">
                                <option>Пользователь</option>
                                <option>Менеджер</option>
                                <option>Администратор</option>
                              </select>
                            ) : u.role}
                          </td>
                          <td>{new Date(u.createdAt).toLocaleDateString('ru-RU')}</td>
                          <td className='admin__btns'>
                            {editingId === u.id ? (
                              <>
                                <button className="btn" onClick={() => saveEdit(u.id)}>Сохранить</button>
                                <button className="btn btn--secondary" onClick={cancelEdit}>Отмена</button>
                              </>
                            ) : (
                              <>
                                <button className="btn" onClick={() => startEdit(u)}>Изменить</button>
                                <button className="btn btn--danger" onClick={() => openDelete(u.id)}>Удалить</button>
                              </>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

              <div className="profile__pagination">
                <label htmlFor="users-limit">Показывать по:</label>
                <select
                  className="profile__pagination-limit"
                  id="users-limit"
                  value={usersLimit}
                  onChange={e => { setUsersPage(1); setUsersLimit(Number(e.target.value)); }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>

                <button className="profile__pagination-btn" onClick={() => setUsersPage(Math.max(1, usersPage - 1))} disabled={usersPage <= 1}>Назад</button>

                <span>
                  Страница
                  <input
                    className="profile__pagination-input"
                    type="number"
                    min={1}
                    max={Math.max(1, Math.ceil(usersTotal / usersLimit))}
                    value={usersPage}
                    onChange={e => {
                      let val = Number(e.target.value)
                      if (!val || val < 1) val = 1
                      const maxPage = Math.max(1, Math.ceil(usersTotal / usersLimit))
                      if (val > maxPage) val = maxPage
                      setUsersPage(val)
                    }}
                  />
                  из {Math.max(1, Math.ceil(usersTotal / usersLimit))}
                </span>

                <button className="profile__pagination-btn" onClick={() => setUsersPage(Math.min(Math.ceil(usersTotal / usersLimit) || 1, usersPage + 1))} disabled={usersPage >= Math.ceil(usersTotal / usersLimit)}>Вперёд</button>
              </div>
                </>
              )}

              {deleteModal.open && (
                <div className="admin-modal-overlay">
                  <div className="admin-modal">
                    <div className="admin-modal__text">Удалить пользователя {deleteModal.id}?</div>
                    <div className="admin-modal__actions">
                      <button className="btn" onClick={closeDelete}>Нет</button>
                      <button className="btn btn--danger" onClick={confirmDelete}>Да</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Вкладка "Товары" */}
          {activeTab === 'products' && (
            <div className="admin-products">
              <h2>Управление товарами</h2>
              <div style={{ marginBottom: 12 }}>
                <button className="btn" onClick={() => setProductAddModal(true)}>Добавить товар</button>
              </div>
              <div className="admin-users-table admin-products-table">
                <table>
                  <thead>
                    <tr>
                      <th onClick={() => handleProductSort('id')} style={{ cursor: 'pointer' }}>id{productsSortBy === 'id' ? (productsSortDir === 'asc' ? ' ↑' : ' ↓') : ''}</th>
                      <th onClick={() => handleProductSort('name')} style={{ cursor: 'pointer' }}>Название{productsSortBy === 'name' ? (productsSortDir === 'asc' ? ' ↑' : ' ↓') : ''}</th>
                      <th onClick={() => handleProductSort('price')} style={{ cursor: 'pointer' }}>Цена{productsSortBy === 'price' ? (productsSortDir === 'asc' ? ' ↑' : ' ↓') : ''}</th>
                      <th onClick={() => handleProductSort('available_quantity')} style={{ cursor: 'pointer' }}>В наличии{productsSortBy === 'available_quantity' ? (productsSortDir === 'asc' ? ' ↑' : ' ↓') : ''}</th>
                      <th onClick={() => handleProductSort('category')} style={{ cursor: 'pointer' }}>Категория{productsSortBy === 'category' ? (productsSortDir === 'asc' ? ' ↑' : ' ↓') : ''}</th>
                      <th>Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {productsPageData.data.map(p => (
                      <tr key={p.id}>
                        <td>{p.id}</td>
                        <td>
                          {editingProductId === p.id ? (
                            <input value={productEditForm.name ?? ''} onChange={e => setProductEditForm(prev => ({ ...prev, name: e.target.value }))} className="admin-edit-input" />
                          ) : p.name}
                        </td>
                        <td>
                          {editingProductId === p.id ? (
                            <input type="number" value={productEditForm.price ?? 0} onChange={e => setProductEditForm(prev => ({ ...prev, price: e.target.value }))} className="admin-edit-input" />
                          ) : (p.price ? `${p.price} ₽` : '-')}
                        </td>
                        <td>
                          {editingProductId === p.id ? (
                            <input type="number" value={productEditForm.available_quantity ?? 0} onChange={e => setProductEditForm(prev => ({ ...prev, available_quantity: e.target.value }))} className="admin-edit-input" />
                          ) : (p.available_quantity != null ? p.available_quantity : '-')}
                        </td>
                        <td>
                          {editingProductId === p.id ? (
                            <select value={(productEditForm.category && productEditForm.category[0]) ?? ''} onChange={e => setProductEditForm(prev => ({ ...prev, category: e.target.value ? [Number(e.target.value)] : [] }))} className="admin-edit-input">
                              <option value="">-- нет --</option>
                              {categories.map(cat => (<option key={cat.id} value={cat.id}>{cat.name}</option>))}
                            </select>
                          ) : (
                            (Array.isArray(p.category) && p.category.length ? `#${p.category[0]}` : '-')
                          )}
                        </td>
                        <td className='admin__btns'>
                          {editingProductId === p.id ? (
                            <>
                              <button className="btn" onClick={() => saveProductEdit(p.id)}>Сохранить</button>
                              <button className="btn btn--secondary" onClick={cancelProductEdit}>Отмена</button>
                            </>
                          ) : (
                            <>
                              <button className="btn" onClick={() => startProductEdit(p)}>Изменить</button>
                              <button className="btn btn--danger" onClick={() => openProductDelete(p.id)}>Удалить</button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="profile__pagination" style={{ marginTop: 12 }}>
                <label htmlFor="products-limit">Показывать по:</label>
                <select
                  className="profile__pagination-limit"
                  id="products-limit"
                  value={productsLimit}
                  onChange={e => { setProductsPage(1); setProductsLimit(Number(e.target.value)); }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>

                <button className="profile__pagination-btn" onClick={() => setProductsPage(Math.max(1, productsPage - 1))} disabled={productsPage <= 1}>Назад</button>

                <span>
                  Страница
                  <input
                    className="profile__pagination-input"
                    type="number"
                    min={1}
                    max={Math.max(1, Math.ceil((productsPageData.total || 0) / productsLimit))}
                    value={productsPage}
                    onChange={e => {
                      let val = Number(e.target.value)
                      if (!val || val < 1) val = 1
                      const maxPage = Math.max(1, Math.ceil((productsPageData.total || 0) / productsLimit))
                      if (val > maxPage) val = maxPage
                      setProductsPage(val)
                    }}
                  />
                  из {Math.max(1, Math.ceil((productsPageData.total || 0) / productsLimit))}
                </span>

                <button className="profile__pagination-btn" onClick={() => setProductsPage(Math.min(Math.ceil((productsPageData.total || 0) / productsLimit) || 1, productsPage + 1))} disabled={productsPage >= Math.ceil((productsPageData.total || 0) / productsLimit)}>Вперёд</button>
              </div>

              {productDeleteModal.open && (
                <div className="admin-modal-overlay">
                  <div className="admin-modal">
                    <div className="admin-modal__text">Удалить товар {productDeleteModal.id}?</div>
                    <div className="admin-modal__actions">
                      <button className="btn" onClick={closeProductDelete}>Нет</button>
                      <button className="btn btn--danger" onClick={confirmProductDelete}>Да</button>
                    </div>
                  </div>
                </div>
              )}
              {/* Add product modal */}
              {productAddModal && (
                <div className="admin-modal-overlay">
                  <div className="admin-modal">
                    <h3>Добавить товар</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <label>
                        Название
                        <input placeholder="Название" value={productAddForm.name} onChange={e => setProductAddForm(prev => ({ ...prev, name: e.target.value }))} className={`admin-edit-input ${productAddErrors.name ? 'admin-edit-input--error' : ''}`} />
                      </label>
                      {productAddErrors.name && <div className="admin-field-error">{productAddErrors.name}</div>}

                      <label>
                        Описание
                        <input placeholder="Описание" value={productAddForm.description} onChange={e => setProductAddForm(prev => ({ ...prev, description: e.target.value }))} className={`admin-edit-input ${productAddErrors.description ? 'admin-edit-input--error' : ''}`} />
                      </label>
                      {productAddErrors.description && <div className="admin-field-error">{productAddErrors.description}</div>}

                      <label>
                        Цена
                        <input type="number" placeholder="Цена" value={productAddForm.price} onChange={e => setProductAddForm(prev => ({ ...prev, price: e.target.value }))} className={`admin-edit-input ${productAddErrors.price ? 'admin-edit-input--error' : ''}`} />
                      </label>
                      {productAddErrors.price && <div className="admin-field-error">{productAddErrors.price}</div>}

                      <label>
                        В наличии
                        <input type="number" placeholder="В наличии" value={productAddForm.available_quantity} onChange={e => setProductAddForm(prev => ({ ...prev, available_quantity: e.target.value }))} className={`admin-edit-input ${productAddErrors.available_quantity ? 'admin-edit-input--error' : ''}`} />
                      </label>
                      {productAddErrors.available_quantity && <div className="admin-field-error">{productAddErrors.available_quantity}</div>}

                      <label>
                        Категория
                        <select value={productAddForm.category} onChange={e => setProductAddForm(prev => ({ ...prev, category: e.target.value }))} className={`admin-edit-input ${productAddErrors.category ? 'admin-edit-input--error' : ''}`}>
                          <option value="">-- нет категории --</option>
                          {categories.map(cat => (<option key={cat.id} value={cat.id}>{cat.name}</option>))}
                        </select>
                      </label>
                      {productAddErrors.category && <div className="admin-field-error">{productAddErrors.category}</div>}
                    </div>
                    <div className="admin-modal__actions" style={{ marginTop: 12 }}>
                      <button className="btn btn--secondary" onClick={() => { setProductAddModal(false); setProductAddForm({ name: '', price: 0, available_quantity: 0, description: '', category: '' }); setProductAddErrors({}) }}>Отмена</button>
                      <button className="btn" onClick={async () => {
                        // client-side validation
                        const errors = {}
                        if (!productAddForm.name || productAddForm.name.trim().length === 0) errors.name = 'Введите название товара'
                        if (productAddForm.price === '' || isNaN(Number(productAddForm.price)) || Number(productAddForm.price) < 0) errors.price = 'Цена должна быть числом >= 0'
                        if (productAddForm.available_quantity === '' || isNaN(Number(productAddForm.available_quantity)) || Number(productAddForm.available_quantity) < 0 || !Number.isInteger(Number(productAddForm.available_quantity))) errors.available_quantity = 'Количество должно быть целым >= 0'
                        if (Object.keys(errors).length > 0) { setProductAddErrors(errors); return }
                        setProductAddErrors({})

                        const payload = {
                          name: productAddForm.name,
                          description: productAddForm.description || '',
                          price: Number(productAddForm.price) || 0,
                          available_quantity: Number(productAddForm.available_quantity) || 0,
                          category: productAddForm.category ? [Number(productAddForm.category)] : [],
                          icon: '/dataImg/noimagebig.png'
                        }
                        try {
                          const res = await requestsService.createProduct(payload)
                          if (res?.success && res.product) {
                            setProductsPageData(prev => ({ ...prev, data: [...prev.data, res.product], total: (prev.total || 0) + 1 }))
                            setToast({ show: true, message: `Товар ${res.product.id} создан` })
                          } else {
                            const newId = Math.max(0, ...productsPageData.data.map(p=>p.id)) + 1
                            const created = { id: newId, ...payload }
                            setProductsPageData(prev => ({ ...prev, data: [...prev.data, created], total: (prev.total || 0) + 1 }))
                            setToast({ show: true, message: `Товар ${created.id} создан (локально)` })
                          }
                        } catch {
                          const newId = Math.max(0, ...productsPageData.data.map(p=>p.id)) + 1
                          const created = { id: newId, ...payload }
                          setProductsPageData(prev => ({ ...prev, data: [...prev.data, created], total: (prev.total || 0) + 1 }))
                          setToast({ show: true, message: `Товар ${created.id} создан (локально)` })
                        }
                        setProductAddForm({ name: '', price: 0, available_quantity: 0, description: '', category: '' })
                        setProductAddModal(false)
                        setTimeout(() => setToast({ show: false, message: '' }), 3000)
                      }}>Сохранить</button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Вкладка "Категории" */}
          {activeTab === 'categories' && hasAccess && (
            <div className="admin-categories">
              <h2>Управление категориями</h2>
              <div style={{ marginBottom: 12 }}>
                <button className="btn" onClick={() => setCategoryAddModal(true)}>Добавить категорию</button>
              </div>
              <div className="admin-users-table admin-categories-table">
                <table>
                  <thead>
                    <tr>
                      <th onClick={() => handleCategorySort('id')} style={{ cursor: 'pointer' }}>id{getCatSortIndicator('id')}</th>
                      <th onClick={() => handleCategorySort('name')} style={{ cursor: 'pointer' }}>Название{getCatSortIndicator('name')}</th>
                      <th onClick={() => handleCategorySort('description')} style={{ cursor: 'pointer' }}>Описание{getCatSortIndicator('description')}</th>
                      <th onClick={() => handleCategorySort('parentId')} style={{ cursor: 'pointer' }}>Родитель{getCatSortIndicator('parentId')}</th>
                      <th>Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sortedCategories.slice((categoriesPage - 1) * categoriesLimit, (categoriesPage - 1) * categoriesLimit + categoriesLimit).map(c => (
                      <tr key={c.id}>
                        <td>{c.id}</td>
                        <td>
                          {_editingCategoryId === c.id ? (
                            <input value={categoryEditForm.name || ''} onChange={e => setCategoryEditForm(prev => ({ ...prev, name: e.target.value }))} className="admin-edit-input" />
                          ) : c.name}
                        </td>
                        <td>
                          {_editingCategoryId === c.id ? (
                            <input value={categoryEditForm.description || ''} onChange={e => setCategoryEditForm(prev => ({ ...prev, description: e.target.value }))} className="admin-edit-input" />
                          ) : (c.description || '-')}
                        </td>
                        <td>
                          {_editingCategoryId === c.id ? (
                            <select value={categoryEditForm.parentId ?? ''} onChange={e => setCategoryEditForm(prev => ({ ...prev, parentId: e.target.value }))} className="admin-edit-input">
                              <option value="">-- нет --</option>
                              {categories.filter(x => x.id !== c.id).map(x => (
                                <option key={x.id} value={x.id}>{x.name}</option>
                              ))}
                            </select>
                          ) : (c.parentId ? `#${c.parentId}` : '-')}
                        </td>
                        <td className='admin__btns'>
                          {_editingCategoryId === c.id ? (
                            <>
                              <button className="btn" onClick={() => _saveCategoryEdit(c.id)}>Сохранить</button>
                              <button className="btn btn--secondary" onClick={_cancelCategoryEdit}>Отмена</button>
                            </>
                          ) : (
                            <>
                              <button className="btn" onClick={() => _startCategoryEdit(c)}>Изменить</button>
                              <button className="btn btn--danger" onClick={() => _openCategoryDelete(c.id)}>Удалить</button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Add category modal */}
              {categoryAddModal && (
                <div className="admin-modal-overlay">
                  <div className="admin-modal">
                    <h3>Добавить категорию</h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <label>
                        Название
                        <input placeholder="Название" value={categoryAddForm.name} onChange={e => setCategoryAddForm(prev => ({ ...prev, name: e.target.value }))} className={`admin-edit-input ${categoryAddErrors.name ? 'admin-edit-input--error' : ''}`} />
                      </label>
                      {categoryAddErrors.name && <div className="admin-field-error">{categoryAddErrors.name}</div>}

                      <label>
                        Описание
                        <input placeholder="Описание" value={categoryAddForm.description} onChange={e => setCategoryAddForm(prev => ({ ...prev, description: e.target.value }))} className={`admin-edit-input ${categoryAddErrors.description ? 'admin-edit-input--error' : ''}`} />
                      </label>
                      {categoryAddErrors.description && <div className="admin-field-error">{categoryAddErrors.description}</div>}

                      <label>
                        Родитель
                        <select value={categoryAddForm.parentId} onChange={e => setCategoryAddForm(prev => ({ ...prev, parentId: e.target.value }))} className={`admin-edit-input ${categoryAddErrors.parentId ? 'admin-edit-input--error' : ''}`}>
                          <option value="">-- нет родителя --</option>
                          {categories.map(cat => (<option key={cat.id} value={cat.id}>{cat.name}</option>))}
                        </select>
                      </label>
                      {categoryAddErrors.parentId && <div className="admin-field-error">{categoryAddErrors.parentId}</div>}
                    </div>
                    <div className="admin-modal__actions" style={{ marginTop: 12 }}>
                      <button className="btn btn--secondary" onClick={() => { setCategoryAddModal(false); setCategoryAddForm({ name: '', description: '', parentId: '' }); setCategoryAddErrors({}) }}>Отмена</button>
                      <button className="btn" onClick={async () => {
                        const errors = {}
                        if (!categoryAddForm.name || categoryAddForm.name.trim().length === 0) errors.name = 'Введите название категории'
                        if (Object.keys(errors).length > 0) { setCategoryAddErrors(errors); return }
                        setCategoryAddErrors({})

                        const payload = {
                          name: categoryAddForm.name,
                          description: categoryAddForm.description || '',
                          parentId: categoryAddForm.parentId === '' ? null : Number(categoryAddForm.parentId),
                          icon: '/dataImg/noimagebig.png'
                        }
                        // try call API
                        try {
                          const res = await requestsService.createCategory(payload)
                          if (res?.success && res.category) {
                            setCategories(prev => [...prev, res.category])
                            setToast({ show: true, message: `Категория ${res.category.id} создана` })
                          } else {
                            // fallback to local insert
                            const newId = Math.max(0, ...categories.map(c=>c.id)) + 1
                            const created = { id: newId, ...payload }
                            setCategories(prev => [...prev, created])
                            setToast({ show: true, message: `Категория ${created.id} создана (локально)` })
                          }
                        } catch {
                          const newId = Math.max(0, ...categories.map(c=>c.id)) + 1
                          const created = { id: newId, ...payload }
                          setCategories(prev => [...prev, created])
                          setToast({ show: true, message: `Категория ${created.id} создана (локально)` })
                        }
                        setCategoryAddForm({ name: '', description: '', parentId: '' })
                        setCategoryAddModal(false)
                        setTimeout(() => setToast({ show: false, message: '' }), 3000)
                      }}>Сохранить</button>
                    </div>
                  </div>
                </div>
              )}

              <div className="profile__pagination" style={{ marginTop: 12 }}>
                <label htmlFor="categories-limit">Показывать по:</label>
                <select
                  className="profile__pagination-limit"
                  id="categories-limit"
                  value={categoriesLimit}
                  onChange={e => { setCategoriesPage(1); setCategoriesLimit(Number(e.target.value)); }}
                >
                  <option value={5}>5</option>
                  <option value={10}>10</option>
                  <option value={20}>20</option>
                </select>

                <button className="profile__pagination-btn" onClick={() => setCategoriesPage(Math.max(1, categoriesPage - 1))} disabled={categoriesPage <= 1}>Назад</button>

                <span>
                  Страница
                  <input
                    className="profile__pagination-input"
                    type="number"
                    min={1}
                    max={Math.max(1, Math.ceil((categories || []).length / categoriesLimit))}
                    value={categoriesPage}
                    onChange={e => {
                      let val = Number(e.target.value)
                      if (!val || val < 1) val = 1
                      const maxPage = Math.max(1, Math.ceil((categories || []).length / categoriesLimit))
                      if (val > maxPage) val = maxPage
                      setCategoriesPage(val)
                    }}
                  />
                  из {Math.max(1, Math.ceil((categories || []).length / categoriesLimit))}
                </span>

                <button className="profile__pagination-btn" onClick={() => setCategoriesPage(Math.min(Math.ceil((categories || []).length / categoriesLimit) || 1, categoriesPage + 1))} disabled={categoriesPage >= Math.ceil((categories || []).length / categoriesLimit)}>Вперёд</button>
              </div>

              {categoryDeleteModal.open && (
                <div className="admin-modal-overlay">
                  <div className="admin-modal">
                    <div className="admin-modal__text">Удалить категорию {categoryDeleteModal.id}?</div>
                    <div className="admin-modal__actions">
                      <button className="btn" onClick={_closeCategoryDelete}>Нет</button>
                      <button className="btn btn--danger" onClick={_confirmCategoryDelete}>Да</button>
                    </div>
                  </div>
                </div>
              )}
              
            </div>
          )}

          {/* Вкладка "Брони" */}
          {activeTab === 'bookings' && (
            <div className="admin-bookings">
              <h2>Управление бронями</h2>
              <div className="admin-users-table admin-bookings-table">
                <table>
                  <thead>
                    <tr>
                      <th onClick={() => handleBookingsSortClick('id')} style={{ cursor: 'pointer' }}>id</th>
                      <th onClick={() => handleBookingsSortClick('userId')} style={{ cursor: 'pointer' }}>Пользователь</th>
                      <th onClick={() => handleBookingsSortClick('guestPhone')} style={{ cursor: 'pointer' }}>Телефон</th>
                      <th onClick={() => handleBookingsSortClick('guestEmail')} style={{ cursor: 'pointer' }}>Email</th>
                      <th onClick={() => handleBookingsSortClick('total')} style={{ cursor: 'pointer' }}>Сумма</th>
                      <th onClick={() => handleBookingsSortClick('status')} style={{ cursor: 'pointer' }}>Статус</th>
                      <th onClick={() => handleBookingsSortClick('createdAt')} style={{ cursor: 'pointer' }}>Создан</th>
                      <th onClick={() => handleBookingsSortClick('expiresAt')} style={{ cursor: 'pointer' }}>Истекает</th>
                      <th>Действия</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookingsPageData.data.map(b => (
                      <tr key={b.id}>
                        <td>{b.id}</td>
                        <td>{b.userId ? `#${b.userId}` : (b.guestName || 'Гость')}</td>
                        <td>{b.guestPhone ? b.guestPhone : (b.userId ? '-' : '-')}</td>
                        <td>{b.guestEmail ? b.guestEmail : (b.userId ? '-' : '-')}</td>
                        <td>{b.total ? `${b.total} ₽` : '-'}</td>
                        <td>
                          {editingBookingId === b.id ? (
                            <select value={bookingEditForm.status} onChange={e => setBookingEditForm(prev => ({ ...prev, status: e.target.value }))} className="admin-edit-input">
                              <option value="в ожидании">в ожидании</option>
                              <option value="подтверждено">подтверждено</option>
                              <option value="отменено">отменено</option>
                              <option value="выдано">выдано</option>
                            </select>
                          ) : (
                            b.status
                          )}
                        </td>
                        <td>{b.createdAt ? new Date(b.createdAt).toLocaleDateString('ru-RU') : '-'}</td>
                        <td>{b.expiresAt ? new Date(b.expiresAt).toLocaleDateString('ru-RU') : '-'}</td>
                        <td className='admin__btns'>
                          {editingBookingId === b.id ? (
                            <>
                              <button className="btn" onClick={async () => {
                                // save status
                                const newStatus = bookingEditForm.status
                                try {
                                  const res = await requestsService.updateBooking(b.id, { status: newStatus })
                                  if (res?.success && res.booking) {
                                    setBookingsPageData(prev => ({ ...prev, data: prev.data.map(it => it.id === b.id ? res.booking : it) }))
                                    setToast({ show: true, message: `Бронь ${b.id} обновлена` })
                                  } else {
                                    setBookingsPageData(prev => ({ ...prev, data: prev.data.map(it => it.id === b.id ? ({ ...it, status: newStatus }) : it) }))
                                    setToast({ show: true, message: `Бронь ${b.id} обновлена (локально)` })
                                  }
                                } catch {
                                  setBookingsPageData(prev => ({ ...prev, data: prev.data.map(it => it.id === b.id ? ({ ...it, status: newStatus }) : it) }))
                                  setToast({ show: true, message: `Бронь ${b.id} обновлена (локально)` })
                                }
                                setEditingBookingId(null)
                                setTimeout(() => setToast({ show: false, message: '' }), 3000)
                              }}>Сохранить</button>
                              <button className="btn btn--secondary" onClick={() => { setEditingBookingId(null); setBookingEditForm({ status: '' }) }}>Отмена</button>
                            </>
                          ) : (
                            <>
                              <button className="btn" onClick={() => { setEditingBookingId(b.id); setBookingEditForm({ status: b.status || 'в ожидании' }) }}>Изменить</button>
                              <button className="btn btn--danger" onClick={() => setBookingCancelModal({ open: true, id: b.id })}>Отменить</button>
                            </>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="profile__pagination" style={{ marginTop: 12 }}>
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
                    max={Math.max(1, Math.ceil((bookingsPageData.total || 0) / bookingsState.limit))}
                    value={bookingsState.page}
                    onChange={e => {
                      let val = Number(e.target.value)
                      if (!val || val < 1) val = 1
                      const maxPage = Math.max(1, Math.ceil((bookingsPageData.total || 0) / bookingsState.limit))
                      if (val > maxPage) val = maxPage
                      dispatchStore(setPage(val))
                    }}
                  />
                  из {Math.max(1, Math.ceil((bookingsPageData.total || 0) / bookingsState.limit))}
                </span>

                <button className="profile__pagination-btn" onClick={() => dispatchStore(setPage(Math.min(Math.ceil((bookingsPageData.total || 0) / bookingsState.limit) || 1, bookingsState.page + 1)))} disabled={bookingsState.page >= Math.ceil((bookingsPageData.total || 0) / bookingsState.limit)}>Вперёд</button>
              </div>
            </div>
          )}
        </section>
      </div>
        {bookingCancelModal.open && (
          <div className="admin-modal-overlay">
            <div className="admin-modal">
              <div className="admin-modal__text">Отменить бронь {bookingCancelModal.id}?</div>
              <div className="admin-modal__actions">
                <button className="btn" onClick={() => setBookingCancelModal({ open: false, id: null })}>Нет</button>
                <button className="btn btn--danger" onClick={async () => {
                  const id = bookingCancelModal.id
                  if (!id) return
                  try {
                    const res = await requestsService.updateBooking(id, { status: 'отменено' })
                    if (res?.success && res.booking) {
                      setBookingsPageData(prev => ({ ...prev, data: prev.data.map(b => b.id === id ? res.booking : b) }))
                      setToast({ show: true, message: `Бронь ${id} отменена` })
                    } else {
                      setBookingsPageData(prev => ({ ...prev, data: prev.data.map(b => b.id === id ? ({ ...b, status: 'отменено' }) : b) }))
                      setToast({ show: true, message: `Бронь ${id} отменена (локально)` })
                    }
                  } catch {
                    setBookingsPageData(prev => ({ ...prev, data: prev.data.map(b => b.id === id ? ({ ...b, status: 'отменено' }) : b) }))
                    setToast({ show: true, message: `Бронь ${id} отменена (локально)` })
                  }
                  setBookingCancelModal({ open: false, id: null })
                  setTimeout(() => setToast({ show: false, message: '' }), 3000)
                }}>Да</button>
              </div>
            </div>
          </div>
        )}
        {toast.show && <div className="admin-toast">{toast.message}</div>}
    </div>
  )
}

export default AdminPanel
