import { footerGroups } from '../../data/footer';
import { brand } from '../../data/brand';

export function InfoFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <a className="footer-brand" href="#top">
          <span>{brand.name}</span><small>{brand.descriptor}</small>
        </a>
        <p>Кофе, еда и немного времени<br />на себя.</p>
      </div>
      <div className="footer-groups">
        {footerGroups.map((group) => (
          <div className="footer-group" key={group.id}>
            <h2 className="mono">{group.title}</h2>
            {group.links.map((link) => (
              link.href
                ? <a key={group.id + '-' + link.label} href={link.href}>{link.label}</a>
                : <span className="footer-group__placeholder" key={group.id + '-' + link.label} aria-disabled="true">{link.label}</span>
            ))}
          </div>
        ))}
      </div>
      <div className="site-footer__bottom mono">
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <span>ДЕМОНСТРАЦИОННАЯ ВЕРСИЯ · ДАННЫЕ НЕ УКАЗАНЫ</span>
        <a href="#top">НАВЕРХ ↑</a>
      </div>
    </footer>
  );
}
