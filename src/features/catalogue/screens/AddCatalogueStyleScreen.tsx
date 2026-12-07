import React from 'react';
import { useLocalSearchParams } from 'expo-router';

import AddCatalogueStyleForm from '../components/AddCatalogueStyleForm';

export default function AddCatalogueStyleScreen(): React.JSX.Element {
  const { styleName, category, notes, imageUrl } = useLocalSearchParams<{
    styleName?: string;
    category?: string;
    notes?: string;
    imageUrl?: string;
  }>();

  return (
    <AddCatalogueStyleForm
      key={`${styleName ?? ''}:${category ?? ''}:${imageUrl ?? ''}`}
      initialStyleName={styleName}
      initialCategory={category}
      initialNotes={notes}
      initialImageUrl={imageUrl}
    />
  );
}
