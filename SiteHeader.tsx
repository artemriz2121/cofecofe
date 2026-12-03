import { brand } from '../../data/brand';

const navigation = [
  { label: 'О нас', href: '#about' },
  { label: 'Меню', href: '#menu' },
  { label: 'Атмосфера', href: '#gallery' },
  { label: 'Контакты', href: '#location' },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="brand-lockup" href="#top" aria-label={`${brand.name}, на главную`}>
        <span className="brand-lockup__symbol" aria-hidden="true">{brand.name.slice(0, 1)}</span>
        <span className="brand-lockup__text">
          <strong>{brand.name}</strong>
          <small>{brand.descriptor}</small>
        </span>
      </a>

      <nav className="site-nav" aria-label="Основная навигация">
        {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
      </nav>

      <a className="header-visit" href="#location">
        <span className="header-visit__dot" aria-hidden="true" />
        <span>Найти нас</span>
        <span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
