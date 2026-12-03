import type { YandexMapOptions } from './types';

let apiPromise: Promise<void> | undefined;

/** Load Yandex Maps JS API v3 once and wait for ymaps3.ready before resolving. */
export function loadYandexMaps({ apiKey, lang = 'ru_RU' }: YandexMapOptions): Promise<void> {
  const existingApi = window.ymaps3;
  if (!apiKey && !existingApi) return Promise.reject(new Error('Не задан VITE_YANDEX_MAPS_API_KEY'));
  if (existingApi) return existingApi.ready;
  if (apiPromise) return apiPromise;

  const params = new URLSearchParams({ apikey: apiKey, lang });
  const source = 'https://api-maps.yandex.ru/v3/?' + params.toString();

  apiPromise = new Promise<void>((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>('script[data-yandex-maps-v3="true"]');
    const onLoad = async () => {
      try {
        const api = window.ymaps3;
        if (!api) throw new Error('Скрипт загружен, но ymaps3 не найден');
        await api.ready;
        resolve();
      } catch (error) {
        reject(error);
      }
    };
    const onError = () => reject(new Error('Не удалось загрузить Яндекс Карты'));

    if (!script) {
      script = document.createElement('script');
      script.dataset.yandexMapsV3 = 'true';
      script.src = source;
      script.async = true;
      script.addEventListener('load', onLoad, { once: true });
      script.addEventListener('error', onError, { once: true });
      document.head.appendChild(script);
    } else {
      script.addEventListener('load', onLoad, { once: true });
      script.addEventListener('error', onError, { once: true });
    }
  }).catch((error: unknown) => {
    apiPromise = undefined;
    document.querySelector('script[data-yandex-maps-v3="true"]')?.remove();
    throw error;
  });

  return apiPromise;
}
