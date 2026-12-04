// ─── Главный слайдер ─────────────────────────────────────────────────
// Три слайда сменяются кроссфейдом по таймеру. Соотношение сторон:
// 6/3 на десктопе, 1/1 на мобильном. Управление — кнопками и точками,
// всё доступно с клавиатуры.

import { useEffect, useState } from 'react'
import slideTools from '../assets/hero/slide-tools.jpg'
import slideWalk from '../assets/hero/slide-walk.jpg'
import slideWorkbench from '../assets/hero/slide-workbench.jpg'

const SLIDES = [
  { src: slideTools, tag: 'НОСИ С СОБОЙ', note: 'Инструменты на каждый день' },
  { src: slideWalk, tag: 'БРЕЗЕНТ И КОЖА', note: 'Сумки, которые переживут моду' },
  { src: slideWorkbench, tag: 'СТАЛЬ И ЛАТУНЬ', note: 'Режущий инструмент и свет' },
]

export default function Hero() {
  const [index, setIndex] = useState(0)

  // Автосмена слайда каждые 6 секунд; таймер сбрасывается при ручном выборе
  useEffect(() => {
    const timer = setInterval(
      () => setIndex((i) => (i + 1) % SLIDES.length),
      6000
    )
    return () => clearInterval(timer)
  }, [index])

  return (
    <section aria-label="Главные товары" className="relative">
      <div className="relative aspect-square md:aspect-[2/1] overflow-hidden bg-[#f3f3f3]">
        {SLIDES.map((slide, i) => (
          <div
            key={slide.tag}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === index ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
            aria-hidden={i !== index}
          >
            <img
              src={slide.src}
              alt={slide.note}
              className="h-full w-full object-cover"
              loading={i === 0 ? 'eager' : 'lazy'}
            />
            {/* Подпись поверх слайда */}
            <div className="absolute left-4 top-4 md:left-6 md:top-6">
              <p className="inline-block bg-black px-3 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-white">
                {slide.tag}
              </p>
              <p className="mt-2 inline-block bg-white px-3 py-1.5 text-xs uppercase tracking-widest text-black">
                {slide.note}
              </p>
            </div>
          </div>
        ))}

        {/* Стрелки */}
        <button
          onClick={() =>
            setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length)
          }
          aria-label="Предыдущий слайд"
          className="absolute left-0 top-1/2 z-20 flex h-12 w-10 -translate-y-1/2 items-center justify-center bg-black/60 text-white hover:bg-[#bbff00] hover:text-black transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#bbff00]"
        >
          ←
        </button>
        <button
          onClick={() => setIndex((i) => (i + 1) % SLIDES.length)}
          aria-label="Следующий слайд"
          className="absolute right-0 top-1/2 z-20 flex h-12 w-10 -translate-y-1/2 items-center justify-center bg-black/60 text-white hover:bg-[#bbff00] hover:text-black transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#bbff00]"
        >
          →
        </button>
      </div>

      {/* Точки-переключатели */}
      <div className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 gap-2">
        {SLIDES.map((slide, i) => (
          <button
            key={slide.tag}
            onClick={() => setIndex(i)}
            aria-label={`Слайд ${i + 1}: ${slide.tag}`}
            aria-current={i === index}
            className={`h-2.5 w-8 border border-black transition-colors ${
              i === index ? 'bg-[#bbff00]' : 'bg-white hover:bg-[#dcdcdc]'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
