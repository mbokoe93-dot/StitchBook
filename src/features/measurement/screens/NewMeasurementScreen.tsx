import React, { useState } from 'react';
import {
  Alert,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Link, router, useLocalSearchParams } from 'expo-router';
import {
  getMeasurementClients,
  MEASUREMENT_FIELDS,
  MeasurementFieldKey,
  saveMeasurementRecord,
} from '../data/data';
import { styles } from '../styles/newMeasurement.styles';

type MeasurementValues = Record<MeasurementFieldKey, string>;

const EMPTY_MEASUREMENTS: MeasurementValues = {
  bust: '0',
  waist: '0',
  hip: '0',
  shoulder: '0',
  sleeve: '0',
  length: '0',
};

export default function NewMeasurementScreen(): React.JSX.Element {
  const { clientId } = useLocalSearchParams<{ clientId?: string }>();
  const [selectedClientId, setSelectedClientId] = useState(
    () =>
      getMeasurementClients().find((client) => client.id === clientId)?.id ??
      getMeasurementClients()[0]?.id ??
      '',
  );
  const [clientPickerOpen, setClientPickerOpen] = useState(false);
  const [measurementGender, setMeasurementGender] = useState<'Woman' | 'Man'>(
    'Woman',
  );
  const [measurements, setMeasurements] =
    useState<MeasurementValues>(EMPTY_MEASUREMENTS);
  const selectedClient = getMeasurementClients().find(
    (client) => client.id === selectedClientId,
  );

  const updateMeasurement = (key: MeasurementFieldKey, value: string) => {
    setMeasurements((current) => ({ ...current, [key]: value }));
  };

  const saveMeasurement = () => {
    if (!selectedClient) {
      Alert.alert('Select a client', 'Choose a client before saving measurements.');
      return;
    }

    if (!saveMeasurementRecord(selectedClient.id, measurementGender, measurements)) {
      Alert.alert('Unable to save', 'The selected client could not be found.');
      return;
    }

    Alert.alert(
      'Measurement saved',
      `The ${measurementGender.toLowerCase()} measurements for ${selectedClient.name} are ready.`,
      [{ text: 'Done', onPress: () => router.replace('/measurement') }],
    );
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
          <TouchableOpacity onPress={saveMeasurement} accessibilityRole="button">
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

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
            {getMeasurementClients().map((client) => (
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
            const active = measurementGender === gender;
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
          {MEASUREMENT_FIELDS.map((field) => (
            <View key={field.key} style={styles.measurementCell}>
              <Text style={styles.measurementLabel}>{field.label}</Text>
              <View style={styles.measurementInputRow}>
                <TextInput
                  style={styles.measurementInput}
                  value={measurements[field.key]}
                  onChangeText={(value) => updateMeasurement(field.key, value)}
                  keyboardType="decimal-pad"
                  selectTextOnFocus
                  accessibilityLabel={`${field.label} measurement`}
                />
                <Text style={styles.unit}>in</Text>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={saveMeasurement}
          accessibilityRole="button"
        >
          <Ionicons name="checkmark" size={17} color="#fffdf9" />
          <Text style={styles.primaryButtonText}>Save measurement</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}