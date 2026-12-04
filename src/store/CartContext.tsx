// ─── Состояние корзины ────────────────────────────────────────────────
// Классическая схема: useReducer обрабатывает действия (actions),
// React Context раздаёт состояние и dispatch по всему дереву компонентов,
// localStorage делает корзину живучей между перезагрузками страницы.

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from 'react'
import type { CartItem, CartLine } from '../types'
import { getProduct } from '../data/products'
import { loadJSON, saveJSON } from '../lib/storage'

const STORAGE_KEY = 'vesh-cart'

type CartAction =
  | { type: 'add'; sku: string; qty: number }
  | { type: 'remove'; sku: string }
  | { type: 'setQty'; sku: string; qty: number }
  | { type: 'clear' }

function clampToStock(sku: string, qty: number): number {
  const product = getProduct(sku)
  if (!product || product.stock <= 0) return 0
  return Math.max(0, Math.min(Math.floor(qty), product.stock))
}

function cartReducer(items: CartItem[], action: CartAction): CartItem[] {
  switch (action.type) {
    case 'add': {
      const existing = items.find((i) => i.sku === action.sku)
      if (existing) {
        return items.map((i) =>
          i.sku === action.sku ? { ...i, qty: clampToStock(i.sku, i.qty + action.qty) } : i
        )
      }
      const qty = clampToStock(action.sku, action.qty)
      return qty > 0 ? [...items, { sku: action.sku, qty }] : items
    }
    case 'remove':
      return items.filter((i) => i.sku !== action.sku)
    case 'setQty': {
      const qty = clampToStock(action.sku, action.qty)
      if (qty <= 0) return items.filter((i) => i.sku !== action.sku)
      return items.map((i) =>
        i.sku === action.sku ? { ...i, qty } : i
      )
    }
    case 'clear':
      return []
  }
}

interface CartContextValue {
  lines: CartLine[]
  count: number
  subtotal: number
  add: (sku: string, qty?: number) => void
  remove: (sku: string) => void
  setQty: (sku: string, qty: number) => void
  clear: () => void
  /** Открыта ли выдвижная панель корзины */
  drawerOpen: boolean
  setDrawerOpen: (open: boolean) => void
}

const CartContext = createContext<CartContextValue | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(cartReducer, [], () =>
    loadJSON<CartItem[]>(STORAGE_KEY, []).flatMap((item) => {
      const qty = clampToStock(item.sku, item.qty)
      return qty > 0 ? [{ ...item, qty }] : []
    })
  )
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Сохраняем при каждом изменении
  useEffect(() => {
    saveJSON(STORAGE_KEY, items)
  }, [items])

  const lines = useMemo<CartLine[]>(
    () =>
      items
        .map((i) => {
          const product = getProduct(i.sku)
          return product ? { ...i, product } : null
        })
        .filter((l): l is CartLine => l !== null),
    [items]
  )

  const value = useMemo<CartContextValue>(() => {
    const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0)
    const count = lines.reduce((sum, l) => sum + l.qty, 0)
    return {
      lines,
      count,
      subtotal,
      add: (sku, qty = 1) => dispatch({ type: 'add', sku, qty }),
      remove: (sku) => dispatch({ type: 'remove', sku }),
      setQty: (sku, qty) => dispatch({ type: 'setQty', sku, qty }),
      clear: () => dispatch({ type: 'clear' }),
      drawerOpen,
      setDrawerOpen,
    }
  }, [lines, drawerOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart должен использоваться внутри CartProvider')
  return ctx
}
