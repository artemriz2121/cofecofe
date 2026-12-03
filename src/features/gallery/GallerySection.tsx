import { useRef, type KeyboardEvent } from 'react';
import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { PlaceholderMedia } from '../../components/ui/PlaceholderMedia';
import { galleryItems } from '../../data/gallery';

export function GallerySection() {
  const trackRef = useRef<HTMLDivElement>(null);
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
          description="Фотографии интерьера, напитков и деталей появятся здесь. Используйте реальные кадры кофейни, а не стоковые изображения." />
        <div className="gallery-controls" aria-label="Управление фотолентой">
          <button type="button" onClick={() => moveTrack(-1)} aria-label="Предыдущие фотографии" aria-controls="gallery-track">←</button>
          <button type="button" onClick={() => moveTrack(1)} aria-label="Следующие фотографии" aria-controls="gallery-track">→</button>
        </div>
      </div>
      <div className="gallery-track" id="gallery-track" ref={trackRef} tabIndex={0}
        aria-label="Фотографии заведения" onKeyDown={handleTrackKeyDown}>
        {galleryItems.map((item, index) => (
          <article className={'gallery-card gallery-card--' + (index + 1)} key={item.id}>
            <PlaceholderMedia label={item.label} number={String(index + 1).padStart(2, '0')}
              alt={item.alt} className="gallery-card__media" />
            <span className="gallery-card__caption mono">{item.label}</span>
          </article>
        ))}
      </div>
      <p className="gallery-hint mono">ПРОКРУТИТЕ ЛЕНТУ · ИЛИ ИСПОЛЬЗУЙТЕ СТРЕЛКИ</p>
    </Section>
  );
}
