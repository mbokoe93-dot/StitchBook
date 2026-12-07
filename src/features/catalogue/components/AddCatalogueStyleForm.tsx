import React, { useState } from 'react';
import {
  Alert,
  Image,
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
import {
  addCatalogueStyle,
  CATALOGUE_DATA,
  type CatalogueCategory,
} from '../data/catalogueData';
import { styles } from '../styles/addCatalogueStyle.styles';

const CATEGORY_OPTIONS: CatalogueCategory[] = [
  'Occasion',
  'Bridal',
  'Traditional',
  'Suit',
];
const CATALOGUE_IMAGES = [
  ...CATALOGUE_DATA.map((styleItem) => styleItem.imageUrl),
  'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80',
  'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80',
];
const DEFAULT_NOTES =
  'Floor-length floral gown with a fitted waist and soft gathered skirt.';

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
  const [styleName, setStyleName] = useState(
    initialStyleName ?? 'Floral occasion gown',
  );
  const [notes, setNotes] = useState(initialNotes ?? DEFAULT_NOTES);
  const selectedCategory = CATEGORY_OPTIONS.find(
    (category) => category === initialCategory,
  );
  const [category, setCategory] = useState<CatalogueCategory>(
    selectedCategory ?? 'Occasion',
  );
  const initialImages = initialImageUrl
    ? [initialImageUrl, ...CATALOGUE_IMAGES.filter((url) => url !== initialImageUrl).slice(0, 1)]
    : CATALOGUE_IMAGES.slice(0, 2);
  const [imageUrls, setImageUrls] = useState(initialImages);
  const [coverIndex, setCoverIndex] = useState(0);
  const coverImage = imageUrls[coverIndex] ?? imageUrls[0];

  const addImage = () => {
    if (imageUrls.length >= 6) {
      Alert.alert('Image limit reached', 'A style can have up to 6 images.');
      return;
    }

    const nextImage = CATALOGUE_IMAGES.find((image) => !imageUrls.includes(image));
    if (!nextImage) {
      Alert.alert(
        'No more sample images',
        'Choose an existing catalogue style image for this view.',
      );
      return;
    }
    setImageUrls((current) => [...current, nextImage]);
  };

  const saveStyle = () => {
    const title = styleName.trim();
    if (!title) {
      Alert.alert('Style name required', 'Enter a name for this style.');
      return;
    }

    addCatalogueStyle({
      title,
      category,
      notes,
      imageUrls: [
        coverImage,
        ...imageUrls.filter((imageUrl) => imageUrl !== coverImage),
      ],
    });
    router.replace('/catalogue');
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

        <View style={styles.sectionHeader}>
          <View>
            <Text style={styles.sectionTitle}>Style images</Text>
            <Text style={styles.sectionHint}>
              Add up to 6 clear views · JPG or PNG
            </Text>
          </View>
          <Text style={styles.imageCount}>{imageUrls.length} / 6 added</Text>
        </View>

        <View style={styles.coverImage}>
          <Image
            source={{ uri: coverImage }}
            style={styles.thumbnailImage}
            resizeMode="cover"
          />
          <View style={styles.coverPhoto}>
            <Text style={styles.coverPhotoText}>Cover photo</Text>
          </View>
          <TouchableOpacity
            style={styles.changeCover}
            onPress={() =>
              setCoverIndex((current) => (current + 1) % imageUrls.length)
            }
            accessibilityRole="button"
          >
            <Ionicons
              name="camera-outline"
              size={12}
              color="#762433"
            />
            <Text style={styles.changeCoverText}>Change cover</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.thumbnails}>
          {imageUrls.map((imageUrl, index) => (
            <TouchableOpacity
              key={`${imageUrl}-${index}`}
              style={[
                styles.thumbnail,
                index === coverIndex && styles.activeThumbnail,
              ]}
              onPress={() => setCoverIndex(index)}
              accessibilityRole="button"
              accessibilityLabel={`Set image ${index + 1} as cover`}
            >
              <Image
                source={{ uri: imageUrl }}
                style={styles.thumbnailImage}
                resizeMode="cover"
              />
              <Text style={styles.thumbnailLabel}>
                {index === 0 ? 'View 1' : `View ${index + 1}`}
              </Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity
            style={styles.addImage}
            onPress={addImage}
            accessibilityRole="button"
            accessibilityLabel="Add another style image"
          >
            <Ionicons
              name="cloud-upload-outline"
              size={15}
              color="#762433"
            />
            <Text style={styles.addImageText}>Add images</Text>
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
          title="Save to catalogue"
          icon="check"
          onPress={saveStyle}
          style={styles.saveButton}
          textStyle={styles.saveButtonText}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
