// ─── Каталог товаров ─────────────────────────────────────────────────

import type { Product } from '../types'

import penFountain from '../assets/products/pen-fountain.jpg'
import pencilMechanical from '../assets/products/pencil-mechanical.jpg'
import knifeFolding from '../assets/products/knife-folding.jpg'
import multitool from '../assets/products/multitool.jpg'
import backpackCanvas from '../assets/products/backpack-canvas.jpg'
import toteLeather from '../assets/products/tote-leather.jpg'
import walletBifold from '../assets/products/wallet-bifold.jpg'
import watchMechanical from '../assets/products/watch-mechanical.jpg'
import watchField from '../assets/products/watch-field.jpg'
import flashlightBrass from '../assets/products/flashlight-brass.jpg'
import thermosSteel from '../assets/products/thermos-steel.jpg'
import notebookCanvas from '../assets/products/notebook-canvas.jpg'

export const PRODUCTS: Product[] = [
  {
    sku: 'VSH-001',
    stock: 20,
    name: 'Ручка перьевая «Москва»',
    category: 'РУЧКИ',
    price: 4800,
    badge: 'НОВИНКА',
    description:
      'Перьевая ручка из латуни с матовым чёрным грипом. Пишущий узел средней жёсткости, заправка картриджем или конвертером. Тяжесть в руке — намеренная: эта ручка рассчитана на десятилетия.',
    specs: {
      Материал: 'латунь, сталь',
      'Вес, г': '42',
      Производство: 'Россия',
      Гарантия: '25 лет',
    },
    image: penFountain,
  },
  {
    sku: 'VSH-002',
    stock: 14,
    name: 'Карандаш «Верстак»',
    category: 'РУЧКИ',
    price: 2400,
    description:
      'Механический карандаш из фрезерованного алюминия с накаткой на корпусе. Механизм металлический, без пластика — не расшатается через год использования.',
    specs: {
      Материал: 'анодированный алюминий',
      'Вес, г': '28',
      'Толщина грифеля': '0.5 мм',
      Производство: 'Россия',
    },
    image: pencilMechanical,
  },
  {
    sku: 'VSH-012',
    stock: 25,
    name: 'Блокнот «Полевой»',
    category: 'РУЧКИ',
    price: 1800,
    badge: 'ХИТ',
    description:
      'Полевой блокнот в обложке из вощёного брезента. Резинка-фиксатор, внутренний карман. Бумага 100 г/м² — не просвечивает перьевой ручкой.',
    specs: {
      Обложка: 'вощёный брезент',
      'Листов, шт': '192',
      'Размер, мм': '130 × 210',
      Бумага: '100 г/м², кремовая',
    },
    image: notebookCanvas,
  },
  {
    sku: 'VSH-003',
    stock: 6,
    name: 'Нож складной «Тайга»',
    category: 'НОЖИ',
    price: 6900,
    description:
      'Складной нож со стальным клинком 95Х18 и рукоятью из массива ольхи. Шайбы бронзовые — ход плавный и не люфтит. Фиксация лайнерлок.',
    specs: {
      Сталь: '95Х18',
      'Длина клинка, мм': '87',
      Рукоять: 'ольха, массив',
      Производство: 'Россия',
    },
    image: knifeFolding,
  },
  {
    sku: 'VSH-004',
    stock: 9,
    name: 'Мультитул «Десятка»',
    category: 'НОЖИ',
    price: 5200,
    description:
      'Десять инструментов в стальном корпусе: пассатижи, нож, открывашки, отвёртки, пила по дереву. Всё раскладывается одной рукой.',
    specs: {
      Материал: 'нержавеющая сталь 420',
      'Инструментов': '10',
      'Вес, г': '180',
      Чехол: 'в комплекте',
    },
    image: multitool,
  },
  {
    sku: 'VSH-005',
    stock: 4,
    name: 'Рюкзак «Север»',
    category: 'СУМКИ',
    price: 12400,
    oldPrice: 14900,
    badge: 'РАСПРОДАЖА',
    description:
      'Рюкзак из плотного вощёного брезента с кожаными лямками. Вмещает 18 литров, дно усилено двойным слоем. Чем больше носите — тем красивее смотрится.',
    specs: {
      Материал: 'брезент 18 унций, кожа',
      'Объём, л': '18',
      'Вес, г': '1150',
      Фурнитура: 'латунь',
    },
    image: backpackCanvas,
  },
  {
    sku: 'VSH-006',
    stock: 3,
    name: 'Сумка «Кофра»',
    category: 'СУМКИ',
    price: 15800,
    badge: 'ХИТ',
    description:
      'Жёсткая сумка-шоппер из растительно дублёной кожи. Держит форму, вмещает ноутбук 15". Ручки прошиты кордной нитью.',
    specs: {
      Материал: 'кожа растительного дубления',
      'Вместимость': 'ноутбук 15"',
      'Вес, г': '1400',
      Производство: 'Россия',
    },
    image: toteLeather,
  },
  {
    sku: 'VSH-008',
    stock: 2,
    name: 'Часы «Белые сутки»',
    category: 'ЧАСЫ',
    price: 28500,
    badge: 'НОВИНКА',
    description:
      'Механические часы с ручным заводом. Кремовый циферблат, сапфировое стекло, кожаный ремешок. Запас хода — 41 час.',
    specs: {
      Механизм: 'механика, ручной завод',
      Стекло: 'сапфировое',
      'Запас хода, ч': '41',
      'Водозащита': '5 АТМ',
    },
    image: watchMechanical,
  },
  {
    sku: 'VSH-009',
    stock: 7,
    name: 'Часы «Полевые»',
    category: 'ЧАСЫ',
    price: 9700,
    oldPrice: 11900,
    badge: 'РАСПРОДАЖА',
    description:
      'Полевые часы с матовым чёрным циферблатом и нейлоновым ремешком. Кварцевый механизм, люминесцентные метки — читаются в темноте.',
    specs: {
      Механизм: 'кварц',
      'Диаметр, мм': '38',
      Ремешок: 'нейлон NATO',
      'Водозащита': '10 АТМ',
    },
    image: watchField,
  },
  {
    sku: 'VSH-007',
    stock: 12,
    name: 'Портмоне «Двойное»',
    category: 'АКСЕССУАРЫ',
    price: 4200,
    description:
      'Раздвоенное портмоне из толстой кожи. Шесть карманов для карт, отделение для монет на кнопке. Со временем темнеет и приобретает характер владельца.',
    specs: {
      Материал: 'кожа, растительное дубление',
      'Карманов для карт': '6',
      'Вес, г': '95',
      Производство: 'Россия',
    },
    image: walletBifold,
  },
  {
    sku: 'VSH-010',
    stock: 15,
    name: 'Фонарь «Латунный»',
    category: 'АКСЕССУАРЫ',
    price: 3600,
    description:
      'Карманный фонарь из латуни с накаткой на корпусе. Световой поток 220 люмен, питание от одной АА-батарейки. Латунь со временем покрывается благородной патиной.',
    specs: {
      Материал: 'латунь',
      'Световой поток, лм': '220',
      Питание: '1 × AA',
      'Вес, г': '78',
    },
    image: flashlightBrass,
  },
  {
    sku: 'VSH-011',
    stock: 8,
    name: 'Термос «Станция»',
    category: 'АКСЕССУАРЫ',
    price: 3900,
    description:
      'Термос из матовой стали с двойной вакуумной стенкой. Держит тепло 12 часов, крышка-чашка из бамбука. Объём — пол-литра.',
    specs: {
      Материал: 'сталь 18/8, бамбук',
      'Объём, л': '0.5',
      'Тепло, ч': '12',
      'Вес, г': '390',
    },
    image: thermosSteel,
  },
]

export function getProduct(sku: string): Product | undefined {
  return PRODUCTS.find((p) => p.sku === sku)
}

/** Товары той же категории — для блока «Смотрите также» */
export function getRelated(sku: string, limit = 3): Product[] {
  const current = getProduct(sku)
  if (!current) return []
  return PRODUCTS.filter(
    (p) => p.sku !== sku && p.category === current.category
  ).slice(0, limit)
}
