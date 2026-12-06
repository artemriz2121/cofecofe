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
      <SectionHeading title="Будем рады встрече." />
      <div className="location-layout">
        <div className="location-details">
          {address && <div className="location-detail">
            <span>Адрес</span><strong>{address}</strong>
          </div>}
          {hours && <div className="location-detail">
            <span>Часы работы</span><strong>{hours}</strong>
          </div>}
          {phoneDigits && <div className="location-detail">
            <span>Телефон</span><a href={'tel:' + phoneDigits}>{phone}</a>
          </div>}
          {email && <div className="location-detail">
            <span>Электронная почта</span><a href={'mailto:' + email}>{email}</a>
          </div>}
          {mapUrl && <ArrowLink href={mapUrl} target="_blank" rel="noreferrer">Построить маршрут</ArrowLink>}
        </div>
        <YandexMapSlot />
      </div>
    </Section>
  );
}
