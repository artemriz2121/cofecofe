/** Visual map placeholder; connect the verified business map when its location is configured. */
export function YandexMapSlot() {
  return (
    <div className="map-placeholder" id="yandex-map-slot" role="img"
      aria-label="Иллюстрация карты расположения кофейни">
      <div className="map-placeholder__grid" aria-hidden="true" />
      <div className="map-placeholder__pin" aria-hidden="true" />
    </div>
  );
}
