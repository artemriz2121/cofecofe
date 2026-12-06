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
      <SectionHeading title={'Есть несколько\nприятных поводов.'} />
      {showPromotions && (
        <>
          {!data && isLoading
            ? <p className="content-disclaimer" role="status">Загружаем предложения…</p>
            : !data && error
              ? <p className="content-disclaimer" role="status">Не удалось загрузить предложения. Попробуйте немного позже.</p>
              : promotions.length === 0
                ? <p className="content-disclaimer">Сейчас нет действующих предложений.</p>
                : <div className="promotion-list">
                  {promotions.map((promotion) => (
                    <article className={"promotion-row" + (promotion.image_url ? " promotion-row--with-image" : "")} key={promotion.id}>
                      {promotion.image_url && <RemoteImage src={promotion.image_url} alt={promotion.image_alt} label={promotion.title} className="promotion-row__image" />}
                      <div className="promotion-row__main"><h3>{promotion.title}</h3><p>{promotion.description}</p></div>
                      {(promotion.start_date || promotion.end_date) && (
                        <span className="promotion-row__note mono">
                          {[promotion.start_date, promotion.end_date].filter(Boolean).join(' — ')}
                        </span>
                      )}
                      <span className="promotion-row__arrow" aria-hidden="true">↗</span>
                    </article>
                  ))}
                </div>}
        </>
      )}
    </Section>
  );
}
