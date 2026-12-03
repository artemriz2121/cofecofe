import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ArrowLink } from '../../components/ui/ArrowLink';
import { ReviewsSlot } from '../../integrations/yandex-reviews/ReviewsSlot';
import { brand } from '../../data/brand';

export function ReviewsSection() {
  return (
    <Section id="reviews" className="section reviews-section">
      <SectionHeading index="06" eyebrow="ОБРАТНАЯ СВЯЗЬ" title={'Ваше впечатление —\nважная часть места.'} />
      <div className="reviews-layout">
        <div className="reviews-editorial">
          <span className="reviews-editorial__quote" aria-hidden="true">“</span>
          <p className="reviews-editorial__lead">Здесь будет место для независимых впечатлений гостей и обратной связи о посещении.</p>
          <p className="reviews-editorial__note">Мы не публикуем отзывы, оценки или их количество без подтверждённого источника.</p>
          {brand.yandexReviewsUrl
            ? <ArrowLink href={brand.yandexReviewsUrl} target="_blank" rel="noreferrer">Открыть отзывы на Яндекс Картах</ArrowLink>
            : <span className="mono muted-placeholder">ССЫЛКА НА КАРТОЧКУ ОРГАНИЗАЦИИ НЕ УКАЗАНА</span>}
        </div>
        <ReviewsSlot />
      </div>
    </Section>
  );
}
