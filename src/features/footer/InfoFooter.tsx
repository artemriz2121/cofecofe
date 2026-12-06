import { footerGroups } from '../../data/footer';
import { brand } from '../../data/brand';
import { useCms } from '../../integrations/google-sheets/CmsProvider';

export function InfoFooter() {
  const { data } = useCms();
  const contacts = data?.contacts;
  const siteName = data?.settings.site_title || contacts?.name || brand.name;
  const contactLinks: Array<{ label: string; href: string }> = [];

  if (contacts?.phone) {
    contactLinks.push({ label: contacts.phone, href: 'tel:' + contacts.phone.replace(/[^+\d]/g, '') });
  }
  if (contacts?.email) {
    contactLinks.push({ label: contacts.email, href: 'mailto:' + contacts.email });
  }
  const socialUrl = contacts?.instagram || contacts?.telegram || contacts?.vk;
  if (socialUrl) contactLinks.push({ label: 'Социальные сети', href: socialUrl });
  if (contacts?.address && contacts?.map_url) {
    contactLinks.push({ label: contacts.address, href: contacts.map_url });
  }

  const groups = footerGroups
    .map((group) => ({
      ...group,
      links: group.id === 'contact' ? contactLinks : group.links,
    }))
    .map((group) => ({ ...group, links: group.links.filter((link) => Boolean(link.href)) }))
    .filter((group) => group.links.length > 0);

  return (
    <footer className="site-footer">
      <div className="site-footer__top">
        <a className="footer-brand" href="#top"><span>{siteName}</span></a>
      </div>
      {groups.length > 0 && (
        <div className="footer-groups">
          {groups.map((group) => (
            <div className="footer-group" key={group.id}>
              <h2>{group.title}</h2>
              {group.links.map((link) => (
                <a key={group.id + '-' + link.label} href={link.href}>{link.label}</a>
              ))}
            </div>
          ))}
        </div>
      )}
      <div className="site-footer__bottom">
        <span>© {new Date().getFullYear()} {siteName}</span>
        <a href="#top">Наверх ↑</a>
      </div>
    </footer>
  );
}
