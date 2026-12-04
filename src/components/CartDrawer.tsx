// ─── Выдвижная панель корзины ────────────────────────────────────────
// Выезжает справа поверх страницы. Закрывается крестиком, кликом по
// затемнению или клавишей Esc.

import { useEffect } from 'react'
import { Link } from 'react-router'
import { useCart } from '../store/CartContext'
import { formatPrice } from '../lib/format'

export default function CartDrawer() {
  const { lines, subtotal, drawerOpen, setDrawerOpen, remove, setQty } =
    useCart()

  // Esc закрывает панель
  useEffect(() => {
    if (!drawerOpen) return
    function onKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setDrawerOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [drawerOpen, setDrawerOpen])

  if (!drawerOpen) return null

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Корзина">
      {/* Затемнение — клик закрывает */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={() => setDrawerOpen(false)}
      />

      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-white">
        <div className="flex h-14 items-center justify-between border-b border-black px-4">
          <h2 className="text-sm font-bold uppercase tracking-[0.25em]">
            Корзина
          </h2>
          <button
            onClick={() => setDrawerOpen(false)}
            aria-label="Закрыть корзину"
            className="flex h-10 w-10 items-center justify-center text-xl hover:bg-black hover:text-white transition-colors"
          >
            ×
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="text-sm uppercase tracking-widest text-neutral-500">
              Корзина пуста
            </p>
            <Link
              to="/catalog"
              onClick={() => setDrawerOpen(false)}
              className="border border-black px-6 py-2 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
            >
              Перейти в каталог
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-[#dcdcdc] overflow-y-auto">
              {lines.map((line) => (
                <li key={line.sku} className="flex gap-3 p-4">
                  <img
                    src={line.product.image}
                    alt={line.product.name}
                    className="h-20 w-20 shrink-0 border border-[#dcdcdc] object-cover"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <p className="truncate text-xs uppercase tracking-wider">
                      {line.product.name}
                    </p>
                    <p className="mt-0.5 text-sm font-bold tabular-nums">
                      {formatPrice(line.product.price)}
                    </p>
                    <div className="mt-auto flex items-center gap-2 pt-2">
                      <button
                        onClick={() => setQty(line.sku, line.qty - 1)}
                        aria-label={`Уменьшить количество: ${line.product.name}`}
                        className="flex h-8 w-8 items-center justify-center border border-black hover:bg-black hover:text-white transition-colors"
                      >
                        −
                      </button>
                      <span className="w-8 text-center text-sm tabular-nums">
                        {line.qty}
                      </span>
                      <button
                        onClick={() => setQty(line.sku, line.qty + 1)}
                        aria-label={`Увеличить количество: ${line.product.name}`}
                        className="flex h-8 w-8 items-center justify-center border border-black hover:bg-black hover:text-white transition-colors"
                      >
                        +
                      </button>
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

            <div className="border-t border-black p-4">
              <div className="mb-3 flex justify-between text-sm">
                <span className="uppercase tracking-widest">Итого</span>
                <span className="font-bold tabular-nums">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <Link
                to="/checkout"
                onClick={() => setDrawerOpen(false)}
                className="block bg-black py-3 text-center text-xs font-bold uppercase tracking-[0.25em] text-white hover:bg-[#bbff00] hover:text-black transition-colors"
              >
                Оформить заказ
              </Link>
            </div>
          </>
        )}
      </aside>
    </div>
  )
}
