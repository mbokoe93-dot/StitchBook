import React, { useMemo, useState } from 'react';
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, router, useLocalSearchParams } from 'expo-router';
import {
  MEASUREMENT_FIELDS,
} from '../data/data';
import { styles } from '../styles/newMeasurement.styles';
import { useAppData } from '@/shared/data/AppDataContext';

export default function NewMeasurementScreen(): React.JSX.Element {
  const { clientId } = useLocalSearchParams<{ clientId?: string }>();
  const {
    clients,
    measurementTemplates,
    measurementTemplatesConfigured,
    addMeasurement,
    loading,
  } = useAppData();
  const fields = useMemo(
    () =>
      measurementTemplatesConfigured
        ? measurementTemplates
        : MEASUREMENT_FIELDS.map((field) => ({
            id: field.key,
            name: field.label,
            unit: 'in',
          })),
    [measurementTemplates, measurementTemplatesConfigured],
  );
  const [selectedClientId, setSelectedClientId] = useState(clientId ?? '');
  const [clientPickerOpen, setClientPickerOpen] = useState(false);
  const [measurementGender, setMeasurementGender] = useState<'Woman' | 'Man' | null>(
    null,
  );
  const [measurements, setMeasurements] = useState<Record<string, string>>({});
  const [isSaving, setIsSaving] = useState(false);
  const selectedClient = clients.find((client) => client.id === selectedClientId)
    ?? clients[0];
  const currentGender =
    measurementGender ?? selectedClient?.measurementGender ?? 'Woman';
  const measurementValues = Object.fromEntries(
    fields.map((field) => [field.id, measurements[field.id] ?? '']),
  );

  const updateMeasurement = (key: string, value: string) => {
    setMeasurements((current) => ({ ...current, [key]: value }));
  };

  const saveMeasurement = async () => {
    if (!selectedClient) {
      Alert.alert('Select a client', 'Choose a client before saving measurements.');
      return;
    }

    setIsSaving(true);
    try {
      await addMeasurement(
        selectedClient.id,
        currentGender,
        measurementValues,
      );
      router.replace('/measurement');
    } catch (error) {
      Alert.alert(
        'Could not save measurements',
        error instanceof Error ? error.message : 'Please try again.',
      );
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <View style={styles.safeArea}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Link href="/measurement" asChild>
            <TouchableOpacity style={styles.backButton} accessibilityRole="button">
              <Ionicons name="chevron-back" size={18} color="#493B3A" />
            </TouchableOpacity>
          </Link>
          <View>
            <Text style={styles.eyebrow}>NEW RECORD</Text>
            <Text style={styles.title}>Enter measurement</Text>
          </View>
          <TouchableOpacity onPress={saveMeasurement} accessibilityRole="button"           disabled={isSaving || loading}>
            <Text style={styles.saveText}>{isSaving ? 'Saving...' : 'Save'}</Text>
          </TouchableOpacity>
        </View>

        {loading ? <ActivityIndicator /> : null}
        {clients.length === 0 && !loading ? (
          <TouchableOpacity
            style={styles.clientSelector}
            onPress={() => router.push('/clients/add')}
            accessibilityRole="button"
          >
            <Text style={styles.clientName}>Add a client before recording measurements</Text>
          </TouchableOpacity>
        ) : null}

        <View style={styles.toggleRow}>
          <TouchableOpacity style={[styles.toggleOption, styles.toggleActive]}>
            <Text style={[styles.toggleText, styles.toggleTextActive]}>
              Existing client
            </Text>
          </TouchableOpacity>
          <Link href="/clients/add" asChild>
            <TouchableOpacity style={styles.toggleOption}>
              <Text style={styles.toggleText}>Add new client</Text>
            </TouchableOpacity>
          </Link>
        </View>

        <Text style={styles.fieldLabel}>Select client</Text>
        <TouchableOpacity
          style={styles.clientSelector}
          onPress={() => setClientPickerOpen((open) => !open)}
          accessibilityRole="button"
          accessibilityState={{ expanded: clientPickerOpen }}
        >
          {selectedClient ? (
            <View
              style={[
                styles.avatar,
                { backgroundColor: selectedClient.avatarBg },
              ]}
            >
              <Text style={styles.avatarText}>{selectedClient.initials}</Text>
            </View>
          ) : null}
          <Text style={styles.clientName}>
            {selectedClient?.name ?? 'Choose a client'}
          </Text>
          <Ionicons
            name={clientPickerOpen ? 'chevron-up' : 'chevron-down'}
            size={18}
            color="#493B3A"
          />
        </TouchableOpacity>

        {clientPickerOpen ? (
          <View style={styles.dropdown}>
            {clients.map((client) => (
              <TouchableOpacity
                key={client.id}
                style={styles.dropdownOption}
                onPress={() => {
                  setSelectedClientId(client.id);
                  setMeasurementGender(client.measurementGender);
                  setClientPickerOpen(false);
                }}
              >
                <Text style={styles.dropdownName}>{client.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : null}

        <Text style={styles.measurementForLabel}>MEASUREMENT FOR</Text>
        <View style={styles.genderRow}>
          {(['Woman', 'Man'] as const).map((gender) => {
            const active = currentGender === gender;
            return (
              <TouchableOpacity
                key={gender}
                style={[
                  styles.genderButton,
                  active && styles.genderButtonActive,
                ]}
                onPress={() => setMeasurementGender(gender)}
                accessibilityRole="radio"
                accessibilityState={{ selected: active }}
              >
                <Text
                  style={[
                    styles.genderText,
                    active && styles.genderTextActive,
                  ]}
                >
                  {gender}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Body measurements</Text>
          <Text style={styles.editText}>Edit fields</Text>
        </View>

        <View style={styles.measurementGrid}>
          {fields.map((field) => (
            <View key={field.id} style={styles.measurementCell}>
              <Text style={styles.measurementLabel}>{field.name}</Text>
              <View style={styles.measurementInputRow}>
                <TextInput
                  style={styles.measurementInput}
                  value={measurements[field.id] ?? ''}
                  onChangeText={(value) => updateMeasurement(field.id, value)}
                  keyboardType="decimal-pad"
                  selectTextOnFocus
                  accessibilityLabel={`${field.name} measurement`}
                />
                <Text style={styles.unit}>{field.unit}</Text>
              </View>
            </View>
          ))}
        </View>
        {fields.length === 0 ? (
          <Text style={styles.measurementLabel}>
            Add measurement fields in Profile settings before recording.
          </Text>
        ) : null}

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={saveMeasurement}
          disabled={isSaving || loading || fields.length === 0 || !selectedClient}
          accessibilityRole="button"
        >
          <Ionicons name="checkmark" size={17} color="#fffdf9" />
          <Text style={styles.primaryButtonText}>
            {isSaving ? 'Saving...' : 'Save measurement'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}