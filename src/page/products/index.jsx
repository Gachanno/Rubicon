import React, { useEffect, useState } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import './style.scss'
import { requestsService } from '../../api/mockapi'
import BookingModal from '../../components/BookingModal'
import { useAppDispatch } from '../../store/hooks'
import { addToBooking } from '../../store/bookingSlice'

const Products = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  const [parentCategory, setParentCategory] = useState(null)
  const [modalOpen, setModalOpen] = useState(false)
  const [modalProduct, setModalProduct] = useState(null)
  const PAGE_SIZE = 12

  const categoryId = searchParams.get('categoryId') ? parseInt(searchParams.get('categoryId')) : null
  const sortBy = searchParams.get('sortBy') || 'id'
  const sortDir = searchParams.get('sortDir') || 'asc'
  const minPrice = searchParams.get('minPrice') ? parseInt(searchParams.get('minPrice')) : null
  const maxPrice = searchParams.get('maxPrice') ? parseInt(searchParams.get('maxPrice')) : null
  const inStockOnly = searchParams.get('inStockOnly') === 'true'
  const page = searchParams.get('page') ? parseInt(searchParams.get('page')) : 1

  const [priceMinInput, setPriceMinInput] = useState(minPrice ?? '')
  const [priceMaxInput, setPriceMaxInput] = useState(maxPrice ?? '')
  const [priceError, setPriceError] = useState('')


  // Fetch categories
  const { data: categories = [] } = useQuery({
    queryKey: ['categories'],
    queryFn: () => requestsService.getCategories()
  })

  // Fetch products with filters
  const outOfStockOnly = searchParams.get('outOfStockOnly') === 'true'

  const { data: productsData = {}, isLoading } = useQuery({
    queryKey: ['products', { categoryId, sortBy, sortDir, minPrice, maxPrice, inStockOnly, outOfStockOnly, page }],
    queryFn: () => requestsService.getProducts({
      categoryId,
      sortBy,
      sortDir,
      minPrice,
      maxPrice,
      inStockOnly,
      outOfStockOnly,
      page,
      limit: PAGE_SIZE
    })
  })

  useEffect(() => {
    if (categoryId && categories.length > 0) {
      const category = categories.find(c => c.id === categoryId)
      setParentCategory(category)
    }
  }, [categoryId, categories])

  // Keep local price inputs synched with URL params
  useEffect(() => {
    setPriceMinInput(minPrice ?? '')
    setPriceMaxInput(maxPrice ?? '')
  }, [minPrice, maxPrice])

  const applyPriceFilter = () => {
    const min = priceMinInput === '' ? null : Number(priceMinInput)
    const max = priceMaxInput === '' ? null : Number(priceMaxInput)

    if (min != null && max != null && !Number.isNaN(min) && !Number.isNaN(max) && min > max) {
      setPriceError('Минимальная цена не может быть больше максимальной')
      return
    }

    const params = new URLSearchParams(searchParams)
    if (min != null && !Number.isNaN(min)) params.set('minPrice', String(min))
    else params.delete('minPrice')
    if (max != null && !Number.isNaN(max)) params.set('maxPrice', String(max))
    else params.delete('maxPrice')
    params.set('page', '1')
    setPriceError('')
    navigate(`/products?${params.toString()}`)
  }

  const resetPriceFilter = () => {
    setPriceMinInput('')
    setPriceMaxInput('')
    setPriceError('')
    const params = new URLSearchParams(searchParams)
    params.delete('minPrice')
    params.delete('maxPrice')
    params.delete('inStockOnly')
    params.delete('outOfStockOnly')
    params.set('page', '1')
    navigate(`/products?${params.toString()}`)
  }

  if (isLoading) {
    return <div className="loading">Загрузка товаров...</div>
  }

  const products = productsData.data || []
  const total = productsData.total || 0
  const totalPages = Math.ceil(total / PAGE_SIZE)

  const pageTitle = parentCategory ? `${parentCategory.name}` : 'Все товары'

  const handleSort = (newSortBy) => {
    const newSortDir = (sortBy === newSortBy && sortDir === 'asc') ? 'desc' : 'asc'
    const params = new URLSearchParams(searchParams)
    params.set('sortBy', newSortBy)
    params.set('sortDir', newSortDir)
    params.set('page', '1')
    navigate(`/products?${params.toString()}`)
  }

  return (
    <div className="products-page">
      <div className="products-page__header">
        <h1 className="products-page__title">{pageTitle}</h1>
        <button 
          className="products-page__back-button"
          onClick={() => navigate('/catalog')}
        >
          ← К каталогу
        </button>
      </div>

      <div className="products-page__container">
        {/* Sidebar with filters */}
        <aside className="products-page__sidebar">
          <div className="filters">
            <h3 className="filters__title">Фильтры</h3>
            
            <div className="filter-group">
              <label className="filter-group__label">
                <span className="filter-group__checkbox">
                  <input
                    type="checkbox"
                    checked={inStockOnly}
                    onChange={(e) => {
                      const params = new URLSearchParams(searchParams)
                      if (e.target.checked) {
                        params.set('inStockOnly', 'true')
                        params.delete('outOfStockOnly')
                      } else {
                        params.delete('inStockOnly')
                      }
                      params.set('page', '1')
                      navigate(`/products?${params.toString()}`)
                    }}
                  />
                </span>
                <span className="label-text">Только в наличии</span>
              </label>
            </div>

            <div className="filter-group">
              <label className="filter-group__label">
                <span className="filter-group__checkbox">
                  <input
                    type="checkbox"
                    checked={outOfStockOnly}
                    onChange={(e) => {
                      const params = new URLSearchParams(searchParams)
                      if (e.target.checked) {
                        params.set('outOfStockOnly', 'true')
                        params.delete('inStockOnly')
                      } else {
                        params.delete('outOfStockOnly')
                      }
                      params.set('page', '1')
                      navigate(`/products?${params.toString()}`)
                    }}
                  />
                </span>
                <span className="label-text">Только нет в наличии</span>
              </label>
            </div>

            <div className="filter-group">
              <label className="filter-group__label">Цена (₽):</label>
              <form
                className="price-form"
                onSubmit={(e) => { e.preventDefault(); applyPriceFilter() }}
              >
                <div className={`price-inputs ${priceError ? 'has-error' : ''}`}>
                  <input
                    type="number"
                    placeholder="Мин"
                    value={priceMinInput}
                    onChange={(e) => { setPriceMinInput(e.target.value); if (priceError) setPriceError('') }}
                  />
                  <input
                    type="number"
                    placeholder="Макс"
                    value={priceMaxInput}
                    onChange={(e) => { setPriceMaxInput(e.target.value); if (priceError) setPriceError('') }}
                  />
                </div>

                {priceError && <div className="price-error" role="alert">{priceError}</div>}

                <div className="filter-actions">
                  <button type="button" className="btn-secondary" onClick={resetPriceFilter}>Сбросить</button>
                  <button type="submit" className="btn-primary">Применить</button>
                </div>
              </form>
            </div>

            <div className="filter-group">
              <label className="filter-group__label">Сортировка:</label>
              <div className="sort-buttons">
                <button 
                  className={`sort-btn ${sortBy === 'name' ? 'active' : ''}`}
                  onClick={() => handleSort('name')}
                >
                  По названию {sortBy === 'name' && (sortDir === 'asc' ? '↑' : '↓')}
                </button>
                <button 
                  className={`sort-btn ${sortBy === 'price' ? 'active' : ''}`}
                  onClick={() => handleSort('price')}
                >
                  По цене {sortBy === 'price' && (sortDir === 'asc' ? '↑' : '↓')}
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="products-page__main">
          {products.length > 0 ? (
            <>
              <div className="products-grid">
                {products.map(product => (
                  <Link key={product.id} to={`/products/${product.id}`} className="product-card__link">
                    <article className="product-card">
                      <div className="product-card__image-wrapper">
                        <img src={product.image} alt={product.name} className="product-card__image" />
                        {product.available_quantity === 0 && (
                          <div className="product-card__badge">Нет в наличии</div>
                        )}
                      </div>

                      <h3 className="product-card__name">{product.name}</h3>
                      <p className="product-card__description">{product.description}</p>

                      <div className="product-card__actions">
                        <div className="product-card__price">{product.price} ₽</div>
                        <button
                          className="product-card__button"
                          disabled={product.available_quantity === 0}
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setModalProduct(product); setModalOpen(true); }}
                        >
                          {product.available_quantity > 0 ? 'Забронировать' : 'Нет в наличии'}
                        </button>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="pagination">
                  <button 
                    className="pagination__button"
                    onClick={() => {
                      const params = new URLSearchParams(searchParams)
                      params.set('page', Math.max(1, page - 1).toString())
                      navigate(`/products?${params.toString()}`)
                    }}
                    disabled={page === 1}
                  >
                    ← Предыдущая
                  </button>
                  
                  <span className="pagination__info">
                    Страница {page} из {totalPages}
                  </span>

                  <button 
                    className="pagination__button"
                    onClick={() => {
                      const params = new URLSearchParams(searchParams)
                      params.set('page', Math.min(totalPages, page + 1).toString())
                      navigate(`/products?${params.toString()}`)
                    }}
                    disabled={page === totalPages}
                  >
                    Следующая →
                  </button>
                </div>
              )}

              <BookingModal
                open={modalOpen}
                product={modalProduct}
                initialQty={1}
                maxQty={modalProduct?.available_quantity || 1}
                mode="prebooking"
                onCancel={() => setModalOpen(false)}
                onConfirm={(qty) => {
                  if (!modalProduct) return
                  dispatch(addToBooking({ product: modalProduct, quantity: qty }))
                  setModalOpen(false)
                }}
              />
            </>
          ) : (
            <div className="products-page__empty">
              <p>Товары не найдены</p>
              <button 
                className="btn-primary"
                onClick={() => navigate('/catalog')}
              >
                Вернуться в каталог
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Products
