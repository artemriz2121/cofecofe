import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { promotions } from '../../data/promotions';

export function PromotionsSection() {
  const isDemo = promotions.some((promotion) => promotion.isDemo);
  return (
    <Section id="promotions" className="section promotions-section">
      <SectionHeading index="03" eyebrow="ПРЕДЛОЖЕНИЯ" title={'Есть несколько\nприятных поводов.'}
        description="Предложения появятся здесь после подтверждения владельцем кофейни." />
      {isDemo && <p className="content-disclaimer mono">ДЕМОНСТРАЦИОННЫЕ ПРИМЕРЫ · НЕ ДЕЙСТВУЮЩИЕ АКЦИИ</p>}
      <div className="promotion-list">
        {promotions.map((promotion) => (
          <article className="promotion-row" key={promotion.id}>
            <span className="promotion-row__index mono">{promotion.index}</span>
            <div className="promotion-row__main"><h3>{promotion.title}</h3><p>{promotion.description}</p></div>
            <span className="promotion-row__note mono">{promotion.note}</span>
            <span className="promotion-row__arrow" aria-hidden="true">↗</span>
          </article>
        ))}
      </div>
    </Section>
  );
}
