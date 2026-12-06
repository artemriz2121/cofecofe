import { ArrowLink } from '../../components/ui/ArrowLink';
import { RemoteImage } from '../../components/ui/RemoteImage';
import { brand } from '../../data/brand';
import { useCms } from '../../integrations/google-sheets/CmsProvider';

export function HeroSection() {
  const { data } = useCms();
  const settings = data?.settings;
  const configuredTitle = settings?.hero_title?.trim();
  const title = configuredTitle || 'Место для своего времени.';
  const titleParts = title.split(/\r?\n/);
  const configuredSubtitle = settings?.hero_subtitle?.trim();
  const subtitle = configuredSubtitle || brand.heroLead;
  const siteName = settings?.site_title?.trim() || brand.name;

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
          <div className="hero__actions" role="group" aria-label="Основные действия">
            <ArrowLink href="#menu" aria-label="Перейти к меню">Посмотреть меню</ArrowLink>
            <a className="hero__secondary-link" href="#location" aria-label="Перейти к контактам и адресу">
              Контакты и адрес <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <div className="hero__visual-wrap">
          <RemoteImage src={settings?.hero_image_url} alt={settings?.hero_image_alt || siteName}
            label="Главная фотография кофейни" className="hero__visual" />
        </div>
      </div>
    </section>
  );
}
