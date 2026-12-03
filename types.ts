export interface MapLocation {
  coordinates: [number, number];
  title: string;
  address: string;
}

export interface YandexMapOptions {
  apiKey: string;
  lang?: string;
}
