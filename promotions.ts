import type { Promotion } from '../types/content';

export const promotions: Promotion[] = [
  {
    id: 'morning',
    index: '01 / УТРО',
    title: 'Завтрак до полудня',
    description: 'Кофе и позиция из утреннего меню — специальная цена до 12:00.',
    note: 'ЕЖЕДНЕВНО · ДО 12:00',
  },
  {
    id: 'second-cup',
    index: '02 / С СОБОЙ',
    title: 'Вторая чашка',
    description: 'Скидка на следующий напиток в одном заказе. Подробности уточняйте у бариста.',
    note: 'ДЛЯ НАПИТКОВ · УСЛОВИЯ У БАРИСТА',
  },
  {
    id: 'seasonal',
    index: '03 / СЕЗОН',
    title: 'Меню короткого сезона',
    description: 'Несколько временных позиций, которые меняются вместе с сезоном.',
    note: 'ОГРАНИЧЕННОЕ ВРЕМЯ',
  },
];
