// ─── Корень приложения: маршруты и общий каркас страницы ──────────────

import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import Header from './components/Header'
import CartDrawer from './components/CartDrawer'
import Footer from './components/Footer'
import { useCart } from './store/CartContext'
import Home from './pages/Home'
import CatalogPage from './pages/CatalogPage'
import ProductPage from './pages/ProductPage'
import CartPage from './pages/CartPage'
import CheckoutPage from './pages/CheckoutPage'
import OrdersPage from './pages/OrdersPage'
import NotFoundPage from './pages/NotFoundPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ProfilePage from './pages/ProfilePage'

export default function App() {
  const location = useLocation()
  const { setDrawerOpen } = useCart()

  // При переходе на другую страницу закрываем шторку корзины,
  // чтобы она не перекрывала новый контент
  useEffect(() => {
    setDrawerOpen(false)
  }, [location.pathname, location.search, setDrawerOpen])

  return (
    <div className="flex min-h-dvh flex-col">
      <Header />
      <CartDrawer />
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/product/:sku" element={<ProductPage />} />
          <Route path="/cart" element={<CartPage />} />
          <Route path="/checkout" element={<CheckoutPage />} />
          <Route path="/orders" element={<OrdersPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}
