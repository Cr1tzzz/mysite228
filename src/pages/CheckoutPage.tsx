// ─── Оформление заказа ────────────────────────────────────────────────
// Форма с валидацией: ФИО, телефон, email, способ доставки и оплаты,
// адрес (обязателен, если не самовывоз), комментарий.
// После успешной отправки — заказ сохраняется, корзина очищается,
// происходит переход на страницу «Заказы».

import { useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import {
  DELIVERY_COSTS,
  DELIVERY_LABELS,
  PAYMENT_LABELS,
  type Customer,
  type DeliveryMethod,
  type PaymentMethod,
} from '../types'
import { useCart } from '../store/CartContext'
import { useOrders } from '../store/OrderContext'
import { FREE_SHIPPING_FROM, PROMO_CODES, formatPrice } from '../lib/format'

interface FormState extends Customer {}

type Errors = Partial<Record<keyof FormState, string>>

const PHONE_RE = /^\+?[0-9\s()-]{10,18}$/
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(form: FormState): Errors {
  const errors: Errors = {}
  if (form.name.trim().length < 3) errors.name = 'Введите имя (минимум 3 символа)'
  if (!PHONE_RE.test(form.phone.trim())) errors.phone = 'Введите телефон, например +7 900 123-45-67'
  if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Введите корректный email'
  if (form.delivery !== 'pickup' && form.address.trim().length < 5)
    errors.address = 'Укажите адрес доставки'
  return errors
}

export default function CheckoutPage() {
  const { lines, subtotal, clear } = useCart()
  const { placeOrder } = useOrders()
  const navigate = useNavigate()

  const [form, setForm] = useState<FormState>({
    name: '',
    phone: '',
    email: '',
    address: '',
    delivery: 'courier',
    payment: 'card',
    comment: '',
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)

  // Промокод переносится из корзины (хранится в sessionStorage)
  const promo = useMemo(
    () => sessionStorage.getItem('vesh-promo') ?? '',
    []
  )
  const discount = promo
    ? Math.round(subtotal * (PROMO_CODES[promo] ?? 0))
    : 0

  const goodsTotal = subtotal - discount
  const deliveryCost =
    goodsTotal >= FREE_SHIPPING_FROM ? 0 : DELIVERY_COSTS[form.delivery]
  const total = goodsTotal + deliveryCost

  function setField<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((f) => ({ ...f, [key]: value }))
    setErrors((e) => ({ ...e, [key]: undefined }))
  }

  function submit(e: React.FormEvent) {
    e.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setSubmitting(true)
    const id = placeOrder({
      items: lines,
      customer: form,
      subtotal,
      discount,
      deliveryCost,
      total,
    })
    sessionStorage.removeItem('vesh-promo')
    clear()
    navigate(`/orders?new=${encodeURIComponent(id)}`)
  }

  if (lines.length === 0) {
    return (
      <div className="px-4 py-20 text-center">
        <p className="text-sm uppercase tracking-widest text-neutral-500">
          Корзина пуста — оформлять нечего
        </p>
        <Link
          to="/catalog"
          className="mt-6 inline-block border border-black px-6 py-2 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
        >
          В каталог
        </Link>
      </div>
    )
  }

  const inputClass = (hasError: boolean) =>
    `w-full border px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#bbff00] ${
      hasError ? 'border-[#e73b1d]' : 'border-black'
    }`

  return (
    <div className="px-4 py-8 md:px-6">
      <h1 className="text-2xl font-bold uppercase tracking-tight">
        Оформление заказа
      </h1>

      <form
        onSubmit={submit}
        noValidate
        className="mt-6 grid gap-8 lg:grid-cols-[1fr_360px]"
      >
        <div className="space-y-5">
          {/* Контакты */}
          <fieldset className="border border-[#dcdcdc] p-5">
            <legend className="px-2 text-xs font-bold uppercase tracking-[0.25em]">
              Контакты
            </legend>
            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label htmlFor="name" className="text-xs uppercase tracking-widest">
                  Имя и фамилия
                </label>
                <input
                  id="name"
                  value={form.name}
                  onChange={(e) => setField('name', e.target.value)}
                  className={inputClass(!!errors.name)}
                  aria-invalid={!!errors.name}
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs text-[#e73b1d]">
                    {errors.name}
                  </p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className="text-xs uppercase tracking-widest">
                  Телефон
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(e) => setField('phone', e.target.value)}
                  className={inputClass(!!errors.phone)}
                  aria-invalid={!!errors.phone}
                  placeholder="+7 900 123-45-67"
                />
                {errors.phone && (
                  <p role="alert" className="mt-1 text-xs text-[#e73b1d]">
                    {errors.phone}
                  </p>
                )}
              </div>
              <div className="md:col-span-2">
                <label htmlFor="email" className="text-xs uppercase tracking-widest">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(e) => setField('email', e.target.value)}
                  className={inputClass(!!errors.email)}
                  aria-invalid={!!errors.email}
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs text-[#e73b1d]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>
          </fieldset>

          {/* Доставка */}
          <fieldset className="border border-[#dcdcdc] p-5">
            <legend className="px-2 text-xs font-bold uppercase tracking-[0.25em]">
              Доставка
            </legend>
            <div className="space-y-2">
              {(Object.keys(DELIVERY_LABELS) as DeliveryMethod[]).map((m) => (
                <label
                  key={m}
                  className={`flex cursor-pointer items-center gap-3 border px-3 py-2.5 text-sm transition-colors ${
                    form.delivery === m
                      ? 'border-black bg-[#bbff00]/30'
                      : 'border-[#dcdcdc] hover:border-black'
                  }`}
                >
                  <input
                    type="radio"
                    name="delivery"
                    checked={form.delivery === m}
                    onChange={() => setField('delivery', m)}
                    className="accent-black"
                  />
                  <span className="flex-1">{DELIVERY_LABELS[m]}</span>
                  <span className="tabular-nums text-neutral-500">
                    {DELIVERY_COSTS[m] === 0
                      ? 'бесплатно'
                      : formatPrice(DELIVERY_COSTS[m])}
                  </span>
                </label>
              ))}
            </div>

            {form.delivery !== 'pickup' && (
              <div className="mt-4">
                <label htmlFor="address" className="text-xs uppercase tracking-widest">
                  Адрес
                </label>
                <textarea
                  id="address"
                  rows={2}
                  value={form.address}
                  onChange={(e) => setField('address', e.target.value)}
                  className={inputClass(!!errors.address)}
                  aria-invalid={!!errors.address}
                />
                {errors.address && (
                  <p role="alert" className="mt-1 text-xs text-[#e73b1d]">
                    {errors.address}
                  </p>
                )}
              </div>
            )}

            <div className="mt-4">
              <p className="text-xs uppercase tracking-widest">Оплата</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {(Object.keys(PAYMENT_LABELS) as PaymentMethod[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setField('payment', m)}
                    aria-pressed={form.payment === m}
                    className={`border border-black px-4 py-2 text-xs uppercase tracking-widest transition-colors ${
                      form.payment === m
                        ? 'bg-black text-white'
                        : 'hover:bg-[#dcdcdc]'
                    }`}
                  >
                    {PAYMENT_LABELS[m]}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="comment" className="text-xs uppercase tracking-widest">
                Комментарий к заказу (необязательно)
              </label>
              <textarea
                id="comment"
                rows={2}
                value={form.comment}
                onChange={(e) => setField('comment', e.target.value)}
                className={inputClass(false)}
              />
            </div>
          </fieldset>
        </div>

        {/* Состав и итог */}
        <aside className="h-fit border border-black p-5">
          <h2 className="text-sm font-bold uppercase tracking-[0.25em]">
            Ваш заказ
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {lines.map((l) => (
              <li key={l.sku} className="flex justify-between gap-3">
                <span className="min-w-0 truncate">
                  {l.product.name} × {l.qty}
                </span>
                <span className="tabular-nums">
                  {formatPrice(l.product.price * l.qty)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-[#dcdcdc] pt-4 text-sm">
            <div className="flex justify-between">
              <dt>Товары</dt>
              <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
            </div>
            {discount > 0 && (
              <div className="flex justify-between text-[#e73b1d]">
                <dt>Промокод {promo}</dt>
                <dd className="tabular-nums">−{formatPrice(discount)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt>Доставка</dt>
              <dd className="tabular-nums">
                {deliveryCost === 0 ? 'бесплатно' : formatPrice(deliveryCost)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-black pt-2 text-base font-bold">
              <dt>К оплате</dt>
              <dd className="tabular-nums">{formatPrice(total)}</dd>
            </div>
          </dl>
          <button
            type="submit"
            disabled={submitting}
            className="mt-6 w-full bg-black py-3 text-xs font-bold uppercase tracking-[0.25em] text-white transition-colors hover:bg-[#bbff00] hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? 'Отправляем…' : 'Подтвердить заказ'}
          </button>
        </aside>
      </form>
    </div>
  )
}
