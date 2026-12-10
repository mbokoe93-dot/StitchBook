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
import { router } from 'expo-router';

import CustomButton from '../../../shared/components/CustomButton';
import CustomTextInput from '../../auth/components/CustomTextInput';
import type { CatalogueCategory } from '../data/catalogueData';
import { styles } from '../styles/addCatalogueStyle.styles';
import { useAppData } from '@/shared/data/AppDataContext';

const CATEGORY_OPTIONS: CatalogueCategory[] = [
  'Occasion',
  'Bridal',
  'Traditional',
  'Suit',
];
interface AddCatalogueStyleFormProps {
  initialStyleName?: string;
  initialCategory?: string;
  initialNotes?: string;
  initialImageUrl?: string;
}

export default function AddCatalogueStyleForm({
  initialStyleName,
  initialCategory,
  initialNotes,
  initialImageUrl,
}: AddCatalogueStyleFormProps): React.JSX.Element {
  const { addCatalogueStyle } = useAppData();
  const [styleName, setStyleName] = useState(initialStyleName ?? '');
  const [notes, setNotes] = useState(initialNotes ?? '');
  const selectedCategory = CATEGORY_OPTIONS.find(
    (category) => category === initialCategory,
  );
  const [category, setCategory] = useState<CatalogueCategory>(
    selectedCategory ?? 'Occasion',
  );
  const [imageUrl, setImageUrl] = useState(initialImageUrl ?? '');
  const [isSaving, setIsSaving] = useState(false);

  const saveStyle = async () => {
    const title = styleName.trim();
    if (!title) {
      Alert.alert('Style name required', 'Enter a name for this style.');
      return;
    }

    setIsSaving(true);
    try {
      await addCatalogueStyle({
        title,
        category,
        notes,
        imageUrls: imageUrl.trim() ? [imageUrl.trim()] : [],
      });
      router.replace('/catalogue');
    } catch (error) {
      Alert.alert(
        'Could not save style',
        error instanceof Error ? error.message : 'Please try again.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={17} color="#493B3A" />
          </TouchableOpacity>
          <View style={styles.headerTitle}>
            <Text style={styles.eyebrow}>STYLE LIBRARY</Text>
            <Text style={styles.title}>Add a new style</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.back()}
            accessibilityRole="button"
          >
            <Text style={styles.cancelText}>Cancel</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.sectionTitle, { marginTop: 16 }]}>
          STYLE DETAILS
        </Text>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Style name</Text>
          <CustomTextInput
            value={styleName}
            onChangeText={setStyleName}
            hintText="Style name"
            containerStyle={styles.input}
            accessibilityLabel="Style name"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Image URL (optional)</Text>
          <CustomTextInput
            value={imageUrl}
            onChangeText={setImageUrl}
            hintText="https://..."
            keyboardType="url"
            autoCapitalize="none"
            containerStyle={styles.input}
            accessibilityLabel="Style image URL"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Category</Text>
          <View style={styles.categoryRow}>
            {CATEGORY_OPTIONS.map((option) => {
              const active = category === option;
              return (
                <TouchableOpacity
                  key={option}
                  style={[
                    styles.categoryButton,
                    active && styles.activeCategory,
                  ]}
                  onPress={() => setCategory(option)}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: active }}
                >
                  <Text
                    style={[
                      styles.categoryText,
                      active && styles.activeCategoryText,
                    ]}
                  >
                    {option === 'Suit' ? 'Suits' : option}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Style notes (optional)</Text>
          <CustomTextInput
            value={notes}
            onChangeText={setNotes}
            hintText="Add details about this style"
            multiline
            numberOfLines={3}
            textAlignVertical="top"
            containerStyle={styles.notesInput}
            inputStyle={styles.notesText}
            accessibilityLabel="Style notes"
          />
        </View>

        <CustomButton
          title={isSaving ? 'Saving...' : 'Save to catalogue'}
          icon="check"
          onPress={saveStyle}
          disabled={isSaving}
          style={styles.saveButton}
          textStyle={styles.saveButtonText}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
