import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Section } from '../../components/layout/Section';
import { SectionHeading } from '../../components/ui/SectionHeading';
import { brand } from '../../data/brand';
import { fetchMenuFromGoogleSheets, MENU_REFRESH_INTERVAL_MS } from '../../integrations/google-sheets/menu';
import type { MenuCategory } from '../../types/content';

const priceFormatter = new Intl.NumberFormat('ru-RU', {
  style: 'currency',
  currency: brand.currency,
  maximumFractionDigits: 0,
});

export function MenuSection() {
  const [menuCategories, setMenuCategories] = useState<MenuCategory[] | null>(null);
  const [activeCategory, setActiveCategory] = useState('');
  const [isInitialLoadFailed, setIsInitialLoadFailed] = useState(false);
  const hasLoadedMenu = useRef(false);

  useEffect(() => {
    let isMounted = true;

    const refreshMenu = async () => {
      const freshCategories = await fetchMenuFromGoogleSheets();
      if (!isMounted) return;

      if (!freshCategories) {
        // Keep already-loaded live data during background refresh failures.
        if (!hasLoadedMenu.current) setIsInitialLoadFailed(true);
        return;
      }

      hasLoadedMenu.current = true;
      setIsInitialLoadFailed(false);
      setMenuCategories(freshCategories);
      setActiveCategory((current) =>
        freshCategories.some((category) => category.id === current)
          ? current
          : freshCategories[0]?.id ?? current,
      );
    };

    void refreshMenu();
    const intervalId = window.setInterval(() => void refreshMenu(), MENU_REFRESH_INTERVAL_MS);

    return () => {
      isMounted = false;
      window.clearInterval(intervalId);
    };
  }, []);

  const currentCategory = menuCategories?.find((category) => category.id === activeCategory) ?? menuCategories?.[0];

  const handleTabKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const categories = menuCategories ?? [];
    if (categories.length === 0) return;
    const currentIndex = categories.findIndex((category) => category.id === activeCategory);
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % categories.length;
    else if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + categories.length) % categories.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = categories.length - 1;
    else return;
    event.preventDefault();
    const nextCategory = categories[nextIndex];
    if (!nextCategory) return;
    setActiveCategory(nextCategory.id);
    document.getElementById('tab-' + nextCategory.id)?.focus();
  };

  return (
    <Section id="menu" className="section menu-section">
      <SectionHeading index="05" eyebrow="ЧТО БУДЕТ НА СТОЛЕ" title="Меню — по настроению."
        description="Актуальные позиции и цены загружаются из Google Таблицы." />
      {menuCategories && menuCategories.length > 0 ? (
        <>
          <p className="content-disclaimer content-disclaimer--dark mono">
            МЕНЮ ОБНОВЛЯЕТСЯ ИЗ GOOGLE SHEETS · ПРОВЕРКА КАЖДЫЕ 60 СЕКУНД
          </p>
          <div className="menu-board">
            <div className="menu-board__side">
              <span className="mono">МЕНЮ / РАЗДЕЛЫ</span>
              <p>Выберите раздел. Ассортимент и цены обновляются из таблицы владельца кофейни.</p>
              <div className="menu-board__ornament" aria-hidden="true">✳</div>
            </div>
            <div className="menu-board__content">
              <div className="menu-tabs" role="tablist" aria-label="Категории меню" onKeyDown={handleTabKeyDown}>
                {menuCategories.map((category) => (
                  <button key={category.id} type="button" role="tab" id={'tab-' + category.id}
                    aria-selected={activeCategory === category.id} aria-controls="menu-panel"
                    tabIndex={activeCategory === category.id ? 0 : -1}
                    className={activeCategory === category.id ? 'is-active' : ''}
                    onClick={() => setActiveCategory(category.id)}>
                    {category.label}
                  </button>
                ))}
              </div>
              {currentCategory && (
                <div className="menu-panel" id="menu-panel" role="tabpanel" aria-labelledby={'tab-' + currentCategory.id}>
                  <div className="menu-panel__intro"><h3>{currentCategory.label}</h3><p>{currentCategory.note}</p></div>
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
                    {currentCategory.items.length === 0 && <p>В этой категории пока нет доступных позиций.</p>}
                  </div>
                </div>
              )}
            </div>
          </div>
        </>
      ) : (
        <p className="content-disclaimer content-disclaimer--dark mono" role="status" aria-live="polite">
          {menuCategories && menuCategories.length === 0
            ? 'МЕНЮ ПОКА ПУСТО · ПОЗИЦИИ НЕ ДОБАВЛЕНЫ В GOOGLE SHEETS'
            : isInitialLoadFailed
              ? 'МЕНЮ ВРЕМЕННО НЕДОСТУПНО · ПОВТОРНАЯ ПОПЫТКА АВТОМАТИЧЕСКИ ЧЕРЕЗ 60 СЕКУНД'
              : 'ЗАГРУЗКА АКТУАЛЬНОГО МЕНЮ…'}
        </p>
      )}
    </Section>
  );
}
