import type { FooterGroup } from '../types/content';

export const footerGroups: FooterGroup[] = [
  {
    id: 'visit',
    title: 'ЗАВЕДЕНИЕ',
    links: [
      { label: 'О кофейне', href: '#about' },
      { label: 'Атмосфера', href: '#gallery' },
      { label: 'Контакты', href: '#location' },
      { label: 'Как добраться', href: '#location' },
    ],
  },
  {
    id: 'menu',
    title: 'МЕНЮ',
    links: [
      { label: 'Кофе и напитки', href: '#menu' },
      { label: 'Горячие блюда', href: '#menu' },
      { label: 'Выпечка и десерты', href: '#menu' },
      { label: 'Акции', href: '#promotions' },
    ],
  },
  {
    id: 'legal',
    title: 'ПРАВОВАЯ ИНФОРМАЦИЯ',
    links: [
      { label: 'Политика конфиденциальности' },
      { label: 'Обработка персональных данных' },
      { label: 'Пользовательское соглашение' },
      { label: 'Публичная оферта' },
    ],
  },
  {
    id: 'contact',
    title: 'СВЯЗЬ',
    links: [
      { label: 'Телефон — не указан' },
      { label: 'Электронная почта — не указана' },
      { label: 'Социальные сети — не подключены' },
      { label: 'Обратная связь — не подключена' },
    ],
  },
];
