import React, { useEffect, useState } from 'react'
import './style.scss'
import { Link, useNavigate, useLocation } from 'react-router'
import { requestsService } from '../../api/mockapi'

const Footer = () => {
  const navigate = useNavigate()
  const location = useLocation()

  const handleAboutClick = (e) => {
    e.preventDefault()
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollToAbout: true } })
    } else {
      const aboutSection = document.getElementById('about')
      if (aboutSection) aboutSection.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="footer">
      <div className="footer__content">
        <div className="footer__column">
          <h3 className="footer__title">О компании</h3>
          <p className="footer__text">
            Рубикон - ведущий поставщик товаров для сада и бытовой химии в России. Мы работаем с 2006 года и заслужили доверие тысяч клиентов.
          </p>
        </div>
        
        <div className="footer__column">
          <h3 className="footer__title">Категории</h3>
          <ul className="footer__list">
            {/** render top-level categories and use Link only for leaf categories (no children) */}
            {/** fetch categories from mock API */}
            <FooterCategories />
          </ul>
        </div>
        
        <div className="footer__column">
          <h3 className="footer__title">Полезные ссылки</h3>
          <ul className="footer__list">
            <li><a href="#about" className="footer__link" onClick={handleAboutClick}>О нас</a></li>
            <li><a href="#" className="footer__link">Акции</a></li>
            <li><Link to="/contacts" className="footer__link">Контакты</Link></li>
          </ul>
        </div>
        
        <div className="footer__column">
          <h3 className="footer__title">Контакты</h3>
          <p className="footer__text">
            141305, Московская область, г Сергиев Посад, Центральная ул, д. 1
          </p>
          <p className="footer__text">+7 (733) 315-33-69</p>
          <p className="footer__text">info@rubikonik.com</p>
          <p className="footer__text">Пн-Пт: 9:00 - 21:00,<br/>Сб-Вс: 10:00 - 8:00</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

// Subcomponent: fetch and render categories list for footer
function FooterCategories() {
  const [cats, setCats] = useState([])
  useEffect(() => {
    let mounted = true
    requestsService.getCategories().then(res => { if (mounted) setCats(res || []) }).catch(() => { if (mounted) setCats([]) })
    return () => { mounted = false }
  }, [])

  // show top-level categories (parentId === null)
  const top = cats.filter(c => c.parentId === null)
  return (
    <>
      {top.map(c => {
        // leaf category -> link to products filtered by categoryId
        return <li key={c.id}><Link to={`/catalog/${c.id}`} className="footer__link">{c.name}</Link></li>
      })}
    </>
  )
}
