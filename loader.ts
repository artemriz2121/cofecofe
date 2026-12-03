import type { YandexMapOptions } from './types';

let scriptPromise: Promise<void> | null = null;

/** Loads Yandex Maps JS API v3 once. Keep the key in local env, not in source control. */
export function loadYandexMaps({ apiKey, lang = 'ru_RU' }: YandexMapOptions): Promise<void> {
  if (!apiKey) return Promise.reject(new Error('Не задан VITE_YANDEX_MAPS_API_KEY'));
  if (window.ymaps3) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const params = new URLSearchParams({ apikey: apiKey, lang });
    script.src = `https://api-maps.yandex.ru/v3/?${params.toString()}`;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error('Не удалось загрузить Яндекс Карты'));
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}
