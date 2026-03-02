import React, { useEffect } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate, useLocation, Link } from 'react-router'
import './style.scss'
import About from "./img/about.png"
import { requestsService } from '../../api/mockapi'
import BookingModal from '../../components/BookingModal'
import { useAppDispatch } from '../../store/hooks'
import { addToBooking } from '../../store/bookingSlice'

const Main = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { data: productsData = {}, isLoading, error } = useQuery({
    queryKey: ['products'],
    queryFn: () => requestsService.getProducts({limit: 8})
  });
  const products = productsData.data || []
  const dispatch = useAppDispatch()
  const [modalOpen, setModalOpen] = React.useState(false)
  const [modalProduct, setModalProduct] = React.useState(null)

  useEffect(() => {
    if (location.state && location.state.scrollToAbout) {
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        setTimeout(() => {
          aboutSection.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location]);

  if (isLoading) {
    return <div className="loading">Загрузка товаров...</div>
  }

  if (error) {
    return <div className="error">Ошибка при загрузке товаров</div>
  }

  return (
    <main className="main">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero__content">
          <h1 className="hero__title">Всё лучшее для вашего сада</h1>
          <p className="hero__subtitle">
            Качественные товары для сада, бытовая химия и инструменты от проверенных производителей
          </p>
          <button className="hero__button" onClick={() => navigate('/catalog')}>В Каталог</button>
        </div>
      </section>

      {/* About Company Section */}
      <section className="about" id="about">
        <h2 className="about__title">О нашей компании</h2>
        <div className="about__content">
          <div className="about__text-block">
            <h3 className="about__subtitle">Мы помогаем в создании сада мечты с 2006 года</h3>
            <p className="about__text">
              Компания "Рубикон" специализируется на продаже товаров для сада и огорода. Наша миссия — помощь каждому клиенту создать сой идеальный сад. Профессиональный выбор и помощь в выборе качеств нашей продукции.
            </p>
            <p className="about__text">
              Мы тщательно отбираем поставщиков, чтобы гарантировать высокое качество нашей продукции. Наши консультанты всегда готовы помочь с выбором и дать профессиональный совет по уходу за растениями.
            </p>
          </div>
          <div className="about__image">
            <img src={About} alt="Красивый сад" />
          </div>
        </div>
      </section>

      {/* Popular Products Section */}
      <section className="products">
        <h2 className="products__title">Популярные товары</h2>
        <div className="products__grid">
          {products.map(product => (
            <Link key={product.id} to={`/products/${product.id}`} className="product-card__link">
              <article className="product-card">
                <div className="product-card__image-wrapper">
                  <img src={product.image} alt={product.name} className="product-card__image" />
                </div>
                <h3 className="product-card__name">{product.name}</h3>

                <div className="product-card__actions">
                  <div className="product-card__price">{product.price} ₽</div>
                  <button
                    className="product-card__button"
                    disabled={product.available_quantity === 0}
                    onClick={(e) => { e.preventDefault(); e.stopPropagation(); setModalProduct(product); setModalOpen(true); }}
                  >
                    Забронировать
                  </button>
                </div>
              </article>
            </Link>
          ))}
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
      </section>
    </main>
  )
}

export default Main