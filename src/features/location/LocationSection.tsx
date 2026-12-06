import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ArrowLink } from '../../components/ui/ArrowLink';
import { brand } from '../../data/brand';
import { useCms } from '../../integrations/google-sheets/CmsProvider';
import { YandexMapSlot } from '../../integrations/yandex-maps/YandexMapSlot';

export function LocationSection() {
  const { data } = useCms();
  const contacts = data?.contacts;
  const address = contacts?.address || brand.address;
  const phone = contacts?.phone || brand.phone;
  const hours = contacts?.working_hours || brand.hours;
  const email = contacts?.email || brand.email;
  const mapUrl = contacts?.map_url || brand.yandexMapsUrl;
  const phoneDigits = phone.replace(/[^+\d]/g, '');

  return (
    <Section id="location" className="section location-section">
      <SectionHeading index="07" eyebrow="ЗАГЛЯДЫВАЙТЕ" title="Будем рады встрече."
        description="Контактная информация кофейни." />
      <div className="location-layout">
        <div className="location-details">
          <div className="location-detail">
            <span className="mono">АДРЕС</span><strong>{address || 'Адрес пока не указан'}</strong>
          </div>
          <div className="location-detail">
            <span className="mono">ЧАСЫ РАБОТЫ</span><strong>{hours || 'Режим работы пока не указан'}</strong>
          </div>
          <div className="location-detail">
            <span className="mono">ТЕЛЕФОН</span>
            {phoneDigits ? <a href={'tel:' + phoneDigits}>{phone}</a> : <strong>Телефон пока не указан</strong>}
          </div>
          {email && <div className="location-detail"><span className="mono">ЭЛЕКТРОННАЯ ПОЧТА</span><a href={'mailto:' + email}>{email}</a></div>}
          {mapUrl
            ? <ArrowLink href={mapUrl} target="_blank" rel="noreferrer">Построить маршрут</ArrowLink>
            : <span className="mono muted-placeholder">ССЫЛКА НА МАРШРУТ ПОЯВИТСЯ ПОСЛЕ УКАЗАНИЯ АДРЕСА</span>}
        </div>
        <YandexMapSlot />
      </div>
    </Section>
  );
}
