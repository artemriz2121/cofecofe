import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { promotions } from '../../data/promotions';

export function PromotionsSection() {
  return (
    <Section id="promotions" className="section promotions-section">
      <SectionHeading
        index="03"
        eyebrow="СЕЙЧАС В КОФЕЙНЕ"
        title="Есть несколько\nприятных поводов."
        description="Небольшие предложения, которые дополняют обычный день. Условия и сроки действия стоит проверять перед публикацией."
      />
      <div className="promotion-list">
        {promotions.map((promotion) => (
          <article className="promotion-row" key={promotion.id}>
            <span className="promotion-row__index mono">{promotion.index}</span>
            <div className="promotion-row__main">
              <h3>{promotion.title}</h3>
              <p>{promotion.description}</p>
            </div>
            <span className="promotion-row__note mono">{promotion.note}</span>
            <span className="promotion-row__arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </Section>
  );
}
