import { useRef } from 'react';
import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { PlaceholderMedia } from '../../components/ui/PlaceholderMedia';
import { galleryItems } from '../../data/gallery';

export function GallerySection() {
  const trackRef = useRef<HTMLDivElement>(null);

  const moveTrack = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const amount = Math.max(track.clientWidth * 0.72, 260);
    track.scrollBy({ left: amount * direction, behavior: 'smooth' });
  };

  return (
    <Section id="gallery" className="section gallery-section">
      <div className="gallery-section__heading-row">
        <SectionHeading index="04" eyebrow="АТМОСФЕРА" title="Сначала —\nощущение места." description="Фотографии интерьера, напитков и деталей появятся здесь. Лучше использовать реальные кадры кофейни, а не стоковые изображения." />
        <div className="gallery-controls" aria-label="Управление фотолентой">
          <button type="button" onClick={() => moveTrack(-1)} aria-label="Предыдущие фотографии">←</button>
          <button type="button" onClick={() => moveTrack(1)} aria-label="Следующие фотографии">→</button>
        </div>
      </div>
      <div className="gallery-track" ref={trackRef} tabIndex={0} aria-label="Фотографии заведения">
        {galleryItems.map((item, index) => (
          <article className={`gallery-card gallery-card--${index + 1}`} key={item.id}>
            <PlaceholderMedia label={item.label} number={`0${index + 1}`} className="gallery-card__media" />
            <span className="gallery-card__caption mono">{item.label}</span>
          </article>
        ))}
      </div>
      <p className="gallery-hint mono">ПРОКРУТИТЕ ЛЕНТУ · ИЛИ ИСПОЛЬЗУЙТЕ СТРЕЛКИ</p>
    </Section>
  );
}
