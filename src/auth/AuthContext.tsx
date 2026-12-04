
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

export interface User {
  id: number
  name: string
  email: string
  phone: string
}
interface AuthValue {
  user: User | null
  loading: boolean
  register: (data: { name: string; email: string; password: string; phone?: string }) => Promise<void>
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  updateProfile: (data: { name: string; phone: string }) => Promise<void>
}
const AuthContext = createContext<AuthValue | null>(null)

async function request(path: string, body?: unknown) {
  const response = await fetch(`/api/${path}`, {
    method: body === undefined ? 'GET' : 'POST',
    headers: body === undefined ? undefined : { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: body === undefined ? undefined : JSON.stringify(body),
  })
  const raw = await response.text()
  let data: any
  try {
    data = raw ? JSON.parse(raw) : {}
  } catch {
    throw new Error('Сервер вернул не JSON. Запусти backend командой «python server.py» в папке app и открой сайт через npm run dev на порту 3000.')
  }
  if (!response.ok) throw new Error(data.error || `Ошибка сервера (${response.status})`)
  return data
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  useEffect(() => {
    request('me').then((d) => setUser(d.user)).catch(() => setUser(null)).finally(() => setLoading(false))
  }, [])
  const value = useMemo<AuthValue>(() => ({
    user, loading,
    register: async (data) => { const d = await request('register', data); setUser(d.user) },
    login: async (email, password) => { const d = await request('login', { email, password }); setUser(d.user) },
    logout: async () => { await request('logout', {}); setUser(null) },
    updateProfile: async (data) => { const d = await request('profile', data); setUser(d.user) },
  }), [user, loading])
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
export function useAuth() {
  const value = useContext(AuthContext)
  if (!value) throw new Error('useAuth должен использоваться внутри AuthProvider')
  return value
}
