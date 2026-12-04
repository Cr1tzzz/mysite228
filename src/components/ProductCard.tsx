// ─── Карточка товара в сетке каталога ────────────────────────────────
// Фотография занимает всю карточку, название — в белой плашке сверху слева,
// цена — снизу справа. Вся карточка — ссылка на страницу товара.

import { Link } from 'react-router'
import type { Product } from '../types'
import { discountPercent, formatPrice } from '../lib/format'

const BADGE_STYLES: Record<string, string> = {
  НОВИНКА: 'bg-black text-white',
  ХИТ: 'bg-white text-black',
  РАСПРОДАЖА: 'bg-[#e73b1d] text-white',
}

export default function ProductCard({ product }: { product: Product }) {
  const hasDiscount = product.oldPrice !== undefined

  return (
    <Link
      to={`/product/${product.sku}`}
      className="group relative block overflow-hidden border border-[#dcdcdc] bg-[#f3f3f3] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#bbff00]"
    >
      <div className="aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>

      {/* Название — белая плашка сверху слева */}
      <div className="absolute left-0 top-0 flex max-w-[75%] flex-col items-start gap-1 p-2">
        <span className="bg-white px-2 py-1 text-[11px] uppercase leading-tight tracking-wider text-black group-hover:bg-black group-hover:text-white transition-colors">
          {product.name}
        </span>
        <span className="bg-white/80 px-2 py-0.5 text-[10px] tracking-widest text-neutral-600">
          {product.sku}
        </span>
      </div>

      {/* Ярлык */}
      {product.badge && (
        <span
          className={`absolute right-2 top-2 px-2 py-1 text-[10px] font-bold uppercase tracking-widest ${BADGE_STYLES[product.badge]}`}
        >
          {product.badge}
          {hasDiscount && product.oldPrice
            ? ` −${discountPercent(product.price, product.oldPrice)}%`
            : ''}
        </span>
      )}

      {/* Остаток на складе */}
      <div className="absolute bottom-2 left-2">
        <span className={`px-2 py-1 text-[10px] uppercase tracking-widest ${
          product.stock > 0 ? 'bg-white/90 text-neutral-700' : 'bg-neutral-200 text-neutral-500'
        }`}>
          {product.stock > 0 ? `На складе: ${product.stock} шт.` : 'Недоступно'}
        </span>
      </div>

      {/* Цена */}
      <div className="absolute bottom-0 right-0 flex flex-col items-end p-2">
        {hasDiscount && product.oldPrice && (
          <span className="bg-white/80 px-2 py-0.5 text-[11px] text-neutral-500 line-through">
            {formatPrice(product.oldPrice)}
          </span>
        )}
        <span
          className={`mt-1 px-2 py-1 text-sm font-bold tabular-nums ${
            hasDiscount ? 'bg-[#e73b1d] text-white' : 'bg-white text-black'
          }`}
        >
          {formatPrice(product.price)}
        </span>
      </div>
    </Link>
  )
}
