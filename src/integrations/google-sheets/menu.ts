import type { MenuCategory } from '../../types/content';
import type { CmsCategory, CmsMenuItem } from './CmsProvider';

export function toMenuCategories(categories: CmsCategory[], menu: CmsMenuItem[]): MenuCategory[] {
  return categories
    .filter((category) => category.is_active !== false)
    .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
    .map((category) => ({
      id: category.id,
      label: category.name,
      note: category.description ?? '',
      items: menu
        .filter((item) => item.category_id === category.id
          && item.is_available !== false
          && item.price !== null
          && String(item.price).trim() !== '')
        .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
        .map((item) => ({
          id: item.id,
          name: item.name,
          description: item.description ?? '',
          price: Number(item.price),
          imageUrl: item.image_url || undefined,
          imageAlt: item.image_alt || item.name,
          ...(item.is_featured ? { marker: 'ХИТ' } : {}),
        }))
        .filter((item) => Number.isFinite(item.price) && item.price >= 0),
    }));
}
