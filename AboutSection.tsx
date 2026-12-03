import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { brand } from '../../data/brand';

const facts = [
  { value: '01', label: 'Кофе на каждый день' },
  { value: '02', label: 'Завтраки и горячее' },
  { value: '03', label: 'Спокойное место рядом' },
];

export function AboutSection() {
  return (
    <Section id="about" className="section about-section">
      <SectionHeading index="02" eyebrow="НЕБОЛЬШОЕ ЗНАКОМСТВО" title="Не нужно ждать\nособого случая." />
      <div className="about-section__grid">
        <p className="about-section__statement">{brand.name} — кофейня, в которой можно начать день, ненадолго пропасть из списка дел или встретиться без специального повода.</p>
        <div className="about-section__aside">
          <p>Мы соединяем понятный кофе, простую еду и внимательное отношение к деталям. Без лишнего церемониала — просто хорошее место в вашем районе.</p>
          <span className="mono about-section__signature">МЕСТО ДЛЯ ПОВСЕДНЕВНОСТИ</span>
        </div>
      </div>
      <div className="about-facts" aria-label="О кофейне в трёх пунктах">
        {facts.map((fact) => (
          <div className="about-facts__item" key={fact.value}>
            <span className="mono">{fact.value}</span>
            <strong>{fact.label}</strong>
          </div>
        ))}
      </div>
    </Section>
  );
}
