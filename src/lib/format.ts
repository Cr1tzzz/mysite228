// ─── Форматирование ───────────────────────────────────────────────────

const rubFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: 'RUB',
  maximumFractionDigits: 0,
})

/** 12400 → «12 400 ₽» */
export function formatPrice(value: number): string {
  return rubFormatter.format(value)
}

/** Скидка в процентах: (old - new) / old × 100 */
export function discountPercent(price: number, oldPrice: number): number {
  return Math.round(((oldPrice - price) / oldPrice) * 100)
}

export const FREE_SHIPPING_FROM = 7500
export const PROMO_CODES: Record<string, number> = {
  VESCH10: 0.1,
}
