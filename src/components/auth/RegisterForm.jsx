import React, { useState } from 'react'
import { IMaskInput } from 'react-imask'
import { requestsService } from '../../api/mockapi'
import { useDispatch } from 'react-redux'
import { setUser } from '../../store'
import { useNavigate } from 'react-router'
import { EyeOpenIcon, EyeClosedIcon } from './PasswordToggleIcon'

const RegisterForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  })

  const [errors, setErrors] = useState({})
  const [isLoading, setIsLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  const validatePhone = (phone) => {
    const phoneRegex = /^[\d\s()+-]+$/
    return phoneRegex.test(phone) && phone.replace(/\D/g, '').length >= 10
  }

  const getPasswordError = (password) => {
    if (!password) return 'Придумайте пароль'
    if (password.length < 8) return 'Пароль должен быть минимум 8 символов'
    if (!/[A-Z]/.test(password)) return 'Пароль должен содержать хотя бы 1 заглавную букву'
    if (!/\d/.test(password)) return 'Пароль должен содержать хотя бы 1 цифру'
    return ''
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    // Очистить ошибку при начале ввода
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
    if (successMessage) {
      setSuccessMessage('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    const newErrors = {}

    // Валидация имени
    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Введите имя'
    } else if (formData.firstName.trim().length < 2) {
      newErrors.firstName = 'Имя должно быть минимум 2 символа'
    }
    // Валидация фамилии
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Введите фамилию'
    } else if (formData.lastName.trim().length < 2) {
      newErrors.lastName = 'Фамилия должна быть минимум 2 символа'
    }

    // Валидация email
    if (!formData.email.trim()) {
      newErrors.email = 'Введите email'
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Некорректный формат email'
    }

    // Валидация телефона
    if (!formData.phone.trim()) {
      newErrors.phone = 'Введите телефон'
    } else if (!validatePhone(formData.phone)) {
      newErrors.phone = 'Некорректный номер телефона'
    }

    // Валидация пароля
    const passwordError = getPasswordError(formData.password)
    if (passwordError) {
      newErrors.password = passwordError
    }

    // Валидация подтверждения пароля
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Подтвердите пароль'
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Пароли не совпадают'
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsLoading(true)

    try {
      const result = await requestsService.register(
        formData.firstName,
        formData.lastName,
        formData.email,
        formData.phone,
        formData.password
      )

      if (result.success) {
            // Сохранить пользователя и token в Redux
            if (result.user && result.user.id) {
              // Русифицируем роль при регистрации
              let ruRole = result.user.role
              if (ruRole === 'admin') ruRole = 'Администратор'
              else if (ruRole === 'manager') ruRole = 'Менеджер'
              else if (ruRole === 'user') ruRole = 'Пользователь'
              dispatch(setUser({ id: result.user.id, role: ruRole, token: result.token }))
            }
            // Перейти на главную
            navigate('/')
            setSuccessMessage('Регистрация успешна! Вы вошли в аккаунт.')
        setFormData({
          firstName: '',
          lastName: '',
          email: '',
          phone: '',
          password: '',
          confirmPassword: ''
        })
        setErrors({})
      } else {
        setErrors(result.errors || {})
      }
    } catch (error) {
      console.error('Registration error:', error)
      setErrors({ submit: 'Ошибка при регистрации. Попробуйте позже.' })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      {successMessage && (
        <div className="auth-form__success">{successMessage}</div>
      )}

      <div className="auth-form__group">
        <label className="auth-form__label" htmlFor="register-firstName">Имя</label>
        <input
          id="register-firstName"
          type="text"
          name="firstName"
          autoComplete='given-name'
          className={`auth-form__input ${errors.firstName ? 'auth-form__input--error' : ''}`}
          placeholder="Введите имя"
          value={formData.firstName}
          onChange={handleChange}
          disabled={isLoading}
        />
        {errors.firstName && <span className="auth-form__error">{errors.firstName}</span>}
      </div>
      <div className="auth-form__group">
        <label className="auth-form__label" htmlFor="register-lastName">Фамилия</label>
        <input
          id="register-lastName"
          type="text"
          name="lastName"
          autoComplete='family-name'
          className={`auth-form__input ${errors.lastName ? 'auth-form__input--error' : ''}`}
          placeholder="Введите фамилию"
          value={formData.lastName}
          onChange={handleChange}
          disabled={isLoading}
        />
        {errors.lastName && <span className="auth-form__error">{errors.lastName}</span>}
      </div>

      <div className="auth-form__group">
        <label className="auth-form__label" htmlFor="register-email">Электронная почта</label>
        <input
          id="register-email"
          type="email"
          name="email"
          autoComplete='email'
          className={`auth-form__input ${errors.email ? 'auth-form__input--error' : ''}`}
          placeholder="example@gmail.com"
          value={formData.email}
          onChange={handleChange}
          disabled={isLoading}
        />
        {errors.email && <span className="auth-form__error">{errors.email}</span>}
      </div>

      <div className="auth-form__group">
        <label className="auth-form__label" htmlFor="register-phone">Телефон</label>
          <IMaskInput
            id="register-phone"
            mask={'+{7} (000) 000 00 00'}
            unmask={false}
            type="tel"
            name="phone"
            autoComplete='phone'
            className={`auth-form__input ${errors.phone ? 'auth-form__input--error' : ''}`}
            placeholder="+7 (___) ___ __ __"
            value={formData.phone}
            onAccept={(value) => handleChange({ target: { name: 'phone', value } })}
            disabled={isLoading}
          />
        {errors.phone && <span className="auth-form__error">{errors.phone}</span>}
      </div>

      <div className="auth-form__group">
        <label className="auth-form__label" htmlFor="register-password">Пароль</label>
        <div className="auth-form__password-wrapper">
          <input
            id="register-password"
            type={showPassword ? 'text' : 'password'}
            name="password"
            className={`auth-form__input ${errors.password ? 'auth-form__input--error' : ''}`}
            placeholder="Придумайте пароль"
            value={formData.password}
            autoComplete='new-password'
            onChange={handleChange}
            disabled={isLoading}
          />
          <button
            type="button"
            className="auth-form__password-toggle"
            onClick={() => setShowPassword(!showPassword)}
            tabIndex={-1}
          >
            {showPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
          </button>
        </div>
        {errors.password && <span className="auth-form__error">{errors.password}</span>}
      </div>

      <div className="auth-form__group">
        <label className="auth-form__label" htmlFor="register-confirmPassword">Подтвердите пароль</label>
        <div className="auth-form__password-wrapper">
          <input
            id="register-confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            name="confirmPassword"
            className={`auth-form__input ${errors.confirmPassword ? 'auth-form__input--error' : ''}`}
            placeholder="Повторите пароль"
            autoComplete='new-password'
            value={formData.confirmPassword}
            onChange={handleChange}
            disabled={isLoading}
          />
          <button
            type="button"
            className="auth-form__password-toggle"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            tabIndex={-1}
          >
            {showConfirmPassword ? <EyeOpenIcon /> : <EyeClosedIcon />}
          </button>
        </div>
        {errors.confirmPassword && <span className="auth-form__error">{errors.confirmPassword}</span>}
      </div>

      {errors.submit && <span className="auth-form__error">{errors.submit}</span>}

      <button type="submit" className="auth-form__button" disabled={isLoading}>
        {isLoading ? 'Загрузка...' : 'Зарегистрироваться'}
      </button>
    </form>
  )
}

export default RegisterForm
