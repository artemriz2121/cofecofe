import { ArrowLink } from '../../components/ui/ArrowLink';
import { PlaceholderMedia } from '../../components/ui/PlaceholderMedia';
import { brand } from '../../data/brand';

export function HeroSection() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__topline mono">
        <span>{brand.cityLine}</span>
        <span>ОТКРЫТЫ КАЖДЫЙ ДЕНЬ</span>
      </div>

      <div className="hero__grid">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">КОФЕ · КУХНЯ · СВОЙ РИТМ</p>
          <h1 id="hero-title">Место для<br /><em>своего</em> времени.</h1>
          <p className="hero__lead">{brand.heroLead}</p>
          <div className="hero__actions">
            <ArrowLink href="#menu">Посмотреть меню</ArrowLink>
            <span className="mono hero__side-note">{brand.heroNote}</span>
          </div>
        </div>

        <div className="hero__visual-wrap">
          <PlaceholderMedia label="Главная фотография кофейни" number="01" className="hero__visual" />
          <div className="hero__stamp" aria-hidden="true">
            <span>ХОРОШИЙ</span>
            <strong>ДЕНЬ</strong>
            <span>НАЧИНАЕТСЯ ЗДЕСЬ</span>
          </div>
        </div>
      </div>

      <div className="hero__bottomline mono">
        <span>01 — 09 / НЕБОЛЬШАЯ ИСТОРИЯ О КОФЕЙНЕ</span>
        <a href="#about">ЛИСТАЙТЕ НИЖЕ ↓</a>
      </div>
    </section>
  );
}
