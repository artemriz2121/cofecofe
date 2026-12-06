import { ArrowLink } from '../../components/ui/ArrowLink';
import { RemoteImage } from '../../components/ui/RemoteImage';
import { brand } from '../../data/brand';
import { useCms } from '../../integrations/google-sheets/CmsProvider';

export function HeroSection() {
  const { data } = useCms();
  const settings = data?.settings;
  const title = typeof settings?.hero_title === 'string' && settings.hero_title
    ? settings.hero_title : 'Место для своего времени.';
  const titleParts = title.split('\n');
  const subtitle = typeof settings?.hero_subtitle === 'string' && settings.hero_subtitle
    ? settings.hero_subtitle : brand.heroLead;
  const siteName = typeof settings?.site_title === 'string' && settings.site_title
    ? settings.site_title : brand.name;

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__topline mono">
        <span>{brand.cityLine}</span>
        <span>КОФЕ · ЕДА · ВРЕМЯ ДЛЯ СЕБЯ</span>
      </div>
      <div className="hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">ГОРОДСКАЯ КОФЕЙНЯ</p>
          <h1 id="hero-title">{titleParts.map((part, index) => (
            <span key={index}>{index > 0 && <br />}{part}</span>
          ))}</h1>
          <p className="hero__lead">{subtitle}</p>
          <div className="hero__actions">
            <ArrowLink href="#menu">Посмотреть меню</ArrowLink>
            <a className="hero__secondary-link" href="#location">Контакты и адрес <span aria-hidden="true">↗</span></a>
          </div>
          <p className="mono hero__side-note">{brand.heroNote}</p>
        </div>
        <div className="hero__visual-wrap">
          <RemoteImage src={settings?.hero_image_url} alt={settings?.hero_image_alt || siteName}
            label="Главная фотография кофейни" number="01" className="hero__visual" />
          <div className="hero__stamp" aria-hidden="true">
            <span>ХОРОШИЙ</span><strong>ДЕНЬ</strong><span>НАЧИНАЕТСЯ ЗДЕСЬ</span>
          </div>
        </div>
      </div>
      <div className="hero__bottomline mono">
        <span>01 — НЕБОЛЬШАЯ ИСТОРИЯ О КОФЕЙНЕ</span>
        <a href="#about">ЛИСТАЙТЕ НИЖЕ ↓</a>
      </div>
    </section>
  );
}
