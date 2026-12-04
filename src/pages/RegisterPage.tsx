import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  function field(key: keyof typeof form, value: string) {
    setForm((v) => ({ ...v, [key]: value }))
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (form.password.length < 4) {
      return setError('Пароль должен содержать минимум 4 символа')
    }
    setBusy(true)
    try {
      await register({
        name: form.name,
        email: form.email,
        phone: '',
        password: form.password,
      })
      navigate('/profile')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Ошибка регистрации')
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="text-2xl font-bold uppercase">Регистрация</h1>
      <form onSubmit={submit} className="mt-6 space-y-4">
        {(
          [
            ['name', 'Имя', 'text'],
            ['email', 'Email', 'email'],
            ['password', 'Пароль (от 4 символов)', 'password'],
          ] as const
        ).map(([key, label, type]) => (
          <label key={key} className="block text-xs uppercase tracking-widest">
            {label}
            <input
              required
              type={type}
              value={form[key]}
              onChange={(e) => field(key, e.target.value)}
              minLength={key === 'password' ? 4 : undefined}
              className="mt-2 w-full border border-black px-3 py-3 text-sm"
            />
          </label>
        ))}
        {error && (
          <p role="alert" className="text-sm text-[#e73b1d]">
            {error}
          </p>
        )}
        <button
          disabled={busy}
          className="w-full bg-black py-3 text-xs font-bold uppercase tracking-widest text-white disabled:opacity-50"
        >
          {busy ? 'Создаём аккаунт…' : 'Создать аккаунт'}
        </button>
      </form>
      <p className="mt-5 text-sm">
        Уже есть аккаунт?{' '}
        <Link className="underline" to="/login">
          Войти
        </Link>
      </p>
    </div>
  )
}
