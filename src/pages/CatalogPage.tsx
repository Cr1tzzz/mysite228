// ─── Каталог ──────────────────────────────────────────────────────────
// Фильтры: категория, поисковый запрос, сортировка по цене.
// Состояние фильтров хранится в URL-параметрах — ссылку на подборку
// можно скопировать и отправить, а при обновлении страницы фильтры не сбросятся.

import { useSearchParams } from 'react-router'
import ProductCard from '../components/ProductCard'
import { PRODUCTS } from '../data/products'
import { CATEGORIES } from '../types'

type SortKey = 'default' | 'cheap' | 'expensive' | 'sale'

const SORTS: { key: SortKey; label: string }[] = [
  { key: 'default', label: 'Сначала основное' },
  { key: 'cheap', label: 'Дешевле' },
  { key: 'expensive', label: 'Дороже' },
  { key: 'sale', label: 'Со скидкой' },
]

export default function CatalogPage() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('cat') ?? ''
  const q = (params.get('q') ?? '').trim().toLowerCase()
  const sort = (params.get('sort') ?? 'default') as SortKey

  function update(patch: Record<string, string | null>) {
    const next = new URLSearchParams(params)
    for (const [key, value] of Object.entries(patch)) {
      if (value === null || value === '') next.delete(key)
      else next.set(key, value)
    }
    setParams(next)
  }

  const filtered = PRODUCTS.filter(
    (p) =>
      (!cat || p.category === cat) &&
      (!q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q))
  )

  const sorted = [...filtered].sort((a, b) => {
    switch (sort) {
      case 'cheap':
        return a.price - b.price
      case 'expensive':
        return b.price - a.price
      case 'sale':
        return Number(b.oldPrice !== undefined) - Number(a.oldPrice !== undefined)
      default:
        return 0
    }
  })

  return (
    <div className="px-4 py-8 md:px-6">
      <h1 className="text-2xl font-bold uppercase tracking-tight">Каталог</h1>

      {/* Категории */}
      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Фильтр по категории">
        <button
          onClick={() => update({ cat: null })}
          aria-pressed={!cat}
          className={`border border-black px-4 py-2 text-xs uppercase tracking-widest transition-colors ${
            !cat ? 'bg-black text-white' : 'hover:bg-[#dcdcdc]'
          }`}
        >
          Все
        </button>
        {CATEGORIES.map((c) => (
          <button
            key={c}
            onClick={() => update({ cat: c })}
            aria-pressed={cat === c}
            className={`border border-black px-4 py-2 text-xs uppercase tracking-widest transition-colors ${
              cat === c ? 'bg-black text-white' : 'hover:bg-[#dcdcdc]'
            }`}
          >
            {c.toLowerCase()}
          </button>
        ))}
      </div>

      {/* Поиск и сортировка */}
      <div className="mt-4 flex flex-col gap-3 md:flex-row md:items-center">
        <input
          value={params.get('q') ?? ''}
          onChange={(e) => update({ q: e.target.value || null })}
          placeholder="ПОИСК ПО НАЗВАНИЮ ИЛИ АРТИКУЛУ"
          aria-label="Поиск по каталогу"
          className="w-full border border-black bg-white px-3 py-2 text-xs uppercase tracking-widest placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#bbff00] md:max-w-sm"
        />
        <label className="flex items-center gap-2 text-xs uppercase tracking-widest">
          Сортировка
          <select
            value={sort}
            onChange={(e) => update({ sort: e.target.value })}
            className="border border-black bg-white px-2 py-2 text-xs uppercase tracking-widest focus:outline-none focus:ring-2 focus:ring-[#bbff00]"
          >
            {SORTS.map((s) => (
              <option key={s.key} value={s.key}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
        <p className="text-xs uppercase tracking-widest text-neutral-500 md:ml-auto">
          Найдено: {sorted.length}
        </p>
      </div>

      {/* Сетка товаров */}
      {sorted.length > 0 ? (
        <div className="mt-6 grid grid-cols-2 gap-2 md:grid-cols-3 lg:grid-cols-4">
          {sorted.map((p) => (
            <ProductCard key={p.sku} product={p} />
          ))}
        </div>
      ) : (
        <div className="mt-6 border border-[#dcdcdc] p-10 text-center">
          <p className="text-sm uppercase tracking-widest text-neutral-500">
            Ничего не найдено
          </p>
          <button
            onClick={() => setParams(new URLSearchParams())}
            className="mt-4 border border-black px-6 py-2 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
          >
            Сбросить фильтры
          </button>
        </div>
      )}
    </div>
  )
}
