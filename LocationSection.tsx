import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ArrowLink } from '../../components/ui/ArrowLink';
import { brand } from '../../data/brand';
import { YandexMapSlot } from '../../integrations/yandex-maps/YandexMapSlot';

export function LocationSection() {
  return (
    <Section id="location" className="section location-section">
      <SectionHeading index="07" eyebrow="ЗАГЛЯДЫВАЙТЕ" title="Мы рядом." description="До встречи — по адресу, во времени работы или на карте. Эти данные нужно заменить на подтверждённые." />
      <div className="location-layout">
        <div className="location-details">
          <div className="location-detail">
            <span className="mono">АДРЕС</span>
            <strong>{brand.address}</strong>
          </div>
          <div className="location-detail">
            <span className="mono">ЧАСЫ РАБОТЫ</span>
            <strong>{brand.hours}</strong>
          </div>
          <div className="location-detail">
            <span className="mono">ТЕЛЕФОН</span>
            <strong>{brand.phone}</strong>
          </div>
          <ArrowLink href="https://yandex.ru/maps" target="_blank" rel="noreferrer">Открыть Яндекс Карты</ArrowLink>
        </div>
        <YandexMapSlot />
      </div>
    </Section>
  );
}
