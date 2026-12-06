import { footerGroups } from '../../data/footer';
import { brand } from '../../data/brand';
import { useCms } from '../../integrations/google-sheets/CmsProvider';

export function InfoFooter() {
  const { data } = useCms();
  const contacts = data?.contacts;
  const siteName = data?.settings.site_title || contacts?.name || brand.name;
  const groups = footerGroups.map((group) => group.id !== 'contact' ? group : ({
    ...group,
    links: [
      { label: contacts?.phone || 'Телефон — не указан', href: contacts?.phone ? 'tel:' + contacts.phone.replace(/[^+\d]/g, '') : undefined },
      { label: contacts?.email || 'Электронная почта — не указана', href: contacts?.email ? 'mailto:' + contacts.email : undefined },
      { label: contacts?.instagram || contacts?.telegram || contacts?.vk || 'Социальные сети — не подключены',
        href: contacts?.instagram || contacts?.telegram || contacts?.vk || undefined },
      { label: contacts?.address || 'Адрес — не указан', href: contacts?.map_url || undefined },
    ],
  }));

  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <a className="footer-brand" href="#top">
          <span>{siteName}</span><small>{brand.descriptor}</small>
        </a>
        <p>Кофе, еда и немного времени<br />на себя.</p>
      </div>
      <div className="footer-groups">
        {groups.map((group) => (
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
        <span>© {new Date().getFullYear()} {siteName}</span>
        <span>ИНФОРМАЦИЯ ОБНОВЛЯЕТСЯ ИЗ GOOGLE SHEETS</span>
        <a href="#top">НАВЕРХ ↑</a>
      </div>
    </footer>
  );
}
