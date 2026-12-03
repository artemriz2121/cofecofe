interface YandexMapsV3 {
  ready: Promise<void>;
}

interface Window {
  ymaps3?: YandexMapsV3;
}
