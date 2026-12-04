// ─── Шапка: липкая чёрная планка ─────────────────────────────────────
// Слева логотип, по центру поиск, справа навигация и корзина со счётчиком.
// На мобильных — кнопка-«гамбургер», открывающая полноширинное меню.

import { useState } from 'react'
import { Link, NavLink } from 'react-router'
import { useCart } from '../store/CartContext'
import { useAuth } from '../auth/AuthContext'

function CartIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M5 8h14l-1.2 12H6.2L5 8z" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" />
    </svg>
  )
}

export default function Header() {
  const { count, setDrawerOpen } = useCart()
  const { user } = useAuth()
  const [menuOpen, setMenuOpen] = useState(false)
  const [query, setQuery] = useState('')

  function submitSearch(e: React.FormEvent) {
    e.preventDefault()
    const q = query.trim()
    setMenuOpen(false)
    window.location.hash = q ? `#/catalog?q=${encodeURIComponent(q)}` : '#/catalog'
  }

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 h-14 inline-flex items-center text-xs uppercase tracking-widest transition-colors ${
      isActive ? 'bg-white text-black' : 'text-[#dcdcdc] hover:text-white'
    }`

  return (
    <header className="sticky top-0 z-40 bg-black text-white">
      <div className="flex h-14 items-stretch">
        {/* Логотип */}
        <Link
          to="/"
          className="flex items-center px-4 text-lg font-bold uppercase tracking-[0.3em] hover:bg-white hover:text-black transition-colors"
        >
          Вещь
        </Link>

        {/* Поиск — десктоп */}
        <form
          onSubmit={submitSearch}
          className="hidden md:flex flex-1 items-center px-4"
          role="search"
        >
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ПОИСК ПО КАТАЛОГУ"
            aria-label="Поиск по каталогу"
            className="w-full max-w-md bg-white text-black px-3 py-1.5 text-xs uppercase tracking-widest placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#bbff00]"
          />
        </form>

        {/* Навигация — десктоп */}
        <nav className="hidden md:flex items-stretch" aria-label="Основная навигация">
          <NavLink to="/catalog" className={navLinkClass}>
            Каталог
          </NavLink>
          <NavLink to="/orders" className={navLinkClass}>
            Заказы
          </NavLink>
          <NavLink to={user ? "/profile" : "/login"} className={navLinkClass}>
            {user ? "Профиль" : "Войти"}
          </NavLink>
        </nav>

        {/* Гамбургер — мобильный */}
        <button
          className="md:hidden ml-auto flex w-14 flex-col items-center justify-center gap-1.5"
          onClick={() => setMenuOpen((v) => !v)}
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
        >
          <span
            className={`block h-0.5 w-6 bg-white transition-transform duration-300 ${
              menuOpen ? 'translate-y-2 rotate-45' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-opacity duration-300 ${
              menuOpen ? 'opacity-0' : ''
            }`}
          />
          <span
            className={`block h-0.5 w-6 bg-white transition-transform duration-300 ${
              menuOpen ? '-translate-y-2 -rotate-45' : ''
            }`}
          />
        </button>

        {/* Корзина */}
        <button
          onClick={() => setDrawerOpen(true)}
          className="relative flex w-14 items-center justify-center hover:bg-white hover:text-black transition-colors"
          aria-label={`Открыть корзину, товаров: ${count}`}
        >
          <CartIcon />
          {count > 0 && (
            <span className="absolute right-1.5 top-1.5 flex h-4 min-w-4 items-center justify-center bg-[#bbff00] px-1 text-[10px] font-bold text-black">
              {count}
            </span>
          )}
        </button>
      </div>

      {/* Мобильное меню — выпадает из шапки */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#dcdcdc]">
          <form onSubmit={submitSearch} className="p-3" role="search">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="ПОИСК ПО КАТАЛОГУ"
              aria-label="Поиск по каталогу"
              className="w-full bg-white px-3 py-2 text-sm uppercase tracking-widest text-black placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#bbff00]"
            />
          </form>
          <nav aria-label="Мобильная навигация">
            <NavLink
              to="/catalog"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex h-12 items-center border-t border-[#dcdcdc] px-4 text-sm uppercase tracking-widest ${
                  isActive ? 'bg-white text-black' : 'text-[#eeeeee] hover:bg-[#eeeeee] hover:text-black'
                }`
              }
            >
              Каталог
            </NavLink>
            <NavLink
              to="/orders"
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `flex h-12 items-center border-t border-[#dcdcdc] px-4 text-sm uppercase tracking-widest ${
                  isActive ? 'bg-white text-black' : 'text-[#eeeeee] hover:bg-[#eeeeee] hover:text-black'
                }`
              }
            >
              Заказы
            </NavLink>
            <NavLink to={user ? "/profile" : "/login"} onClick={() => setMenuOpen(false)} className="flex h-12 items-center border-t border-[#dcdcdc] px-4 text-sm uppercase tracking-widest text-[#eeeeee]">
              {user ? "Личный профиль" : "Войти"}
            </NavLink>
          </nav>
        </div>
      )}
    </header>
  )
}
