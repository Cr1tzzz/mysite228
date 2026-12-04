// ─── Страница 404 ─────────────────────────────────────────────────────

import { Link } from 'react-router'

export default function NotFoundPage() {
  return (
    <div className="px-4 py-24 text-center">
      <p className="text-6xl font-bold tracking-tight">404</p>
      <p className="mt-4 text-sm uppercase tracking-widest text-neutral-500">
        Такой страницы не существует
      </p>
      <Link
        to="/"
        className="mt-8 inline-block border border-black px-6 py-2 text-xs uppercase tracking-widest hover:bg-black hover:text-white transition-colors"
      >
        На главную
      </Link>
    </div>
  )
}
