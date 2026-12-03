export interface MapLocation {
  /** Yandex Maps API v3 coordinates in longitude, latitude order. */
  coordinates: [longitude: number, latitude: number];
  title: string;
  address: string;
}

export interface YandexMapOptions {
  apiKey: string;
  lang?: string;
}
