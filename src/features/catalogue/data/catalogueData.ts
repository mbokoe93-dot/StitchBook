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

export const CATALOGUE_DATA: CatalogueStyle[] = [
  {
    id: 'floral-occasion-gown',
    title: 'Floral occasion gown',
    category: 'Bridal',
    occasion: 'Occasion',
    imageUrl:
      'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
    isFavourite: true,
    badge: 'Client pick',
  },
  {
    id: 'modern-satin-set',
    title: 'Modern satin set',
    category: 'Traditional',
    occasion: 'Contemporary',
    imageUrl:
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80',
    isFavourite: false,
  },
  {
    id: 'statement-evening-dress',
    title: 'Statement evening dress',
    category: 'Evening',
    occasion: 'Evening',
    imageUrl:
      'https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=800&q=80',
    isFavourite: false,
  },
  {
    id: 'formal-black-tailoring',
    title: 'Formal black tailoring',
    category: 'Suit',
    occasion: 'Formal',
    imageUrl:
      'https://images.unsplash.com/photo-1591369822096-ffd140ec948f?auto=format&fit=crop&w=800&q=80',
    isFavourite: true,
  },
];

export function addCatalogueStyle(
  values: NewCatalogueStyle,
): CatalogueStyle {
  const imageUrls =
    values.imageUrls && values.imageUrls.length > 0
      ? [...values.imageUrls]
      : [
          'https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80',
        ];
  const style: CatalogueStyle = {
    id: `style-${Date.now()}`,
    title: values.title.trim(),
    category: values.category,
    occasion: values.category,
    imageUrl: imageUrls[0],
    imageUrls,
    notes: values.notes?.trim() ?? '',
    isFavourite: false,
  };

  CATALOGUE_DATA.unshift(style);
  return style;
}
