export interface Promotion {
  id: string;
  index: string;
  title: string;
  description: string;
  note: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  marker?: string;
  imageUrl?: string;
  imageAlt?: string;
}

export interface MenuCategory {
  id: string;
  label: string;
  note: string;
  items: MenuItem[];
}

export interface GalleryItem {
  id: string;
  label: string;
  alt: string;
  imageUrl?: string;
}

export interface FooterGroup {
  id: string;
  title: string;
  links: Array<{ label: string; href?: string }>;
}
