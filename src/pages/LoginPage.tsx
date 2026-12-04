
import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError(''); setBusy(true)
    try { await login(email, password); navigate('/profile') }
    catch (err) { setError(err instanceof Error ? err.message : 'Ошибка входа') }
    finally { setBusy(false) }
  }
  return <div className="mx-auto max-w-md px-4 py-12">
    <h1 className="text-2xl font-bold uppercase">Вход</h1>
    <form onSubmit={submit} className="mt-6 space-y-4">
      <label className="block text-xs uppercase tracking-widest">Email<input required type="email" value={email} onChange={e=>setEmail(e.target.value)} className="mt-2 w-full border border-black px-3 py-3 text-sm"/></label>
      <label className="block text-xs uppercase tracking-widest">Пароль<input required type="password" value={password} onChange={e=>setPassword(e.target.value)} className="mt-2 w-full border border-black px-3 py-3 text-sm"/></label>
      {error && <p role="alert" className="text-sm text-[#e73b1d]">{error}</p>}
      <button disabled={busy} className="w-full bg-black py-3 text-xs font-bold uppercase tracking-widest text-white disabled:opacity-50">{busy?'Входим…':'Войти'}</button>
    </form>
    <p className="mt-5 text-sm">Нет аккаунта? <Link className="underline" to="/register">Зарегистрироваться</Link></p>
  </div>
}
