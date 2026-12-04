// ─── PWA: регистрация service worker ─────────────────────────────────
// SW кеширует статику (JS/CSS/картинки), чтобы приложение открывалось
// быстрее при повторном визите и работало без сети. HTML всегда
// запрашивается из сети (network-first) — иначе после обновления сайта
// посетители бы видели старую версию.

export function registerServiceWorker() {
  if (!('serviceWorker' in navigator)) return
  window.addEventListener('load', () => {
    navigator.serviceWorker.register(`${import.meta.env.BASE_URL}sw.js`).catch(() => {
      // SW недоступен (старый браузер, приватный режим) — приложение работает без него
    })
  })
}
