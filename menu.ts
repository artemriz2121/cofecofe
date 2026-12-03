import type { MenuCategory } from '../types/content';

// Демонстрационные позиции. Перед публикацией заменить реальными названиями,
// составом, аллергенами и ценами из утверждённого меню заведения.
export const menuCategories: MenuCategory[] = [
  {
    id: 'coffee',
    label: 'Кофе',
    note: 'Эспрессо, молоко и несколько способов заваривания.',
    items: [
      { id: 'espresso', name: 'Эспрессо', description: 'Короткий, плотный, без лишних слов', price: 180 },
      { id: 'americano', name: 'Американо', description: 'Эспрессо и горячая вода', price: 210 },
      { id: 'cappuccino', name: 'Капучино', description: 'Двойной эспрессо, молоко', price: 260, marker: 'ЧАСТО ВЫБИРАЮТ' },
      { id: 'flat-white', name: 'Флэт уайт', description: 'Выразительный кофе с тонким слоем молока', price: 290 },
    ],
  },
  {
    id: 'tea',
    label: 'Чай и другое',
    note: 'Тёплые напитки и то, что берут без кофеина.',
    items: [
      { id: 'earl-grey', name: 'Эрл грей', description: 'Чёрный чай с бергамотом', price: 240 },
      { id: 'herbal', name: 'Травяной сбор', description: 'Состав уточняется у бариста', price: 250 },
      { id: 'cocoa', name: 'Какао', description: 'Какао на молоке', price: 280 },
    ],
  },
  {
    id: 'hot',
    label: 'Горячее',
    note: 'Полноценные блюда для неспешного обеда.',
    items: [
      { id: 'omelette', name: 'Омлет с зеленью', description: 'Яйца, зелень, тост', price: 390 },
      { id: 'soup', name: 'Суп дня', description: 'Спросите, что сегодня в кастрюле', price: 360 },
      { id: 'toast', name: 'Тёплый тост', description: 'Хлеб, сезонная начинка, салат', price: 420 },
    ],
  },
  {
    id: 'desserts',
    label: 'Выпечка и десерты',
    note: 'К небольшому перерыву или ещё одной чашке.',
    items: [
      { id: 'croissant', name: 'Круассан', description: 'Классический, с хрустящей корочкой', price: 210 },
      { id: 'cheesecake', name: 'Чизкейк', description: 'Десерт дня', price: 320 },
      { id: 'cookie', name: 'Печенье', description: 'Небольшая сладкая пауза', price: 150 },
    ],
  },
];
