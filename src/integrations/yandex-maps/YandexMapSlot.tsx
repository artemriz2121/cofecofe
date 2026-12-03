/** Map slot stays inert until a verified address, coordinates and API key are configured. */
export function YandexMapSlot() {
  return (
    <div className="map-placeholder" id="yandex-map-slot" role="img"
      aria-label="Заглушка будущей карты Яндекс: координаты заведения ещё не указаны">
      <div className="map-placeholder__grid" aria-hidden="true" />
      <div className="map-placeholder__caption">
        <span className="mono">Y / MAP</span>
        <strong>Место для карты</strong>
        <small>Карта подключается после ввода адреса и координат</small>
      </div>
    </div>
  );
}
