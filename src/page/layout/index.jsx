import React from 'react'
import { Outlet } from 'react-router'
import Header from '../../components/header'
import Footer from '../../components/footer'
import './style.scss'

const Layout = () => {
  return (
    <div className="layout">
      <Header />
      <main className="layout__main">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout
