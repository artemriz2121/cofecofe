import type { FooterGroup } from '../types/content';

export const footerGroups: FooterGroup[] = [
  {
    id: 'visit',
    title: 'ЗАВЕДЕНИЕ',
    links: [
      { label: 'О кофейне', href: '#about' },
      { label: 'Атмосфера', href: '#gallery' },
      { label: 'Как добраться', href: '#location' },
    ],
  },
  {
    id: 'menu',
    title: 'МЕНЮ',
    links: [
      { label: 'Кофе и напитки', href: '#menu' },
      { label: 'Еда и десерты', href: '#menu' },
      { label: 'Акции', href: '#promotions' },
    ],
  },
  {
    id: 'legal',
    title: 'ПРАВОВАЯ ИНФОРМАЦИЯ',
    links: [
      { label: 'Политика конфиденциальности', href: '#legal' },
      { label: 'Обработка персональных данных', href: '#legal' },
      { label: 'Пользовательское соглашение', href: '#legal' },
    ],
  },
  {
    id: 'contact',
    title: 'СВЯЗЬ',
    links: [
      { label: 'Контакты', href: '#location' },
      { label: 'Социальные сети', href: '#social' },
      { label: 'Обратная связь', href: '#contact' },
    ],
  },
];
