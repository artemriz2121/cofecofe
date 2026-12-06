import type { MenuCategory } from '../../types/content';

const API_URL = import.meta.env.VITE_GOOGLE_SHEETS_API_URL
  || 'https://script.google.com/macros/s/AKfycbzgs6yThFpD33psIM9PX7yedDYoOaHzDcIIIEr8h3NYyc7B6W5JCWvub-ST4nXukScP/exec';
const REFRESH_INTERVAL_MS = 60_000;

interface ApiCategory {
  id: string;
  name: string;
  description?: string;
  sort_order?: number;
  is_active?: boolean;
}

interface ApiMenuItem {
  id: string;
  name: string;
  description?: string;
  category_id: string;
  price: number;
  is_available?: boolean;
  is_featured?: boolean;
  sort_order?: number;
}

interface MenuApiResponse {
  success: boolean;
  data?: {
    categories?: ApiCategory[];
    menu?: ApiMenuItem[];
  };
}

function toMenuCategories(payload: MenuApiResponse): MenuCategory[] {
  const categories = payload.data?.categories ?? [];
  const items = payload.data?.menu ?? [];

  return categories
    .filter((category) => category.is_active !== false)
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
    .map((category) => ({
      id: category.id,
      label: category.name,
      note: category.description ?? '',
      items: items
        .filter((item) => item.category_id === category.id && item.is_available !== false)
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
        .map((item) => ({
          id: item.id,
          name: item.name,
          description: item.description ?? '',
          price: Number(item.price),
          ...(item.is_featured ? { marker: 'ХИТ' } : {}),
        }))
        .filter((item) => Number.isFinite(item.price)),
    }));
}

export async function fetchMenuFromGoogleSheets(): Promise<MenuCategory[] | null> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12_000);

  try {
    const url = new URL(API_URL);
    url.searchParams.set('nocache', String(Date.now()));
    const response = await fetch(url.toString(), {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });

    if (!response.ok) throw new Error(`Google Sheets API: HTTP ${response.status}`);

    const payload = (await response.json()) as MenuApiResponse;
    if (!payload.success || !payload.data?.categories || !payload.data?.menu) {
      throw new Error('Google Sheets API returned an unexpected response');
    }

    return toMenuCategories(payload);
  } catch (error) {
    console.error('[Cofecofe] Не удалось обновить меню из Google Sheets:', error);
    return null;
  } finally {
    window.clearTimeout(timeout);
  }
}

export const MENU_REFRESH_INTERVAL_MS = REFRESH_INTERVAL_MS;
