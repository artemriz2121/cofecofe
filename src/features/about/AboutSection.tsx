import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { brand } from '../../data/brand';
import { useCms } from '../../integrations/google-sheets/CmsProvider';

export function AboutSection() {
  const { data } = useCms();
  const settings = data?.settings;
  const lead = typeof settings?.about_lead === 'string' && settings.about_lead
    ? settings.about_lead : brand.aboutLead;
  const detail = typeof settings?.about_detail === 'string' && settings.about_detail
    ? settings.about_detail : brand.aboutDetail;
  const facts = [
    { id: 'coffee', index: '01', label: settings?.about_fact_1 || brand.facts[0].label },
    { id: 'food', index: '02', label: settings?.about_fact_2 || brand.facts[1].label },
    { id: 'place', index: '03', label: settings?.about_fact_3 || brand.facts[2].label },
  ];

  return (
    <Section id="about" className="section about-section">
      <SectionHeading index="02" eyebrow="НЕБОЛЬШОЕ ЗНАКОМСТВО" title={'Не нужно ждать\nособого случая.'} />
      <div className="about-section__grid">
        <p className="about-section__statement">{lead}</p>
        <div className="about-section__aside">
          <p>{detail}</p>
          <span className="mono about-section__signature">МЕСТО ДЛЯ ПОВСЕДНЕВНОСТИ</span>
        </div>
      </div>
      <div className="about-facts" aria-label="Информация о кофейне">
        {facts.map((fact) => (
          <div className="about-facts__item" key={fact.id}>
            <span className="mono">{fact.index}</span><strong>{String(fact.label)}</strong>
          </div>
        ))}
      </div>
    </Section>
  );
}
