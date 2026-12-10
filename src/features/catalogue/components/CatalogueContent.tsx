import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';

import CustomButton from '../../../shared/components/CustomButton';
import SearchBar from '../../../shared/components/SearchBar';
import CatalogueCard from './CatalogueCard';
import { styles } from '../styles/catalogue.styles';
import { useAppData } from '@/shared/data/AppDataContext';

const CATEGORIES = ['All styles', 'Bridal', 'Traditional', 'Suits'] as const;

type CatalogueFilter = (typeof CATEGORIES)[number];

export default function CatalogueContent(): React.JSX.Element {
  const { selectForOrder, clientId } = useLocalSearchParams<{
    selectForOrder?: string;
    clientId?: string;
  }>();
  const { catalogueStyles, toggleCatalogueFavourite, loading, error } = useAppData();
  const [activeCategory, setActiveCategory] =
    useState<CatalogueFilter>('All styles');
  const [searchQuery, setSearchQuery] = useState('');

  const query = searchQuery.trim().toLowerCase();
  const visibleStyles = catalogueStyles.filter((styleItem) => {
    const matchesCategory =
      activeCategory === 'All styles' ||
      (activeCategory === 'Suits'
        ? styleItem.category === 'Suit'
        : styleItem.category === activeCategory);
    const matchesQuery =
      styleItem.title.toLowerCase().includes(query) ||
      styleItem.occasion.toLowerCase().includes(query) ||
      styleItem.category.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  const chooseStyle = (styleId: string) => {
    if (selectForOrder === '1') {
      router.replace({
        pathname: '/orders/new',
        params: {
          styleId,
          clientId: clientId ?? '',
        },
      });
      return;
    }

    router.push({
      pathname: '/orders/new',
      params: { styleId },
    });
  };

  const toggleFavourite = async (styleId: string) => {
    const style = catalogueStyles.find((item) => item.id === styleId);
    if (!style) return;
    try {
      await toggleCatalogueFavourite(style);
    } catch (saveError) {
      Alert.alert(
        'Could not update favourite',
        saveError instanceof Error ? saveError.message : 'Please try again.',
      );
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>STYLE LIBRARY</Text>
            <Text style={styles.title}>Catalogue</Text>
            <Text style={styles.subtitle}>Choose a look with your client</Text>
          </View>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push('/catalogue/new')}
            accessibilityRole="button"
            accessibilityLabel="Add style to catalogue"
          >
            <Ionicons name="add" size={24} color="#fffdf9" />
          </TouchableOpacity>
        </View>

        <View style={styles.search}>
          <SearchBar
            value={searchQuery}
            onChangeText={setSearchQuery}
            placeholder="Search styles or garments"
            showFilter={false}
          />
        </View>

        <View style={styles.categories}>
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <TouchableOpacity
                key={category}
                style={[styles.category, active && styles.activeCategory]}
                onPress={() => setActiveCategory(category)}
                accessibilityRole="tab"
                accessibilityState={{ selected: active }}
              >
                <Text
                  style={[
                    styles.categoryText,
                    active && styles.activeCategoryText,
                  ]}
                >
                  {category}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.grid}>
          {visibleStyles.length > 0 ? (
            visibleStyles.map((styleItem) => (
              <CatalogueCard
                key={styleItem.id}
                styleItem={styleItem}
                isFavourite={styleItem.isFavourite}
                onPress={() => chooseStyle(styleItem.id)}
                onToggleFavourite={() => void toggleFavourite(styleItem.id)}
              />
            ))
          ) : (
            <Text style={styles.emptyText}>
              {error
                ? `Could not load catalogue: ${error}`
                : loading
                  ? 'Loading catalogue...'
                  : 'No catalogue styles found.'}
            </Text>
          )}
        </View>

        <CustomButton
          title="Add style to catalogue"
          icon="plus"
          color="#fffdf9"
          iconColor="#762433"
          onPress={() => router.push('/catalogue/new')}
          style={styles.addStyleButton}
          textStyle={styles.addStyleButtonText}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
