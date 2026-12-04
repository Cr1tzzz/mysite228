// ─── Типы данных приложения ─────────────────────────────────────────────
// Единое место описания моделей: товар, позиция корзины, заказ.

export type Category =
  | 'РУЧКИ'
  | 'НОЖИ'
  | 'СУМКИ'
  | 'ЧАСЫ'
  | 'АКСЕССУАРЫ'

export const CATEGORIES: Category[] = [
  'РУЧКИ',
  'НОЖИ',
  'СУМКИ',
  'ЧАСЫ',
  'АКСЕССУАРЫ',
]

export interface Product {
  /** Артикул-идентификатор, например "VSH-001" */
  sku: string
  name: string
  category: Category
  /** Цена в копейках не нужна — храним рубли числом */
  price: number
  /** Количество единиц товара на складе */
  stock: number
  /** Старая цена для товаров со скидкой */
  oldPrice?: number
  /** Ярлык на карточке: НОВИНКА / ХИТ / РАСПРОДАЖА */
  badge?: 'НОВИНКА' | 'ХИТ' | 'РАСПРОДАЖА'
  description: string
  specs: Record<string, string>
  image: string
}

export interface CartItem {
  sku: string
  qty: number
}

export interface CartLine extends CartItem {
  product: Product
}

export type DeliveryMethod = 'courier' | 'mail' | 'pickup'

export const DELIVERY_LABELS: Record<DeliveryMethod, string> = {
  courier: 'Курьером до двери',
  mail: 'Почтой России',
  pickup: 'Самовывоз со склада',
}

export const DELIVERY_COSTS: Record<DeliveryMethod, number> = {
  courier: 500,
  mail: 350,
  pickup: 0,
}

export type PaymentMethod = 'cash' | 'card'

export const PAYMENT_LABELS: Record<PaymentMethod, string> = {
  cash: 'При получении',
  card: 'Картой онлайн',
}

export interface Customer {
  name: string
  phone: string
  email: string
  address: string
  delivery: DeliveryMethod
  payment: PaymentMethod
  comment: string
}

export interface Order {
  id: string
  createdAt: string
  items: CartLine[]
  customer: Customer
  subtotal: number
  discount: number
  deliveryCost: number
  total: number
  status: 'В ОБРАБОТКЕ'
}
