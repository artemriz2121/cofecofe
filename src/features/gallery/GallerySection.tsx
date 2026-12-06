import { useRef, type KeyboardEvent } from 'react';
import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { RemoteImage } from '../../components/ui/RemoteImage';
import { useCms } from '../../integrations/google-sheets/CmsProvider';

const PLACEHOLDER_LABELS: Record<string, string> = {
  interior: 'Интерьер',
  coffee_prep: 'Приготовление кофе',
  food_desserts: 'Блюда и десерты',
  object_details: 'Предметные детали',
};

export function GallerySection() {
  const { data, isLoading, error } = useCms();
  const trackRef = useRef<HTMLDivElement>(null);
  const items = (data?.gallery ?? [])
    .filter((item) => item.is_active !== false)
    .sort((a, b) => a.sort_order - b.sort_order);

  const moveTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    track.scrollBy({ left: Math.max(track.clientWidth * 0.72, 260) * direction, behavior: 'smooth' });
  };

  const handleTrackKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      moveTrack(event.key === 'ArrowRight' ? 1 : -1);
    }
  };

  return (
    <Section id="gallery" className="section gallery-section">
      <div className="gallery-section__heading-row">
        <SectionHeading index="04" eyebrow="АТМОСФЕРА" title={'Сначала —\nощущение места.'}
          description="Фотографии интерьера, напитков и деталей кофейни." />
        <div className="gallery-controls" aria-label="Управление фотолентой">
          <button type="button" onClick={() => moveTrack(-1)} aria-label="Предыдущие фотографии" aria-controls="gallery-track">←</button>
          <button type="button" onClick={() => moveTrack(1)} aria-label="Следующие фотографии" aria-controls="gallery-track">→</button>
        </div>
      </div>
      {!data && isLoading
        ? <p className="gallery-hint mono">ЗАГРУЗКА ГАЛЕРЕИ…</p>
        : !data && error
          ? <p className="gallery-hint mono" role="status">ГАЛЕРЕЯ ВРЕМЕННО НЕДОСТУПНА · ПОВТОРНАЯ ПОПЫТКА АВТОМАТИЧЕСКИ</p>
          : items.length === 0
          ? <p className="gallery-hint mono">ФОТОГРАФИИ ПОКА НЕ ДОБАВЛЕНЫ</p>
          : <div className="gallery-track" id="gallery-track" ref={trackRef} tabIndex={0}
              aria-label="Фотографии заведения" onKeyDown={handleTrackKeyDown}>
            {items.map((item, index) => (
              <article className={'gallery-card gallery-card--' + ((index % 4) + 1)} key={item.id}>
                <RemoteImage src={item.image_url} alt={item.image_alt || item.title}
                  label={PLACEHOLDER_LABELS[item.placeholder_key] || item.title}
                  number={String(index + 1).padStart(2, '0')}
                  className="gallery-card__media" />
                <span className="gallery-card__caption mono">{item.title}</span>
              </article>
            ))}
          </div>}
      <p className="gallery-hint mono">ПРОКРУТИТЕ ЛЕНТУ · ИЛИ ИСПОЛЬЗУЙТЕ СТРЕЛКИ</p>
    </Section>
  );
}
