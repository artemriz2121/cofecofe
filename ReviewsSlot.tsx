/** Slot for an official provider widget or a permitted review adapter. */
export function ReviewsSlot() {
  return (
    <div className="reviews-widget-placeholder" id="yandex-reviews-slot">
      <span className="mono">Y / REVIEWS</span>
      <strong>Место для виджета отзывов</strong>
      <p>Подключите официальный способ отображения отзывов после получения ссылки или кода виджета от владельца карточки.</p>
      <span className="reviews-widget-placeholder__status mono">ИНТЕГРАЦИЯ НЕ ПОДКЛЮЧЕНА</span>
    </div>
  );
}
