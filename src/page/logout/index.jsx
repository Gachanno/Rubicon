import React, { useEffect } from 'react'
import { useNavigate } from 'react-router'
import { useAppDispatch } from '../../store/hooks'
import { clearUser } from '../../store'

const Logout = () => {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  useEffect(() => {
    // Очистить пользователя из Redux и localStorage
    dispatch(clearUser())
    // Редирект на главную
    navigate('/')
  }, [dispatch, navigate])

  return null
}

export default Logout
