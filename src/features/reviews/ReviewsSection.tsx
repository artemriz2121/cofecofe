import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ArrowLink } from '../../components/ui/ArrowLink';
import { ReviewsSlot } from '../../integrations/yandex-reviews/ReviewsSlot';
import { brand } from '../../data/brand';

export function ReviewsSection() {
  return (
    <Section id="reviews" className="section reviews-section">
      <SectionHeading title={'Ваше впечатление —\nважная часть места.'} />
      <div className="reviews-layout">
        <div className="reviews-editorial">
          <span className="reviews-editorial__quote" aria-hidden="true">“</span>
          <p className="reviews-editorial__lead">Нам важно знать, каким был ваш визит.</p>
          {brand.yandexReviewsUrl && (
            <ArrowLink href={brand.yandexReviewsUrl} target="_blank" rel="noreferrer">Открыть отзывы на Яндекс Картах</ArrowLink>
          )}
        </div>
        <ReviewsSlot />
      </div>
    </Section>
  );
}
