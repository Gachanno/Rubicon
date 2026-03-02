import React from 'react'
import { useLocation, useNavigate } from 'react-router'
import './style.scss'
import Logo from './img/logo.svg?react'
import UserIcon from './img/user.svg?react'
import { NavLink } from 'react-router'
import { useAppSelector } from '../../store/hooks'

const Header = () => {
  const user = useAppSelector(state => state.user)
  const isAuthenticated = !!user.id
  const isAdmin = user.role === 'Администратор'
  const isManager = user.role === 'Менеджер'
  const location = useLocation();
  const navigate = useNavigate();

  // Клик по логотипу — всегда на главную
  const handleLogoClick = (e) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Клик по "О нас"
  const handleAboutClick = (e) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/', { state: { scrollToAbout: true } });
    } else {
      const aboutSection = document.getElementById('about');
      if (aboutSection) {
        aboutSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <header className="header">
      <div className="header__container">
        <div className="header__logo" onClick={handleLogoClick} style={{ cursor: 'pointer' }}>
          <Logo/>
        </div>
        <nav className="header__nav">
          <ul className="header__nav-list">
            <li><NavLink to="/" className="header__nav-link">Главная</NavLink></li>
            <li><NavLink to="/catalog" className="header__nav-link">Каталог</NavLink></li>
            <li><NavLink to="/search" className="header__nav-link">Поиск</NavLink></li>
            <li><NavLink to="#about" className="header__nav-link" onClick={handleAboutClick}>О нас</NavLink></li>
            <li><NavLink to="/contacts" className="header__nav-link">Контакты</NavLink></li>
          </ul>
        </nav>

        <div className="header__actions">
          {isAuthenticated ? (
            <>
              <NavLink to="/booking" className="header__button header__button--primary">Брони</NavLink>
              {(isAdmin || isManager) && (
                <NavLink to="/admin" className="header__button header__button--secondary">
                  Админ-панель
                </NavLink>
              )}
              <NavLink to="/profile" className="header__user-link">
                <div className="header__user-circle">
                  <UserIcon />
                </div>
              </NavLink>
            </>
          ) : (
            <>
              <NavLink to="/booking" className="header__button header__button--primary">Брони</NavLink>
              <NavLink to="/login" className="header__button header__button--outline">
                Войти
              </NavLink>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
