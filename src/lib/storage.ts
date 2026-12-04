// ─── Типизированная обёртка над localStorage ──────────────────────────
// localStorage хранит только строки. Эти две функции сериализуют/парсят
// JSON и безопасно отрабатывают повреждённые данные и приватный режим.

export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw) as T
  } catch {
    // Повреждённый JSON или недоступное хранилище — возвращаем значение по умолчанию
    return fallback
  }
}

export function saveJSON<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Хранилище недоступно (приватный режим, переполнение) — просто не сохраняем
  }
}
