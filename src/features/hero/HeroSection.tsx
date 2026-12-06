import { ArrowLink } from '../../components/ui/ArrowLink';
import { RemoteImage } from '../../components/ui/RemoteImage';
import { brand } from '../../data/brand';
import { useCms } from '../../integrations/google-sheets/CmsProvider';

export function HeroSection() {
  const { data } = useCms();
  const settings = data?.settings;
  const title = typeof settings?.hero_title === 'string' && settings.hero_title.trim()
    ? settings.hero_title.trim() : 'Место для своего времени.';
  const titleParts = title.split('\n');
  const subtitle = typeof settings?.hero_subtitle === 'string' && settings.hero_subtitle.trim()
    ? settings.hero_subtitle.trim() : brand.heroLead;
  const siteName = typeof settings?.site_title === 'string' && settings.site_title.trim()
    ? settings.site_title.trim() : brand.name;

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__grid">
        <div className="hero__copy">
          <h1 id="hero-title">
            {titleParts.map((part, index) => (
              <span key={index}>{index > 0 && <br />}{part}</span>
            ))}
          </h1>
          <p className="hero__lead">{subtitle}</p>
          <nav className="hero__actions" aria-label="Основные действия">
            <ArrowLink href="#menu">Посмотреть меню</ArrowLink>
            <a className="hero__secondary-link" href="#location">
              Контакты и адрес <span aria-hidden="true">↗</span>
            </a>
          </nav>
        </div>
        <div className="hero__visual-wrap">
          <RemoteImage src={settings?.hero_image_url} alt={settings?.hero_image_alt || siteName}
            label="Главная фотография кофейни" className="hero__visual" />
        </div>
      </div>
    </section>
  );
}
