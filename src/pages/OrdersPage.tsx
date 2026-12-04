// ─── История заказов ──────────────────────────────────────────────────
// Список оформленных заказов с составом и статусом.
// Параметр ?new=ВЩ-… показывает баннер об успешном оформлении.

import { useEffect } from 'react'
import { Link, useSearchParams } from 'react-router'
import { useOrders } from '../store/OrderContext'
import { DELIVERY_LABELS, PAYMENT_LABELS } from '../types'
import { formatPrice } from '../lib/format'

export default function OrdersPage() {
  const { orders, lastOrderId, clearLastOrder } = useOrders()
  const [params, setParams] = useSearchParams()
  const newId = params.get('new')

  // Баннер показываем один раз — убираем параметр из URL
  useEffect(() => {
    if (!newId) return
    const t = setTimeout(() => {
      clearLastOrder()
      setParams((p) => {
        const next = new URLSearchParams(p)
        next.delete('new')
        return next
      })
    }, 8000)
    return () => clearTimeout(t)
  }, [newId, clearLastOrder, setParams])

  return (
    <div className="px-4 py-8 md:px-6">
      <h1 className="text-2xl font-bold uppercase tracking-tight">Заказы</h1>

      {newId && (
        <div
          role="status"
          className="mt-6 border border-black bg-[#bbff00] p-5"
        >
          <p className="text-sm font-bold uppercase tracking-[0.25em]">
            Заказ {newId} оформлен
          </p>
          <p className="mt-1 text-sm">
            Мы отправили подтверждение на вашу почту. Статус заказа — ниже на
            этой странице.
          </p>
        </div>
      )}

      {orders.length === 0 ? (
        <div className="mt-6 border border-[#dcdcdc] p-10 text-center">
          <p className="text-sm uppercase tracking-widest text-neutral-500">
            Заказов пока нет
          </p>
          <Link
            to="/catalog"
            className="mt-4 inline-block border border-black px-6 py-2 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
          >
            Перейти в каталог
          </Link>
        </div>
      ) : (
        <ul className="mt-6 space-y-6">
          {orders.map((order) => (
            <li key={order.id} className="border border-black">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black bg-black px-4 py-3 text-white">
                <span className="text-sm font-bold uppercase tracking-[0.25em]">
                  {order.id}
                  {order.id === lastOrderId ? ' · новый' : ''}
                </span>
                <span className="text-xs uppercase tracking-widest text-[#bbff00]">
                  {order.status}
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs uppercase tracking-widest text-neutral-500">
                  {new Date(order.createdAt).toLocaleString('ru-RU')}
                  {' · '}
                  {DELIVERY_LABELS[order.customer.delivery]}
                  {' · '}
                  {PAYMENT_LABELS[order.customer.payment]}
                </p>
                <ul className="mt-3 space-y-1 text-sm">
                  {order.items.map((item) => (
                    <li key={item.sku} className="flex justify-between gap-3">
                      <span className="min-w-0 truncate">
                        {item.product.name} × {item.qty}
                      </span>
                      <span className="tabular-nums">
                        {formatPrice(item.product.price * item.qty)}
                      </span>
                    </li>
                  ))}
                </ul>
                <dl className="mt-3 space-y-1 border-t border-[#dcdcdc] pt-3 text-sm">
                  {order.discount > 0 && (
                    <div className="flex justify-between text-[#e73b1d]">
                      <dt>Скидка по промокоду</dt>
                      <dd className="tabular-nums">
                        −{formatPrice(order.discount)}
                      </dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt>Доставка</dt>
                    <dd className="tabular-nums">
                      {order.deliveryCost === 0
                        ? 'бесплатно'
                        : formatPrice(order.deliveryCost)}
                    </dd>
                  </div>
                  <div className="flex justify-between text-base font-bold">
                    <dt>Итого</dt>
                    <dd className="tabular-nums">{formatPrice(order.total)}</dd>
                  </div>
                </dl>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
