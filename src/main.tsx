import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter } from 'react-router'
import './index.css'
import App from './App.tsx'
import { CartProvider } from './store/CartContext.tsx'
import { OrderProvider } from './store/OrderContext.tsx'
import { registerServiceWorker } from './pwa.ts'
import { AuthProvider } from './auth/AuthContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <CartProvider>
        <OrderProvider>
          <AuthProvider>
            <App />
          </AuthProvider>
        </OrderProvider>
      </CartProvider>
    </HashRouter>
  </StrictMode>
)

registerServiceWorker()
