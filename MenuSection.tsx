import { useState } from 'react';
import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { menuCategories } from '../../data/menu';

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0]?.id ?? 'coffee');
  const currentCategory = menuCategories.find((category) => category.id === activeCategory) ?? menuCategories[0];

  return (
    <Section id="menu" className="section menu-section">
      <SectionHeading index="05" eyebrow="ЧТО БУДЕТ НА СТОЛЕ" title="Меню — по настроению." description="Категории можно расширять и менять без правок самого компонента. Здесь показана структура на демонстрационных позициях." />
      <div className="menu-board">
        <div className="menu-board__side">
          <span className="mono">МЕНЮ / 01—04</span>
          <p>Выберите раздел. Состав и цены в этой версии — демонстрационные.</p>
          <div className="menu-board__ornament" aria-hidden="true">✳</div>
        </div>
        <div className="menu-board__content">
          <div className="menu-tabs" role="tablist" aria-label="Категории меню">
            {menuCategories.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`tab-${category.id}`}
                aria-selected={activeCategory === category.id}
                aria-controls="menu-panel"
                tabIndex={activeCategory === category.id ? 0 : -1}
                className={activeCategory === category.id ? 'is-active' : ''}
                onClick={() => setActiveCategory(category.id)}
              >
                {category.label}
              </button>
            ))}
          </div>

          {currentCategory && (
            <div className="menu-panel" id="menu-panel" role="tabpanel" aria-labelledby={`tab-${currentCategory.id}`}>
              <div className="menu-panel__intro">
                <h3>{currentCategory.label}</h3>
                <p>{currentCategory.note}</p>
              </div>
              <div className="menu-items">
                {currentCategory.items.map((item) => (
                  <article className="menu-item" key={item.id}>
                    <div className="menu-item__copy">
                      <div className="menu-item__title-line">
                        <h4>{item.name}</h4>
                        {item.marker && <span className="menu-item__marker mono">{item.marker}</span>}
                      </div>
                      <p>{item.description}</p>
                    </div>
                    <span className="menu-item__price mono">{item.price} ₽</span>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
