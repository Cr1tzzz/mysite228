// ─── Заказы ───────────────────────────────────────────────────────────
// Оформленные заказы сохраняются в localStorage и показываются
// на странице «Заказы». Идентификатор — номер вида ВЩ-2026-XXXX.

import { createContext, useContext, useMemo, useState, type ReactNode } from 'react'
import type { Order } from '../types'
import { loadJSON, saveJSON } from '../lib/storage'
import { useCart } from './CartContext'

const STORAGE_KEY = 'vesh-orders'

interface OrderContextValue {
  orders: Order[]
  lastOrderId: string | null
  placeOrder: (order: Omit<Order, 'id' | 'createdAt' | 'status'>) => string
  clearLastOrder: () => void
}

const OrderContext = createContext<OrderContextValue | null>(null)

export function OrderProvider({ children }: { children: ReactNode }) {
  const [orders, setOrders] = useState<Order[]>(() =>
    loadJSON<Order[]>(STORAGE_KEY, [])
  )
  const [lastOrderId, setLastOrderId] = useState<string | null>(null)
  const { clear } = useCart()

  const value = useMemo<OrderContextValue>(() => {
    function placeOrder(
      draft: Omit<Order, 'id' | 'createdAt' | 'status'>
    ): string {
      const id = `ВЩ-${new Date().getFullYear()}-${String(
        orders.length + 1
      ).padStart(4, '0')}`
      const order: Order = {
        ...draft,
        id,
        createdAt: new Date().toISOString(),
        status: 'В ОБРАБОТКЕ',
      }
      const next = [order, ...orders]
      setOrders(next)
      saveJSON(STORAGE_KEY, next)
      clear()
      setLastOrderId(id)
      return id
    }
    return {
      orders,
      lastOrderId,
      placeOrder,
      clearLastOrder: () => setLastOrderId(null),
    }
  }, [orders, lastOrderId, clear])

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  )
}

export function useOrders(): OrderContextValue {
  const ctx = useContext(OrderContext)
  if (!ctx) throw new Error('useOrders должен использоваться внутри OrderProvider')
  return ctx
}
