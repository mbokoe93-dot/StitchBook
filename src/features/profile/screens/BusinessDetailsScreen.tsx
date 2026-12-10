import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAppData, type BusinessProfile } from '@/shared/data/AppDataContext';

const DETAIL_FIELDS: {
  key: keyof BusinessProfile;
  label: string;
  placeholder: string;
}[] = [
  {
    key: 'businessName',
    label: 'Business name',
    placeholder: 'Enter your business name',
  },
  {
    key: 'fullName',
    label: "Owner's name",
    placeholder: 'Enter the owner name',
  },
  {
    key: 'phone',
    label: 'Business phone',
    placeholder: 'Enter a phone number',
  },
  {
    key: 'businessEmail',
    label: 'Business email',
    placeholder: 'Enter an email address',
  },
  {
    key: 'address',
    label: 'Business address',
    placeholder: 'Street address',
  },
  {
    key: 'city',
    label: 'City',
    placeholder: 'Enter a city',
  },
  {
    key: 'country',
    label: 'Country',
    placeholder: 'Enter a country',
  },
  {
    key: 'description',
    label: 'Business description',
    placeholder: 'Describe your atelier',
  },
];

const COLORS = {
  background: '#F7F1E9',
  burgundy: '#7A2033',
  ink: '#281D1F',
  muted: '#9E8D86',
  border: '#E8DAD0',
  cream: '#F3E7DF',
  white: '#FFFCF8',
};

export default function BusinessDetailsScreen(): React.JSX.Element {
  const { profile, saveBusinessProfile } = useAppData();
  const [draft, setDraft] = useState<BusinessProfile | null>(null);
  const details = draft ?? profile;
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const updateDetail = (key: keyof BusinessProfile, value: string) => {
    setDraft((current) => ({ ...(current ?? profile), [key]: value }));
    setSaved(false);
  };

  const saveChanges = async () => {
    setIsSaving(true);
    try {
      await saveBusinessProfile(details);
      setIsEditing(false);
      setSaved(true);
      setDraft(null);
    } catch (error) {
      Alert.alert(
        'Could not save business details',
        error instanceof Error ? error.message : 'Please try again.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Back to profile"
          style={styles.backButton}
          activeOpacity={0.75}
          onPress={() => router.replace('/profile')}
        >
          <Ionicons name="chevron-back" size={20} color={COLORS.ink} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Business details</Text>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel={isEditing ? 'Editing business details' : 'Edit business details'}
          style={styles.editButton}
          activeOpacity={0.75}
          disabled={isEditing}
          onPress={() => {
            setDraft(profile);
            setIsEditing(true);
            setSaved(false);
          }}
        >
          <Text style={styles.editText}>{isEditing ? 'Editing' : 'Edit'}</Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.identityCard}>
          <View style={styles.logo}>
            <Text style={styles.logoText}>
              {details.businessName
                .trim()
                .split(/\s+/)
                .slice(0, 2)
                .map((part) => part[0]?.toUpperCase() ?? '')
                .join('')}
            </Text>
          </View>
          <View style={styles.identityText}>
            <Text style={styles.identityName}>
              {details.businessName || 'Business name not set'}
            </Text>
            <Text style={styles.identityLocation}>
              {[details.city, details.country].filter(Boolean).join(', ') || 'Location not set'}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionLabel}>BUSINESS INFORMATION</Text>
        <View style={styles.formCard}>
          {DETAIL_FIELDS.map((field, index) => {
            const isDescription = field.key === 'description';
            const keyboardType =
              field.key === 'phone'
                ? 'phone-pad'
                : field.key === 'businessEmail'
                  ? 'email-address'
                  : 'default';

            return (
              <View
                key={field.key}
                style={[
                  styles.field,
                  index !== DETAIL_FIELDS.length - 1 && styles.fieldDivider,
                ]}
              >
                <Text style={styles.fieldLabel}>{field.label}</Text>
                <TextInput
                  accessibilityLabel={field.label}
                  style={[
                    styles.input,
                    isDescription && styles.descriptionInput,
                    !isEditing && styles.readOnlyInput,
                  ]}
                  value={details[field.key]}
                  placeholder={field.placeholder}
                  placeholderTextColor={COLORS.muted}
                  onChangeText={(value) => updateDetail(field.key, value)}
                  editable={isEditing}
                  keyboardType={keyboardType}
                  autoCapitalize={field.key === 'businessEmail' ? 'none' : 'sentences'}
                  multiline={isDescription}
                  textAlignVertical={isDescription ? 'top' : 'center'}
                />
              </View>
            );
          })}
        </View>

        <TouchableOpacity
          accessibilityRole="button"
          style={[
            styles.saveButton,
            !isEditing && styles.saveButtonDisabled,
          ]}
          activeOpacity={0.8}
          disabled={!isEditing || isSaving}
          onPress={saveChanges}
        >
          <Text style={styles.saveButtonText}>
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Text>
        </TouchableOpacity>
        {saved ? (
          <Text accessibilityLiveRegion="polite" style={styles.savedMessage}>
            Changes saved to your account.
          </Text>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  backButton: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 19,
    backgroundColor: COLORS.cream,
  },
  headerTitle: {
    color: COLORS.ink,
    fontFamily: 'serif',
    fontSize: 20,
    fontWeight: '700',
  },
  editButton: {
    minWidth: 48,
    alignItems: 'flex-end',
    paddingVertical: 8,
  },
  editText: {
    color: COLORS.burgundy,
    fontSize: 13,
    fontWeight: '700',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
  },
  identityCard: {
    minHeight: 88,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 18,
    backgroundColor: COLORS.burgundy,
  },
  logo: {
    width: 54,
    height: 54,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 27,
    borderWidth: 2,
    borderColor: '#E8C9B6',
    backgroundColor: '#F1DECE',
  },
  logoText: {
    color: COLORS.burgundy,
    fontFamily: 'serif',
    fontSize: 17,
    fontWeight: '700',
  },
  identityText: {
    flex: 1,
    marginLeft: 14,
  },
  identityName: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  identityLocation: {
    marginTop: 5,
    color: '#E9CFCE',
    fontSize: 12,
  },
  sectionLabel: {
    marginTop: 22,
    marginBottom: 10,
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '700',
    letterSpacing: 1.4,
  },
  formCard: {
    overflow: 'hidden',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  field: {
    paddingHorizontal: 16,
    paddingVertical: 11,
  },
  fieldDivider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  fieldLabel: {
    marginBottom: 5,
    color: COLORS.muted,
    fontSize: 11,
    fontWeight: '600',
  },
  input: {
    minHeight: 24,
    padding: 0,
    color: COLORS.ink,
    fontSize: 14,
  },
  readOnlyInput: {
    color: COLORS.ink,
  },
  descriptionInput: {
    minHeight: 84,
    paddingTop: 4,
  },
  saveButton: {
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    borderRadius: 24,
    backgroundColor: COLORS.burgundy,
  },
  saveButtonDisabled: {
    opacity: 0.48,
  },
  saveButtonText: {
    color: COLORS.white,
    fontSize: 14,
    fontWeight: '700',
  },
  savedMessage: {
    marginTop: 10,
    color: COLORS.muted,
    fontSize: 12,
    textAlign: 'center',
  },
});
