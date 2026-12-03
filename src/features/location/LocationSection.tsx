import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ArrowLink } from '../../components/ui/ArrowLink';
import { brand } from '../../data/brand';
import { YandexMapSlot } from '../../integrations/yandex-maps/YandexMapSlot';

export function LocationSection() {
  const phoneDigits = brand.phone.replace(/[^+\d]/g, '');

  return (
    <Section id="location" className="section location-section">
      <SectionHeading index="07" eyebrow="ЗАГЛЯДЫВАЙТЕ" title="Будем рады встрече."
        description="Контактная информация появится здесь после подтверждения владельцем кофейни." />
      <div className="location-layout">
        <div className="location-details">
          <div className="location-detail">
            <span className="mono">АДРЕС</span><strong>{brand.address || 'Адрес пока не указан'}</strong>
          </div>
          <div className="location-detail">
            <span className="mono">ЧАСЫ РАБОТЫ</span><strong>{brand.hours || 'Режим работы пока не указан'}</strong>
          </div>
          <div className="location-detail">
            <span className="mono">ТЕЛЕФОН</span>
            {phoneDigits ? <a href={'tel:' + phoneDigits}>{brand.phone}</a> : <strong>Телефон пока не указан</strong>}
          </div>
          {brand.email
            ? <div className="location-detail"><span className="mono">ЭЛЕКТРОННАЯ ПОЧТА</span><a href={'mailto:' + brand.email}>{brand.email}</a></div>
            : null}
          {brand.yandexMapsUrl
            ? <ArrowLink href={brand.yandexMapsUrl} target="_blank" rel="noreferrer">Построить маршрут</ArrowLink>
            : <span className="mono muted-placeholder">ССЫЛКА НА МАРШРУТ ПОЯВИТСЯ ПОСЛЕ УКАЗАНИЯ АДРЕСА</span>}
        </div>
        <YandexMapSlot />
      </div>
    </Section>
  );
}
