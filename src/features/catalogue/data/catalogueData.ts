export type CatalogueCategory =
  | 'Occasion'
  | 'Bridal'
  | 'Traditional'
  | 'Suit'
  | 'Evening'
  | 'Casual'
  | 'Other';

export interface CatalogueStyle {
  id: string;
  title: string;
  category: CatalogueCategory;
  occasion: string;
  imageUrl: string;
  imageUrls?: string[];
  notes?: string;
  isFavourite: boolean;
  badge?: string;
}

export interface NewCatalogueStyle {
  title: string;
  category: CatalogueCategory;
  notes?: string;
  imageUrls?: string[];
}
