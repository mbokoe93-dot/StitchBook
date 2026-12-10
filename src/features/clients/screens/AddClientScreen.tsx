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

import CustomTextInput from '../../auth/components/CustomTextInput';
import CustomButton from '../../../shared/components/CustomButton';
import { COLORS } from '../../../shared/themes/colors';
import { styles } from '../styles/addClient.styles';
import { useAppData } from '@/shared/data/AppDataContext';

export default function AddClientScreen(): React.JSX.Element {
  const { addClient } = useAppData();
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [sendReminders, setSendReminders] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  const saveClient = async () => {
    const name = fullName.trim();
    if (!name) {
      Alert.alert('Name required', 'Enter the client name before saving.');
      return;
    }

    setIsSaving(true);
    try {
      await addClient({ fullName: name, phone, email, notes, sendReminders });
      router.replace('/clientsScreen');
    } catch (error) {
      Alert.alert(
        'Could not save client',
        error instanceof Error ? error.message : 'Please try again.',
      );
    } finally {
      setIsSaving(false);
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
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="chevron-back" size={18} color={COLORS.ink} />
          </TouchableOpacity>

          <View style={styles.headerTitle}>
            <Text style={styles.eyebrow}>CLIENT PROFILE</Text>
            <Text style={styles.title}>Add client</Text>
          </View>

          <TouchableOpacity
            onPress={saveClient}
            accessibilityRole="button"
            accessibilityLabel="Save client"
          >
            <Text style={styles.saveText}>{isSaving ? 'Saving...' : 'Save'}</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.photoArea}>
          <View
            style={styles.photoButton}
            accessible
            accessibilityRole="image"
            accessibilityLabel="Client photo placeholder"
          >
            <Ionicons
              name="camera-outline"
              size={23}
              color={COLORS.deeoBurgundy}
            />
            <View style={styles.photoPlus}>
              <Ionicons name="add" size={16} color={COLORS.warmIvory} />
            </View>
          </View>
          <Text style={styles.photoCaption}>Add a photo</Text>
        </View>

        <Text style={styles.sectionLabel}>PERSONAL DETAILS</Text>

        <View style={styles.nameField}>
          <Text style={styles.fieldLabel}>Full name</Text>
          <CustomTextInput
            value={fullName}
            onChangeText={setFullName}
            hintText="Full name"
            autoCapitalize="words"
            placeholderTextColor={COLORS.warmTaupe}
            containerStyle={styles.input}
            accessibilityLabel="Full name"
          />
        </View>

        <View style={styles.contactRow}>
          <View style={styles.contactField}>
            <Text style={styles.fieldLabel}>Phone</Text>
            <CustomTextInput
              value={phone}
              onChangeText={setPhone}
              hintText="Phone number"
              keyboardType="phone-pad"
              placeholderTextColor={COLORS.warmTaupe}
              containerStyle={styles.input}
              accessibilityLabel="Phone number"
            />
          </View>

          <View style={styles.contactField}>
            <Text style={styles.fieldLabel}>Email</Text>
            <CustomTextInput
              value={email}
              onChangeText={setEmail}
              hintText="Email address"
              keyboardType="email-address"
              autoCapitalize="none"
              placeholderTextColor={COLORS.warmTaupe}
              containerStyle={styles.input}
              accessibilityLabel="Email address"
            />
          </View>
        </View>

        <View style={styles.nextStepCard}>
          <View style={styles.nextStepTop}>
            <View style={styles.nextStepIcon}>
              <Ionicons
                name="document-text-outline"
                size={19}
                color={COLORS.deeoBurgundy}
              />
            </View>
            <View>
              <Text style={styles.nextStepEyebrow}>NEXT STEP</Text>
              <Text style={styles.nextStepTitle}>
                Create their first order
              </Text>
            </View>
          </View>

          <Text style={styles.nextStepDescription}>
            Choose a style type and set the delivery date after saving this
            client.
          </Text>

          <View style={styles.continueRow}>
            <View style={styles.checkBox}>
              <Ionicons name="checkmark" size={13} color={COLORS.warmIvory} />
            </View>
            <Text style={styles.continueText}>Continue to create order</Text>
            <Ionicons
              name="chevron-forward"
              size={15}
              color={COLORS.deeoBurgundy}
            />
          </View>
        </View>

        <View style={styles.nameField}>
          <Text style={styles.fieldLabel}>Tailor notes</Text>
          <CustomTextInput
            value={notes}
            onChangeText={setNotes}
            hintText="Optional fitting notes"
            multiline
            numberOfLines={3}
            textAlignVertical="top"
            placeholderTextColor={COLORS.warmTaupe}
            containerStyle={[
              styles.input,
              { minHeight: 64, alignItems: 'flex-start' },
            ]}
            inputStyle={styles.notesField}
            accessibilityLabel="Tailor notes"
          />
        </View>

        <TouchableOpacity
          style={styles.reminderRow}
          onPress={() => setSendReminders((current) => !current)}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: sendReminders }}
        >
          <View
            style={[
              styles.checkBox,
              !sendReminders && {
                backgroundColor: 'transparent',
                borderWidth: 1,
                borderColor: COLORS.warmTaupe,
              },
            ]}
          >
            {sendReminders ? (
              <Ionicons
                name="checkmark"
                size={13}
                color={COLORS.warmIvory}
              />
            ) : null}
          </View>
          <Text style={styles.reminderText}>Send appointment reminders</Text>
          <Ionicons
            name="notifications-outline"
            size={15}
            color={COLORS.warmTaupe}
          />
        </TouchableOpacity>

        <CustomButton
          title={isSaving ? 'Saving...' : 'Add client'}
          icon="user-plus"
          onPress={saveClient}
          disabled={isSaving}
          style={styles.primaryButton}
          textStyle={styles.primaryButtonText}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
