import React, { useState } from 'react';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import type { CatalogueStyle } from '../data/catalogueData';
import { styles } from '../styles/catalogue.styles';

interface CatalogueCardProps {
  styleItem: CatalogueStyle;
  isFavourite: boolean;
  onPress: () => void;
  onToggleFavourite: () => void;
}

export default function CatalogueCard({
  styleItem,
  isFavourite,
  onPress,
  onToggleFavourite,
}: CatalogueCardProps): React.JSX.Element {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
      accessibilityRole="button"
      accessibilityLabel={`Create an order with ${styleItem.title}`}
    >
      <View style={styles.imageArea}>
        {imageFailed || !styleItem.imageUrl ? (
          <View style={styles.imageFallback}>
            <Ionicons name="shirt-outline" size={32} color="#9d766b" />
          </View>
        ) : (
          <Image
            source={{ uri: styleItem.imageUrl }}
            style={styles.image}
            resizeMode="cover"
            onError={() => setImageFailed(true)}
          />
        )}

        {styleItem.badge ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{styleItem.badge}</Text>
          </View>
        ) : null}

        <TouchableOpacity
          style={styles.favouriteButton}
          onPress={onToggleFavourite}
          accessibilityRole="button"
          accessibilityLabel={
            isFavourite ? 'Remove from favourites' : 'Add to favourites'
          }
        >
          <Ionicons
            name={isFavourite ? 'heart' : 'heart-outline'}
            size={15}
            color={isFavourite ? '#9a3043' : '#9d766b'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.cardDetails}>
        <Text style={styles.occasion}>{styleItem.occasion.toUpperCase()}</Text>
        <Text style={styles.styleName} numberOfLines={2}>
          {styleItem.title}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
