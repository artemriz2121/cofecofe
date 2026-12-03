/** Connect only the official widget embed code supplied from the organisation's Yandex Business account. */
export function ReviewsSlot() {
  return (
    <div className="reviews-widget-placeholder" id="yandex-reviews-slot">
      <span className="mono">Y / REVIEWS</span>
      <strong>Место для виджета отзывов</strong>
      <p>Официальный виджет можно получить в кабинете Яндекс Бизнеса. Здесь остаётся безопасная заглушка, пока код организации не предоставлен.</p>
      <span className="reviews-widget-placeholder__status mono">ИНТЕГРАЦИЯ НЕ ПОДКЛЮЧЕНА</span>
    </div>
  );
}
