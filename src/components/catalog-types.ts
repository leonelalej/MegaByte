export interface CatalogProduct {
  id: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  description: string;
  specs?: string[];
  price: number;
  inStock: boolean;
  featured?: boolean;
  imageSrc: string;
  imageLargeSrc: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}

export type CatalogSortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-asc';
