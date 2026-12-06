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
    { id: 'coffee', label: String(settings?.about_fact_1 || brand.facts[0].label) },
    { id: 'food', label: String(settings?.about_fact_2 || brand.facts[1].label) },
    { id: 'place', label: String(settings?.about_fact_3 || brand.facts[2].label) },
  ].filter((fact) => fact.label.trim() && !/уточнить/i.test(fact.label));

  return (
    <Section id="about" className="section about-section">
      <SectionHeading title={'Не нужно ждать\nособого случая.'} />
      <div className="about-section__grid">
        <p className="about-section__statement">{lead}</p>
        <div className="about-section__aside">
          <p>{detail}</p>
        </div>
      </div>
      {facts.length > 0 && (
        <div className="about-facts" aria-label="Информация о кофейне">
          {facts.map((fact) => (
            <div className="about-facts__item" key={fact.id}>
              <strong>{fact.label}</strong>
            </div>
          ))}
        </div>
      )}
    </Section>
  );
}
