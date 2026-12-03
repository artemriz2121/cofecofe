import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { ArrowLink } from '../../components/ui/ArrowLink';
import { ReviewsSlot } from '../../integrations/yandex-reviews/ReviewsSlot';

export function ReviewsSection() {
  return (
    <Section id="reviews" className="section reviews-section">
      <SectionHeading index="06" eyebrow="СЛОВА ГОСТЕЙ" title="Важнее всего —\nкак здесь себя чувствуют." />
      <div className="reviews-layout">
        <div className="reviews-editorial">
          <span className="reviews-editorial__quote" aria-hidden="true">“</span>
          <p className="reviews-editorial__lead">Чаще всего гости отмечают атмосферу, внимательность команды, вкус напитков и возможность спокойно провести время.</p>
          <p className="reviews-editorial__note">Это временный редакционный текст, а не цитаты реальных посетителей. После подключения источника его нужно заменить проверяемой сводкой и не публиковать вымышленные отзывы.</p>
          <ArrowLink href="#location">Посмотреть, где мы находимся</ArrowLink>
        </div>
        <ReviewsSlot />
      </div>
    </Section>
  );
}
