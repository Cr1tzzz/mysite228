// ─── Подвал ───────────────────────────────────────────────────────────

import { Link } from 'react-router'
import { CATEGORIES } from '../types'

export default function Footer() {
  return (
    <footer className="mt-12 bg-black text-white">
      <div className="grid gap-8 px-4 py-10 md:grid-cols-3 md:px-6">
        <div>
          <p className="text-lg font-bold uppercase tracking-[0.3em]">Вещь</p>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#dcdcdc]">
            Магазин предметов, которые остаются. Металл, кожа, брезент —
            ничего лишнего, всё на десятилетия.
          </p>
        </div>
        <nav aria-label="Категории в подвале">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8d9092]">
            Каталог
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <Link
                  to={`/catalog?cat=${encodeURIComponent(c)}`}
                  className="uppercase tracking-wider text-[#eeeeee] hover:bg-white hover:text-black px-1 transition-colors"
                >
                  {c.toLowerCase()}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8d9092]">
            Контакты
          </p>
          <ul className="mt-3 space-y-2 text-sm text-[#eeeeee]">
            <li>store@vesh.example</li>
            <li>+7 (000) 123-45-67</li>
            <li>Москва, Складская наб., 1</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-[#313942] px-4 py-4 text-[11px] uppercase tracking-widest text-[#8d9092] md:px-6">
        Учебный проект · React + TypeScript + Vite
      </div>
    </footer>
  )
}
