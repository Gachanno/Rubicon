import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from "react-router";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'react-redux'
import { store } from './store/index.js'
import './index.scss'
import Layout from './page/layout';
import Main from './page/main';
import Catalog from './page/catalog';
import Products from './page/products';
import ProductDetail from './page/product-detail';
import BookingPage from './page/booking';
import Login from './page/login';
import Logout from './page/logout';
import Profile from './page/profile';
import AdminPanel from './page/admin';
import Contacts from './page/contacts';
import Search from './page/search';

const queryClient = new QueryClient()

async function enableMocking() {
  const { worker } = await import("./mocks/browser");

  return worker.start();
}

enableMocking().then(()=>{
  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <Provider store={store}>
        <QueryClientProvider client={queryClient}>
          <BrowserRouter>
            <Routes>
              <Route path="/login" element={<Login/>} />
              <Route path="/logout" element={<Logout/>} />
              <Route element={<Layout />}>
                <Route path="/" element={<Main/>} />
                <Route path="/catalog" element={<Catalog/>} />
                <Route path="/catalog/:categoryId" element={<Catalog/>} />
                <Route path="/products" element={<Products/>} />
                <Route path="/products/:id" element={<ProductDetail/>} />
                <Route path="/booking" element={<BookingPage/>} />
                <Route path="/search" element={<Search/>} />
                <Route path="/profile" element={<Profile/>} />
                <Route path="/admin" element={<AdminPanel/>} />
                <Route path="/contacts" element={<Contacts/>} />
              </Route>
            </Routes>
          </BrowserRouter>
        </QueryClientProvider>
      </Provider>
    </StrictMode>,
  )
})
