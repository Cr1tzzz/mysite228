
import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { useOrders } from '../store/OrderContext'
import { formatPrice } from '../lib/format'

export default function ProfilePage() {
  const { user, loading, logout, updateProfile } = useAuth()
  const { orders } = useOrders()
  const navigate = useNavigate()
  const [name,setName]=useState(user?.name ?? '')
  const [phone,setPhone]=useState(user?.phone ?? '')
  useEffect(() => { if (user) { setName(user.name); setPhone(user.phone) } }, [user])
  const [message,setMessage]=useState('')
  const [error,setError]=useState('')
  if (loading) return <div className="px-4 py-16">Загрузка профиля…</div>
  if (!user) return <div className="px-4 py-16 text-center"><p>Войдите, чтобы открыть личный профиль.</p><Link className="mt-4 inline-block underline" to="/login">Перейти ко входу</Link></div>
  async function save(e: React.FormEvent) {
    e.preventDefault(); setError(''); setMessage('')
    try { await updateProfile({name,phone}); setMessage('Данные профиля сохранены') }
    catch(err) { setError(err instanceof Error ? err.message : 'Не удалось сохранить') }
  }
  return <div className="mx-auto max-w-3xl px-4 py-10">
    <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-bold uppercase">Личный профиль</h1><button onClick={async()=>{await logout();navigate('/')}} className="border border-black px-4 py-2 text-xs uppercase tracking-widest">Выйти</button></div>
    <form onSubmit={save} className="mt-7 grid gap-4 border border-black p-5">
      <p className="text-xs uppercase tracking-widest text-neutral-500">Данные аккаунта</p>
      <label className="text-xs uppercase tracking-widest">Имя<input value={name} onChange={e=>setName(e.target.value)} required minLength={2} className="mt-2 w-full border border-black px-3 py-3 text-sm"/></label>
      <label className="text-xs uppercase tracking-widest">Email<input value={user.email} readOnly className="mt-2 w-full border border-neutral-300 bg-neutral-100 px-3 py-3 text-sm"/></label>
      <label className="text-xs uppercase tracking-widest">Телефон<input value={phone} onChange={e=>setPhone(e.target.value)} className="mt-2 w-full border border-black px-3 py-3 text-sm"/></label>
      {message && <p className="text-sm">{message}</p>}{error && <p className="text-sm text-[#e73b1d]">{error}</p>}
      <button className="bg-black px-5 py-3 text-xs font-bold uppercase tracking-widest text-white">Сохранить изменения</button>
    </form>
    <section className="mt-9"><h2 className="text-lg font-bold uppercase">История заказов в этом браузере</h2>
      {orders.length===0?<p className="mt-3 text-sm text-neutral-500">Заказов пока нет.</p>:<ul className="mt-4 space-y-3">{orders.map(o=><li key={o.id} className="flex justify-between border border-neutral-300 p-4 text-sm"><span>{o.id} · {new Date(o.createdAt).toLocaleDateString('ru-RU')}</span><b>{formatPrice(o.total)}</b></li>)}</ul>}
      <Link to="/orders" className="mt-4 inline-block text-xs uppercase underline tracking-widest">Открыть все заказы</Link>
    </section>
  </div>
}
