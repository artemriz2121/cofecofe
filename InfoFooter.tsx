import { footerGroups } from '../../data/footer';
import { brand } from '../../data/brand';

export function InfoFooter() {
  return (
    <footer className="site-footer" id="legal">
      <div className="site-footer__top">
        <a className="footer-brand" href="#top">
          <span>{brand.name}</span>
          <small>{brand.descriptor}</small>
        </a>
        <p>Кофе, еда и немного времени<br />на себя.</p>
      </div>

      <div className="footer-groups">
        {footerGroups.map((group) => (
          <div className="footer-group" key={group.id}>
            <h2 className="mono">{group.title}</h2>
            {group.links.map((link) => (
              <a key={`${group.id}-${link.label}`} href={link.href}>{link.label}</a>
            ))}
          </div>
        ))}
      </div>

      <div className="site-footer__bottom mono">
        <span>© {new Date().getFullYear()} {brand.name}</span>
        <span>ИНФОРМАЦИЯ И ССЫЛКИ — ЗАГЛУШКИ</span>
        <a href="#top">НАВЕРХ ↑</a>
      </div>
    </footer>
  );
}
