import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { brand } from '../../data/brand';

export function AboutSection() {
  return (
    <Section id="about" className="section about-section">
      <SectionHeading index="02" eyebrow="НЕБОЛЬШОЕ ЗНАКОМСТВО" title={'Не нужно ждать\nособого случая.'} />
      <div className="about-section__grid">
        <p className="about-section__statement">{brand.aboutLead}</p>
        <div className="about-section__aside">
          <p>{brand.aboutDetail}</p>
          <span className="mono about-section__signature">МЕСТО ДЛЯ ПОВСЕДНЕВНОСТИ</span>
        </div>
      </div>
      <div className="about-facts" aria-label="Информация о кофейне">
        {brand.facts.map((fact) => (
          <div className="about-facts__item" key={fact.id}>
            <span className="mono">{fact.index}</span><strong>{fact.label}</strong>
          </div>
        ))}
      </div>
    </Section>
  );
}
