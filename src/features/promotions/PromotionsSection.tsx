import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { RemoteImage } from '../../components/ui/RemoteImage';
import { useCms } from '../../integrations/google-sheets/CmsProvider';

function isCurrentlyActive(startDate: string, endDate: string): boolean {
  const today = new Date();
  const currentDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, '0'),
    String(today.getDate()).padStart(2, '0'),
  ].join('-');
  return (!startDate || startDate <= currentDate)
    && (!endDate || endDate >= currentDate);
}

export function PromotionsSection() {
  const { data, isLoading, error } = useCms();
  const showPromotions = data?.settings.show_promotions !== false;
  const promotions = (data?.promotions ?? [])
    .filter((promotion) => promotion.is_active !== false
      && isCurrentlyActive(promotion.start_date, promotion.end_date))
    .sort((a, b) => a.sort_order - b.sort_order);

  return (
    <Section id="promotions" className="section promotions-section">
      <SectionHeading index="03" eyebrow="ПРЕДЛОЖЕНИЯ" title={'Есть несколько\nприятных поводов.'}
        description="Актуальные предложения кофейни." />
      {showPromotions && (
        <>
          {!data && isLoading
            ? <p className="content-disclaimer mono">ЗАГРУЗКА ПРЕДЛОЖЕНИЙ…</p>
            : !data && error
              ? <p className="content-disclaimer mono" role="status">ПРЕДЛОЖЕНИЯ ВРЕМЕННО НЕДОСТУПНЫ · ПОВТОРНАЯ ПОПЫТКА АВТОМАТИЧЕСКИ</p>
              : promotions.length === 0
              ? <p className="content-disclaimer mono">СЕЙЧАС НЕТ ДЕЙСТВУЮЩИХ ПРЕДЛОЖЕНИЙ</p>
              : <div className="promotion-list">
                {promotions.map((promotion, index) => (
                  <article className={"promotion-row" + (promotion.image_url ? " promotion-row--with-image" : "")} key={promotion.id}>
                    <span className="promotion-row__index mono">{String(index + 1).padStart(2, '0')} / АКЦИЯ</span>
                    {promotion.image_url && <RemoteImage src={promotion.image_url} alt={promotion.image_alt} label={promotion.title} className="promotion-row__image" />}
                    <div className="promotion-row__main"><h3>{promotion.title}</h3><p>{promotion.description}</p></div>
                    <span className="promotion-row__note mono">{promotion.start_date || promotion.end_date
                      ? [promotion.start_date, promotion.end_date].filter(Boolean).join(' — ')
                      : 'ПРЕДЛОЖЕНИЕ'}</span>
                    <span className="promotion-row__arrow" aria-hidden="true">↗</span>
                  </article>
                ))}
              </div>}
        </>
      )}
    </Section>
  );
}
