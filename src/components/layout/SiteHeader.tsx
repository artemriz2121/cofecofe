import { useRef, useState } from 'react';
import { brand } from '../../data/brand';
import { useCms } from '../../integrations/google-sheets/CmsProvider';

const navigation = [
  { label: 'О нас', href: '#about' },
  { label: 'Меню', href: '#menu' },
  { label: 'Атмосфера', href: '#gallery' },
  { label: 'Акции', href: '#promotions' },
  { label: 'Контакты', href: '#location' },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const { data } = useCms();
  const siteName = data?.settings.site_title || data?.contacts.name || brand.name;

  const closeMenu = () => {
    setMenuOpen(false);
    menuButtonRef.current?.focus();
  };

  return (
    <header className="site-header">
      <a className="brand-lockup" href="#top" aria-label={siteName + ', на главную'} onClick={() => setMenuOpen(false)}>
        <span className="brand-lockup__symbol" aria-hidden="true">{siteName.slice(0, 1)}</span>
        <span className="brand-lockup__text">
          <strong>{siteName}</strong>
          <small>{brand.descriptor}</small>
        </span>
      </a>
      <button ref={menuButtonRef} className="site-menu-toggle" type="button"
        aria-controls="primary-navigation" aria-expanded={menuOpen}
        aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
        onClick={() => setMenuOpen((open) => !open)}>
        <span className="site-menu-toggle__label">{menuOpen ? 'ЗАКРЫТЬ' : 'МЕНЮ'}</span>
        <span className={'site-menu-toggle__icon' + (menuOpen ? ' is-open' : '')} aria-hidden="true"><span /><span /></span>
      </button>
      <nav className={'site-nav' + (menuOpen ? ' is-open' : '')} id="primary-navigation"
        aria-label="Основная навигация"
        onKeyDown={(event) => { if (event.key === 'Escape') closeMenu(); }}>
        {navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
        ))}
      </nav>
      <a className="header-visit" href="#location" onClick={() => setMenuOpen(false)}>
        <span className="header-visit__dot" aria-hidden="true" />
        <span>Контакты</span><span aria-hidden="true">↗</span>
      </a>
    </header>
  );
}
