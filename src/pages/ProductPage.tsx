// ─── Страница товара ──────────────────────────────────────────────────

import { useState } from 'react'
import { Link, useParams } from 'react-router'
import ProductCard from '../components/ProductCard'
import { getProduct, getRelated } from '../data/products'
import { discountPercent, formatPrice } from '../lib/format'
import { useCart } from '../store/CartContext'

export default function ProductPage() {
  const { sku = '' } = useParams()
  const product = getProduct(sku)
  const { add, setDrawerOpen, lines } = useCart()
  const [qty, setQty] = useState(1)

  if (!product) {
    return (
      <div className="px-4 py-20 text-center">
        <p className="text-sm uppercase tracking-widest text-neutral-500">
          Товар не найден
        </p>
        <Link
          to="/catalog"
          className="mt-4 inline-block border border-black px-6 py-2 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
        >
          В каталог
        </Link>
      </div>
    )
  }

  const related = getRelated(product.sku)
  const inCartQty = lines.find((line) => line.sku === product.sku)?.qty ?? 0
  const maxAddQty = Math.max(0, product.stock - inCartQty)
  const hasDiscount = product.oldPrice !== undefined

  return (
    <div className="px-4 py-8 md:px-6">
      {/* Хлебные крошки */}
      <nav aria-label="Хлебные крошки" className="text-xs uppercase tracking-widest text-neutral-500">
        <Link to="/" className="hover:bg-black hover:text-white px-1">Главная</Link>
        {' / '}
        <Link to="/catalog" className="hover:bg-black hover:text-white px-1">Каталог</Link>
        {' / '}
        <span className="text-black">{product.name}</span>
      </nav>

      <div className="mt-6 grid gap-8 md:grid-cols-2">
        {/* Фото */}
        <div className="border border-[#dcdcdc] bg-[#f3f3f3]">
          <img
            src={product.image}
            alt={product.name}
            className="aspect-square w-full object-cover"
          />
        </div>

        {/* Информация */}
        <div>
          <p className="text-xs tracking-[0.25em] text-neutral-500">
            {product.sku} · {product.category}
          </p>
          <h1 className="mt-2 text-2xl font-bold uppercase leading-tight tracking-tight md:text-3xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-baseline gap-3">
            <span
              className={`text-2xl font-bold tabular-nums ${
                hasDiscount ? 'text-[#e73b1d]' : ''
              }`}
            >
              {formatPrice(product.price)}
            </span>
            {hasDiscount && product.oldPrice && (
              <>
                <span className="text-sm text-neutral-500 line-through tabular-nums">
                  {formatPrice(product.oldPrice)}
                </span>
                <span className="bg-[#e73b1d] px-2 py-0.5 text-[11px] font-bold uppercase tracking-widest text-white">
                  −{discountPercent(product.price, product.oldPrice)}%
                </span>
              </>
            )}
          </div>

          <p className={`mt-3 text-xs uppercase tracking-widest ${
            product.stock > 0 ? 'text-neutral-500' : 'text-neutral-400'
          }`}>
            {product.stock > 0 ? `На складе: ${product.stock} шт.` : 'Недоступно'}
          </p>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-700">
            {product.description}
          </p>

          {/* Характеристики */}
          <table className="mt-6 w-full max-w-lg text-sm">
            <tbody>
              {Object.entries(product.specs).map(([key, value]) => (
                <tr key={key} className="border-t border-[#dcdcdc]">
                  <th className="py-2 pr-4 text-left font-normal uppercase tracking-wider text-neutral-500">
                    {key}
                  </th>
                  <td className="py-2 text-right">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Количество и покупка */}
          <div className="mt-6 flex max-w-lg flex-wrap items-stretch gap-2">
            <div className="flex items-center border border-black">
              <button
                onClick={() => setQty((v) => Math.max(1, v - 1))}
                aria-label="Уменьшить количество"
                className="flex h-11 w-11 items-center justify-center hover:bg-black hover:text-white transition-colors"
              >
                −
              </button>
              <span className="w-10 text-center text-sm tabular-nums">{qty}</span>
              <button
                onClick={() => setQty((v) => Math.min(maxAddQty, v + 1))}
                aria-label="Увеличить количество"
                disabled={qty >= maxAddQty}
                className="flex h-11 w-11 items-center justify-center hover:bg-black hover:text-white transition-colors disabled:cursor-not-allowed disabled:opacity-30"
              >
                +
              </button>
            </div>
            <button
              disabled={maxAddQty <= 0 || qty > maxAddQty}
              onClick={() => {
                add(product.sku, qty)
                setDrawerOpen(true)
              }}
              className="flex-1 bg-black px-6 py-3 text-xs font-bold uppercase tracking-[0.25em] text-white hover:bg-[#bbff00] hover:text-black transition-colors disabled:cursor-not-allowed disabled:opacity-40"
            >
              {maxAddQty <= 0 ? 'Нет в наличии' : 'В корзину'}
            </button>
          </div>
        </div>
      </div>

      {/* Смотрите также */}
      {related.length > 0 && (
        <section className="mt-12" aria-label="Похожие товары">
          <h2 className="mb-4 text-lg font-bold uppercase tracking-tight">
            Смотрите также
          </h2>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
            {related.map((p) => (
              <ProductCard key={p.sku} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
