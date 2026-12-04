// ─── Страница корзины ─────────────────────────────────────────────────
// Полный список позиций + промокод + итоги. Оформление — на /checkout.

import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import ShippingProgress from '../components/ShippingProgress'
import { useCart } from '../store/CartContext'
import { PROMO_CODES, formatPrice } from '../lib/format'

export default function CartPage() {
  const { lines, subtotal, remove, setQty } = useCart()
  const [promo, setPromo] = useState('')
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null)
  const [promoError, setPromoError] = useState('')

  const discount = appliedPromo
    ? Math.round(subtotal * (PROMO_CODES[appliedPromo] ?? 0))
    : 0

  // Промокод нужен на странице оформления — переносим его через sessionStorage
  useEffect(() => {
    if (appliedPromo) sessionStorage.setItem('vesh-promo', appliedPromo)
    else sessionStorage.removeItem('vesh-promo')
  }, [appliedPromo])

  function applyPromo(e: React.FormEvent) {
    e.preventDefault()
    const code = promo.trim().toUpperCase()
    if (!code) return
    if (PROMO_CODES[code]) {
      setAppliedPromo(code)
      setPromoError('')
    } else {
      setAppliedPromo(null)
      setPromoError('Такого промокода нет')
    }
  }

  if (lines.length === 0) {
    return (
      <div className="px-4 py-20 text-center">
        <h1 className="text-2xl font-bold uppercase tracking-tight">Корзина</h1>
        <p className="mt-4 text-sm uppercase tracking-widest text-neutral-500">
          Пока пусто
        </p>
        <Link
          to="/catalog"
          className="mt-6 inline-block border border-black px-6 py-2 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
        >
          Перейти в каталог
        </Link>
      </div>
    )
  }

  return (
    <div className="px-4 py-8 md:px-6">
      <h1 className="text-2xl font-bold uppercase tracking-tight">Корзина</h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]">
        {/* Позиции */}
        <ul className="divide-y divide-[#dcdcdc] border-y border-[#dcdcdc]">
          {lines.map((line) => (
            <li key={line.sku} className="flex gap-4 py-4">
              <Link to={`/product/${line.sku}`} className="shrink-0">
                <img
                  src={line.product.image}
                  alt={line.product.name}
                  className="h-24 w-24 border border-[#dcdcdc] object-cover"
                />
              </Link>
              <div className="flex min-w-0 flex-1 flex-col">
                <Link
                  to={`/product/${line.sku}`}
                  className="truncate text-sm uppercase tracking-wider hover:bg-black hover:text-white"
                >
                  {line.product.name}
                </Link>
                <p className="mt-0.5 text-xs tracking-widest text-neutral-500">
                  {line.sku}
                </p>
                <div className="mt-auto flex flex-wrap items-center gap-3 pt-2">
                  <div className="flex items-center border border-black">
                    <button
                      onClick={() => setQty(line.sku, line.qty - 1)}
                      aria-label="Уменьшить количество"
                      className="flex h-9 w-9 items-center justify-center hover:bg-black hover:text-white transition-colors"
                    >
                      −
                    </button>
                    <span className="w-9 text-center text-sm tabular-nums">
                      {line.qty}
                    </span>
                    <button
                      disabled={line.qty >= line.product.stock}
                      onClick={() => setQty(line.sku, line.qty + 1)}
                      aria-label="Увеличить количество"
                      className="flex h-9 w-9 items-center justify-center hover:bg-black hover:text-white transition-colors disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      +
                    </button>
                  </div>
                  <span className="text-sm font-bold tabular-nums">
                    {formatPrice(line.product.price * line.qty)}
                  </span>
                  <button
                    onClick={() => remove(line.sku)}
                    className="ml-auto text-xs uppercase tracking-wider text-[#e73b1d] underline underline-offset-2"
                  >
                    Убрать
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>

        {/* Итоги */}
        <aside className="h-fit border border-black p-5">
          <h2 className="text-sm font-bold uppercase tracking-[0.25em]">Итог</h2>

          <form onSubmit={applyPromo} className="mt-4">
            <label
              htmlFor="promo"
              className="text-xs uppercase tracking-widest text-neutral-500"
            >
              Промокод
            </label>
            <div className="mt-1 flex">
              <input
                id="promo"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="VESCH10"
                className="w-full border border-black px-3 py-2 text-sm uppercase tracking-widest placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#bbff00]"
              />
              <button
                type="submit"
                className="shrink-0 border border-l-0 border-black px-4 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
              >
                ОК
              </button>
            </div>
            {promoError && (
              <p role="alert" className="mt-1 text-xs text-[#e73b1d]">
                {promoError}
              </p>
            )}
            {appliedPromo && (
              <p className="mt-1 text-xs text-neutral-600">
                Промокод {appliedPromo} применён: скидка 10%
              </p>
            )}
          </form>

          <dl className="mt-5 space-y-2 border-t border-[#dcdcdc] pt-4 text-sm">
            <div className="flex justify-between">
              <dt>Товары</dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#e73b1d]">
                <dt>Скидка</dt>
                <dd className="tabular-nums">−{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt>Доставка</dt>
              <dd className="tabular-nums">
                {subtotal - discount >= 7500 ? 'бесплатно' : 'по тарифу'}
              </dd>
            </div>
            <div className="flex justify-between border-t border-black pt-2 text-base font-bold">
              <dt>К оплате</dt>
              <dd className="tabular-nums">{formatPrice(subtotal - discount)}</dd>
            </div>
          </dl>

          <div className="mt-5">
            <ShippingProgress subtotal={subtotal - discount} />
          </div>

          <Link
            to="/checkout"
            state={{ promo: appliedPromo }}
            className="mt-6 block bg-black py-3 text-center text-xs font-bold uppercase tracking-[0.25em] text-white hover:bg-[#bbff00] hover:text-black transition-colors"
          >
            Оформить заказ
          </Link>
        </aside>
      </div>
    </div>
  )
}
