import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

const API_URL = import.meta.env.VITE_GOOGLE_SHEETS_API_URL
  || 'https://script.google.com/macros/s/AKfycbzJ1DmaF1atj2m7e-sHQP3rbLzlLGoxQPp9yNN_tVVIL1QCNC4tpmPy-wATdLwoxlRb/exec';
const REFRESH_INTERVAL_MS = 60_000;
const REQUEST_TIMEOUT_MS = 12_000;

export interface CmsMenuItem {
  id: string;
  name: string;
  description: string;
  category_id: string;
  price: number | string | null;
  image_url: string;
  image_alt: string;
  is_available: boolean;
  sort_order: number;
  is_featured: boolean;
}

export interface CmsCategory {
  id: string;
  name: string;
  description: string;
  sort_order: number;
  is_active: boolean;
}

export interface CmsPromotion {
  id: string;
  title: string;
  description: string;
  image_url: string;
  image_alt: string;
  is_active: boolean;
  sort_order: number;
  start_date: string;
  end_date: string;
}

export interface CmsGalleryItem {
  id: string;
  placeholder_key: string;
  title: string;
  description: string;
  image_url: string;
  image_alt: string;
  is_active: boolean;
  sort_order: number;
}

export interface CmsContacts {
  name?: string;
  address?: string;
  phone?: string;
  email?: string;
  working_hours?: string;
  instagram?: string;
  telegram?: string;
  vk?: string;
  map_url?: string;
  [key: string]: string | undefined;
}

export interface CmsSettings {
  site_title?: string;
  hero_title?: string;
  hero_subtitle?: string;
  hero_image_url?: string;
  hero_image_alt?: string;
  currency?: string;
  show_reviews?: boolean;
  show_promotions?: boolean;
  [key: string]: string | number | boolean | undefined;
}

export interface CmsData {
  menu: CmsMenuItem[];
  categories: CmsCategory[];
  promotions: CmsPromotion[];
  gallery: CmsGalleryItem[];
  contacts: CmsContacts;
  settings: CmsSettings;
}

interface CmsContextValue {
  data: CmsData | null;
  isLoading: boolean;
  error: string | null;
  refresh: () => Promise<void>;
}

const CmsContext = createContext<CmsContextValue | null>(null);

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value : '';
}

function normalizePayload(value: unknown): CmsData {
  if (!isRecord(value) || value.success !== true || !isRecord(value.data)) {
    throw new Error('Ответ Google Sheets API имеет неверный формат.');
  }

  const source = value.data;
  if (!Array.isArray(source.menu)
    || !Array.isArray(source.categories)
    || !Array.isArray(source.promotions)
    || !Array.isArray(source.gallery)
    || !isRecord(source.contacts)
    || !isRecord(source.settings)) {
    throw new Error('В ответе API отсутствует один или несколько обязательных разделов.');
  }

  return {
    menu: source.menu as CmsMenuItem[],
    categories: source.categories as CmsCategory[],
    promotions: source.promotions as CmsPromotion[],
    gallery: source.gallery as CmsGalleryItem[],
    contacts: Object.fromEntries(
      Object.entries(source.contacts).map(([key, item]) => [key, asString(item)]),
    ) as CmsContacts,
    settings: source.settings as CmsSettings,
  };
}

async function requestCmsData(): Promise<CmsData> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const url = new URL(API_URL);
    url.searchParams.set('nocache', String(Date.now()));
    const response = await fetch(url.toString(), {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error('Google Sheets API: HTTP ' + response.status);
    }

    return normalizePayload(await response.json() as unknown);
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export function CmsProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<CmsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      const freshData = await requestCmsData();
      setData(freshData);
      setError(null);
    } catch (cause) {
      const message = cause instanceof Error ? cause.message : 'Не удалось загрузить данные кофейни.';
      setError(message);
      console.error('[Cofecofe CMS]', cause);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const intervalId = window.setInterval(() => void refresh(), REFRESH_INTERVAL_MS);
    return () => window.clearInterval(intervalId);
  }, [refresh]);

  const value = useMemo(
    () => ({ data, isLoading, error, refresh }),
    [data, isLoading, error, refresh],
  );

  return <CmsContext.Provider value={value}>{children}</CmsContext.Provider>;
}

export function useCms(): CmsContextValue {
  const context = useContext(CmsContext);
  if (!context) {
    throw new Error('useCms должен использоваться внутри CmsProvider.');
  }
  return context;
}
