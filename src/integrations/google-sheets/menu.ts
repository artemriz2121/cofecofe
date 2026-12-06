import type { MenuCategory } from '../../types/content';

const API_URL = import.meta.env.VITE_GOOGLE_SHEETS_API_URL
  || 'https://script.google.com/macros/s/AKfycbzgs6yThFpD33psIM9PX7yedDYoOaHzDcIIIEr8h3NYyc7B6W5JCWvub-ST4nXukScP/exec';
const REFRESH_INTERVAL_MS = 60_000;
const REQUEST_TIMEOUT_MS = 12_000;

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
  price: number | string;
  is_available?: boolean;
  is_featured?: boolean;
  sort_order?: number;
}

interface MenuApiResponse {
  categories: unknown[];
  menu: unknown[];
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isApiCategory(value: unknown): value is ApiCategory {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.name === 'string';
}

function isApiMenuItem(value: unknown): value is ApiMenuItem {
  return isRecord(value)
    && typeof value.id === 'string'
    && typeof value.name === 'string'
    && typeof value.category_id === 'string'
    && (typeof value.price === 'number' || typeof value.price === 'string');
}

function toMenuCategories(payload: MenuApiResponse): MenuCategory[] {
  const categories = payload.categories.filter(isApiCategory);
  const items = payload.menu.filter(isApiMenuItem);

  return categories
    .filter((category) => category.is_active !== false)
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
    .map((category) => ({
      id: category.id,
      label: category.name,
      note: category.description ?? '',
      items: items
        .filter((item) => item.category_id === category.id
          && item.is_available !== false
          && String(item.price).trim() !== '')
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
        .map((item) => ({
          id: item.id,
          name: item.name,
          description: item.description ?? '',
          price: Number(item.price),
          ...(item.is_featured ? { marker: 'ХИТ' } : {}),
        }))
        .filter((item) => Number.isFinite(item.price) && item.price >= 0),
    }));
}

export async function fetchMenuFromGoogleSheets(): Promise<MenuCategory[] | null> {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const url = new URL(API_URL);
    url.searchParams.set('nocache', String(Date.now()));
    const response = await fetch(url.toString(), {
      method: 'GET',
      cache: 'no-store',
      signal: controller.signal,
    });

    if (!response.ok) throw new Error('Google Sheets API: HTTP ' + response.status);

    const payload = (await response.json()) as unknown;
    if (!isRecord(payload) || payload.success !== true) {
      const message = isRecord(payload) && typeof payload.message === 'string'
        ? payload.message
        : 'ответ не соответствует ожидаемой структуре';
      throw new Error('Google Sheets API: ' + message);
    }

    // Apps Script currently wraps the menu payload in "data".
    // Keep root-level support for older deployments of the endpoint.
    const data = isRecord(payload.data) ? payload.data : payload;
    if (!Array.isArray(data.categories) || !Array.isArray(data.menu)) {
      const message = typeof data.message === 'string'
        ? data.message
        : 'в ответе отсутствуют массивы data.categories и data.menu';
      throw new Error('Google Sheets API: ' + message);
    }

    return toMenuCategories({
      categories: data.categories,
      menu: data.menu,
    });
  } catch (error) {
    console.error('[Cofecofe] Не удалось обновить меню из Google Sheets:', error);
    return null;
  } finally {
    window.clearTimeout(timeout);
  }
}

export const MENU_REFRESH_INTERVAL_MS = REFRESH_INTERVAL_MS;
