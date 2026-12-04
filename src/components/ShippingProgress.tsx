// ─── Прогресс-бар бесплатной доставки ─────────────────────────────────

import { FREE_SHIPPING_FROM, formatPrice } from '../lib/format'

export default function ShippingProgress({ subtotal }: { subtotal: number }) {
  const left = FREE_SHIPPING_FROM - subtotal
  const percent = Math.min(100, Math.round((subtotal / FREE_SHIPPING_FROM) * 100))

  return (
    <div>
      <p className="text-xs uppercase tracking-widest">
        {left > 0 ? (
          <>
            До бесплатной доставки —{' '}
            <span className="font-bold">{formatPrice(left)}</span>
          </>
        ) : (
          <span className="font-bold">Доставка бесплатно</span>
        )}
      </p>
      <div
        className="mt-2 h-3 border border-black bg-white"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Прогресс до бесплатной доставки"
      >
        <div
          className="h-full bg-[#bbff00] transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  )
}
