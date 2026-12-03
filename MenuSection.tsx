import { useState } from 'react';
import { Section } from './Section';
import { SectionHeading } from './SectionHeading';
import { menuCategories } from './menu';
import { brand } from './brand';

const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: brand.currency,
  maximumFractionDigits: 0,
});

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState(menuCategories[0]?.id ?? 'coffee');
  const currentCategory = menuCategories.find((category) => category.id === activeCategory) ?? menuCategories[0];

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = menuCategories.findIndex((category) => category.id === activeCategory);
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % menuCategories.length;
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + menuCategories.length) % menuCategories.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = menuCategories.length - 1;
    else return;
    event.preventDefault();
    const nextCategory = menuCategories[nextIndex];
    if (!nextCategory) return;
    setActiveCategory(nextCategory.id);
    document.getElementById(`tab-${nextCategory.id}`)?.focus();
  };

  return (
    <Section id="menu" className="section menu-section">
      <SectionHeading index="05" eyebrow="ЧТО БУДЕТ НА СТОЛЕ" title="Меню — по настроению." description="Категории можно расширять через файл данных, не изменяя компонент." />
      <p className="content-disclaimer content-disclaimer--dark mono">ДЕМОНСТРАЦИОННОЕ МЕНЮ · НАЗВАНИЯ, СОСТАВ И ЦЕНЫ НЕ ПОДТВЕРЖДЕНЫ</p>
      <div className="menu-board">
        <div className="menu-board__side">
          <span className="mono">МЕНЮ / РАЗДЕЛЫ</span>
          <p>Выберите раздел. Актуальный ассортимент и цены предоставит владелец кофейни.</p>
          <div className="menu-board__ornament" aria-hidden="true">✳</div>
        </div>
        <div className="menu-board__content">
          <div className="menu-tabs" role="tablist" aria-label="Категории меню" onKeyDown={handleTabKeyDown}>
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
                    <span className="menu-item__price mono">{priceFormatter.format(item.price)}</span>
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
