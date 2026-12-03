import type { MenuCategory } from './content';

// Демонстрационные позиции. Перед публикацией заменить подтверждённым меню,
// составом, аллергенами и ценами конкретного заведения.
export const menuCategories: MenuCategory[] = [
  {
    id: 'coffee',
    label: 'Кофе',
    note: 'Пример структуры кофейной карты — не фактическое меню.',
    items: [
      { id: 'espresso', name: 'Эспрессо', description: 'Короткий кофейный напиток', price: 180 },
      { id: 'americano', name: 'Американо', description: 'Эспрессо и горячая вода', price: 210 },
      { id: 'cappuccino', name: 'Капучино', description: 'Эспрессо и молоко', price: 260, marker: 'ПРИМЕР' },
      { id: 'flat-white', name: 'Флэт уайт', description: 'Кофейный напиток с молоком', price: 290 },
    ],
  },
  {
    id: 'tea',
    label: 'Чай и другое',
    note: 'Пример категории — ассортимент необходимо уточнить.',
    items: [
      { id: 'earl-grey', name: 'Эрл грей', description: 'Пример позиции', price: 240 },
      { id: 'herbal', name: 'Травяной сбор', description: 'Состав не подтверждён', price: 250 },
      { id: 'cocoa', name: 'Какао', description: 'Пример позиции', price: 280 },
    ],
  },
  {
    id: 'hot',
    label: 'Горячие блюда',
    note: 'Пример категории — блюда и состав не подтверждены.',
    items: [
      { id: 'omelette', name: 'Омлет', description: 'Пример позиции', price: 390 },
      { id: 'soup', name: 'Суп дня', description: 'Пример позиции', price: 360 },
      { id: 'toast', name: 'Тёплый тост', description: 'Пример позиции', price: 420 },
    ],
  },
  {
    id: 'desserts',
    label: 'Выпечка и десерты',
    note: 'Пример категории — наличие необходимо подтвердить.',
    items: [
      { id: 'croissant', name: 'Круассан', description: 'Пример позиции', price: 210 },
      { id: 'cheesecake', name: 'Чизкейк', description: 'Пример позиции', price: 320 },
      { id: 'cookie', name: 'Печенье', description: 'Пример позиции', price: 150 },
    ],
  },
];
