/** Placeholder for an approved review widget or a future provider adapter. */
export function ReviewsSlot() {
  return (
    <div className="reviews-widget-placeholder" id="yandex-reviews-slot">
      <span className="mono">Y / REVIEWS</span>
      <strong>Место для карточки отзывов</strong>
      <p>Здесь появится виджет или безопасно подключённый источник отзывов Яндекс Карт.</p>
      <span className="reviews-widget-placeholder__status mono">ИНТЕГРАЦИЯ НЕ ПОДКЛЮЧЕНА</span>
    </div>
  );
}
