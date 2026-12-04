// ─── Главная страница ─────────────────────────────────────────────────
// Слайдер + манифест магазина + товары с ярлыками (новинки/хиты/распродажа).

import { Link } from 'react-router'
import Hero from '../components/Hero'
import ProductCard from '../components/ProductCard'
import { PRODUCTS } from '../data/products'
import { CATEGORIES } from '../types'

export default function Home() {
  const featured = PRODUCTS.filter((p) => p.badge)

  return (
    <>
      <Hero />

      {/* Манифест */}
      <section className="border-b border-[#dcdcdc] px-4 py-10 md:px-6">
        <h1 className="max-w-3xl text-2xl font-bold uppercase leading-tight tracking-tight md:text-4xl">
          Вещи, которые не придётся выбрасывать
        </h1>
        <p className="mt-4 max-w-xl text-sm leading-relaxed text-neutral-600">
          Мы выбираем предметы из металла, кожи и плотного брезента. Каждый
          товар в каталоге — с честным описанием материалов и сроком службы,
          который измеряется десятилетиями.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              to={`/catalog?cat=${encodeURIComponent(c)}`}
              className="border border-black px-4 py-2 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
            >
              {c.toLowerCase()}
            </Link>
          ))}
        </div>
      </section>

      {/* Избранное каталога */}
      <section className="px-4 py-10 md:px-6" aria-label="Избранные товары">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-lg font-bold uppercase tracking-tight">
            Отобранное
          </h2>
          <Link
            to="/catalog"
            className="text-xs uppercase tracking-widest underline underline-offset-4 hover:bg-black hover:text-white"
          >
            Весь каталог →
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
          {featured.map((p) => (
            <ProductCard key={p.sku} product={p} />
          ))}
        </div>
      </section>
    </>
  )
}
