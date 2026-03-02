import React, { useState, useEffect } from 'react'
import { useSearchParams, useNavigate, Link } from 'react-router'
import { useQuery } from '@tanstack/react-query'
import './style.scss'
import { requestsService } from '../../api/mockapi'
import SearchIcon from './img/search.svg?react'
import BookingModal from '../../components/BookingModal'
import { useAppDispatch } from '../../store/hooks'
import { addToBooking } from '../../store/bookingSlice'

const PAGE_SIZE = 100

const Search = () => {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const qParam = searchParams.get('q') || ''
  const [query, setQuery] = useState(qParam)

  useEffect(() => {
    setQuery(qParam)
  }, [qParam])

  const { data: productsData = {}, isLoading } = useQuery({
    queryKey: ['search', qParam],
    queryFn: () => requestsService.getProducts({ q: qParam, limit: PAGE_SIZE }),
    enabled: qParam !== ''
  })

  const products = productsData.data || []
  const dispatch = useAppDispatch()
  const [modalOpen, setModalOpen] = useState(false)
  const [modalProduct, setModalProduct] = useState(null)

  const doSearch = (e) => {
    if (e) e.preventDefault()
    const params = new URLSearchParams()
    if (query && query.trim() !== '') params.set('q', query.trim())
    navigate(`/search?${params.toString()}`)
  }

  return (
    <div className="search-page">
      <div className="search-page__box">
        <form className="search-form" onSubmit={doSearch}>
          <input
            type="search"
            placeholder="Поиск по названию и описанию"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="search-input"
            aria-label="Поиск по товарам"
          />
          <button type="submit" className="search-button" aria-label="Найти"><SearchIcon fill="white"/></button>
        </form>
      </div>

      <div className="search-results">
        {isLoading ? (
          <div className="loading">Поиск...</div>
        ) : (
          <>
            {products.length > 0 ? (
              <div className="products-grid">
                {products.map(p => (
                  <Link key={p.id} to={`/products/${p.id}`} className="product-card__link">
                    <div className="product-card">
                      <div className="product-card__image-wrapper">
                        <img src={p.image} alt={p.name} className="product-card__image" />
                        {p.available_quantity === 0 && <div className="product-card__badge">Нет в наличии</div>}
                      </div>
                      <h3 className="product-card__name">{p.name}</h3>
                      <p className="product-card__description">{p.description}</p>
                      <div className="product-card__actions">
                        <div className="product-card__price">{p.price} ₽</div>
                        <button
                          className="product-card__button"
                          disabled={p.available_quantity === 0}
                          onClick={(e) => { e.preventDefault(); e.stopPropagation(); setModalProduct(p); setModalOpen(true); }}
                        >Забронировать</button>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="no-results">Ничего не найдено</div>
            )}
          </>
        )}
      </div>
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
    </div>
  )
}

export default Search
