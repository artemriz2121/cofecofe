/** Replace this slot with the actual Yandex Maps v3 mount after credentials are available. */
export function YandexMapSlot() {
  return (
    <div className="map-placeholder" id="yandex-map-slot" role="img" aria-label="Область для интерактивной карты Яндекс">
      <div className="map-placeholder__grid" aria-hidden="true" />
      <div className="map-placeholder__pin" aria-hidden="true">●</div>
      <div className="map-placeholder__caption">
        <span className="mono">Y / MAP</span>
        <strong>Здесь будет карта</strong>
        <small>Адрес и маршрут остаются доступны рядом</small>
      </div>
    </div>
  );
}
