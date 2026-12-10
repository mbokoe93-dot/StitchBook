
import React, { useState } from 'react';
import {
  Alert,
  ActivityIndicator,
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
import type { CatalogueCategory } from '../../catalogue/data/catalogueData';
import { styles } from '../styles/createOrder.styles';
import { useAppData } from '@/shared/data/AppDataContext';

const STYLE_TYPES: CatalogueCategory[] = [
  'Bridal',
  'Traditional',
  'Suit',
  'Evening',
  'Casual',
  'Other',
];

const FITTING_COUNTS = [1, 2, 3, 4];

interface CreateOrderFormProps {
  clientId?: string;
  styleId?: string;
}

export default function CreateOrderForm({
  clientId,
  styleId,
}: CreateOrderFormProps): React.JSX.Element {
  const { clients, catalogueStyles, addOrder, loading, error } = useAppData();

  const [selectedClientId, setSelectedClientId] = useState(clientId ?? '');
  const [isSaving, setIsSaving] = useState(false);

  const initialStyle = catalogueStyles.find((item) => item.id === styleId);

  const [styleType, setStyleType] = useState<CatalogueCategory>(
    initialStyle?.category ?? 'Bridal',
  );

  const [styleName, setStyleName] = useState<string | null>(null);
  const [deliveryDate, setDeliveryDate] = useState('');
  const [fittings, setFittings] = useState(3);
  const [notes, setNotes] = useState('');
  const [catalogueStyleId, setCatalogueStyleId] = useState(
    styleId ?? '',
  );

  // Order payment fields
  const [totalAmount, setTotalAmount] = useState('');
  const [amountPaid, setAmountPaid] = useState('0');

  const [clientPickerOpen, setClientPickerOpen] = useState(false);
  const [fittingsOpen, setFittingsOpen] = useState(false);

  const selectedClient =
    clients.find((client) => client.id === selectedClientId) ?? clients[0];

  const selectedStyle = catalogueStyles.find(
    (item) => item.id === catalogueStyleId,
  );

  const currentStyleName = styleName ?? selectedStyle?.title ?? '';
  const currentStyleType = selectedStyle?.category ?? styleType;

  const openCatalogue = () => {
    router.push({
      pathname: '/catalogue',
      params: {
        selectForOrder: '1',
        clientId: selectedClient?.id ?? '',
      },
    });
  };

  const saveOrder = async () => {
    if (!selectedClient) {
      Alert.alert(
        'Select a client',
        'Add or select a client before saving an order.',
      );
      return;
    }

    if (!currentStyleName.trim()) {
      Alert.alert('Style name required', 'Enter a name for this order.');
      return;
    }

    if (!deliveryDate.trim()) {
      Alert.alert('Delivery date required', 'Enter the delivery date.');
      return;
    }

    const parsedTotalAmount = Number(
      totalAmount.replace(/,/g, '').trim(),
    );

    const parsedAmountPaid = Number(
      amountPaid.replace(/,/g, '').trim() || '0',
    );

    if (!Number.isFinite(parsedTotalAmount) || parsedTotalAmount <= 0) {
      Alert.alert(
        'Invalid order amount',
        'Enter a valid total order amount greater than ₦0.',
      );
      return;
    }

    if (!Number.isFinite(parsedAmountPaid) || parsedAmountPaid < 0) {
      Alert.alert(
        'Invalid payment amount',
        'Amount already paid cannot be negative.',
      );
      return;
    }

    if (parsedAmountPaid > parsedTotalAmount) {
      Alert.alert(
        'Payment exceeds order amount',
        'The amount already paid cannot be greater than the total order amount.',
      );
      return;
    }

    setIsSaving(true);

    try {
      await addOrder({
        clientId: selectedClient.id,
        styleName: currentStyleName,
        styleType: currentStyleType,
        deliveryDate,
        fittings,
        notes,

        // Only include this field when a catalogue style is selected.
        ...(catalogueStyleId ? { catalogueStyleId } : {}),

        totalAmount: parsedTotalAmount,
        amountPaid: parsedAmountPaid,
      });

      router.replace({
        pathname: '/orders',
        params: { clientId: selectedClient.id },
      });
    } catch (error) {
      Alert.alert(
        'Could not save order',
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
            <Ionicons name="chevron-back" size={17} color="#493B3A" />
          </TouchableOpacity>

          <View style={styles.headerTitle}>
            <Text style={styles.eyebrow}>NEW ORDER</Text>
            <Text style={styles.title}>Create order</Text>
          </View>

          <TouchableOpacity
            onPress={saveOrder}
            accessibilityRole="button"
            accessibilityLabel="Save order"
            disabled={isSaving || loading}
          >
            <Text style={styles.saveText}>
              {isSaving ? 'Saving...' : 'Save'}
            </Text>
          </TouchableOpacity>
        </View>

        {loading ? <ActivityIndicator /> : null}

        {error ? (
          <Text accessibilityRole="alert">
            Could not load atelier data: {error}
          </Text>
        ) : null}

        {selectedClient ? (
          <TouchableOpacity
            style={styles.clientCard}
            onPress={() => setClientPickerOpen((open) => !open)}
            accessibilityRole="button"
            accessibilityState={{ expanded: clientPickerOpen }}
          >
            <View style={styles.clientAvatar}>
              <Text style={styles.clientInitials}>
                {selectedClient.initials}
              </Text>
            </View>

            <View style={styles.clientInfo}>
              <Text style={styles.clientLabel}>CLIENT</Text>
              <Text style={styles.clientName}>{selectedClient.name}</Text>
              <Text style={styles.clientSubtitle}>
                {selectedClient.isCustomClient
                  ? 'New client'
                  : 'Existing client'}
              </Text>
            </View>

            <Text style={styles.changeText}>Change</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.clientCard}>
            <Text style={styles.clientName}>
              Add a client before creating an order.
            </Text>
            <TouchableOpacity onPress={() => router.push('/clients/add')}>
              <Text style={styles.changeText}>Add client</Text>
            </TouchableOpacity>
          </View>
        )}

        {clientPickerOpen && clients.length > 0 ? (
          <View style={styles.picker}>
            {clients.map((client) => (
              <TouchableOpacity
                key={client.id}
                style={styles.pickerOption}
                onPress={() => {
                  setSelectedClientId(client.id);
                  setClientPickerOpen(false);
                }}
              >
                <Text style={styles.pickerOptionText}>{client.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        ) : null}

        <Text style={styles.sectionLabel}>TYPE OF STYLE</Text>

        <View style={styles.typeGrid}>
          {STYLE_TYPES.map((type) => {
            const active = styleType === type;

            return (
              <TouchableOpacity
                key={type}
                style={[styles.typeButton, active && styles.activeTypeButton]}
                onPress={() => {
                  setStyleType(type);
                  setCatalogueStyleId('');
                }}
                accessibilityRole="radio"
                accessibilityState={{ selected: active }}
              >
                <Text
                  style={[styles.typeText, active && styles.activeTypeText]}
                >
                  {type === 'Suit' ? 'Suit' : type}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Style name</Text>
          <CustomTextInput
            value={currentStyleName}
            onChangeText={setStyleName}
            hintText="Enter style name"
            containerStyle={styles.input}
            accessibilityLabel="Style name"
          />
        </View>

        <View style={styles.twoColumns}>
          <View style={styles.halfColumn}>
            <Text style={styles.fieldLabel}>Delivery date</Text>
            <CustomTextInput
              value={deliveryDate}
              onChangeText={setDeliveryDate}
              hintText="MM/DD/YYYY"
              iconName="calendar-alt"
              iconColor="#7d2837"
              keyboardType="numbers-and-punctuation"
              containerStyle={styles.input}
              accessibilityLabel="Delivery date"
            />
          </View>

          <View style={[styles.halfColumn, { zIndex: 1 }]}>
            <Text style={styles.fieldLabel}>Fittings</Text>

            <TouchableOpacity
              style={styles.fittingsButton}
              onPress={() => setFittingsOpen((open) => !open)}
              accessibilityRole="button"
              accessibilityState={{ expanded: fittingsOpen }}
            >
              <Text style={styles.fittingsText}>{fittings} fittings</Text>
              <Ionicons name="chevron-down" size={15} color="#493B3A" />
            </TouchableOpacity>

            {fittingsOpen ? (
              <View style={styles.fittingsMenu}>
                {FITTING_COUNTS.map((count) => (
                  <TouchableOpacity
                    key={count}
                    style={styles.fittingOption}
                    onPress={() => {
                      setFittings(count);
                      setFittingsOpen(false);
                    }}
                  >
                    <Text style={styles.fittingsText}>
                      {count} fittings
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : null}
          </View>
        </View>

        {/* ORDER PAYMENT DETAILS */}
        <Text style={styles.sectionLabel}>ORDER PAYMENT DETAILS</Text>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Total order amount (₦)</Text>
          <CustomTextInput
            value={totalAmount}
            onChangeText={setTotalAmount}
            hintText="Enter total garment price"
            keyboardType="decimal-pad"
            containerStyle={styles.input}
            accessibilityLabel="Total order amount in naira"
          />
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Amount already paid (₦)</Text>
          <CustomTextInput
            value={amountPaid}
            onChangeText={setAmountPaid}
            hintText="Enter amount already paid"
            keyboardType="decimal-pad"
            containerStyle={styles.input}
            accessibilityLabel="Amount already paid in naira"
          />
        </View>

        <Text style={styles.clientSubtitle}>
          Enter 0 if the client has not made any payment yet.
        </Text>

        <Text style={styles.sectionLabel}>STYLE REFERENCE</Text>

        <View style={styles.referenceRow}>
          <TouchableOpacity
            style={styles.referenceCard}
            onPress={openCatalogue}
            accessibilityRole="button"
          >
            {selectedStyle ? (
              <>
                <Image
                  source={{ uri: selectedStyle.imageUrl }}
                  style={[
                    styles.referenceImageContent,
                    styles.referenceImage,
                  ]}
                  resizeMode="cover"
                />

                <View style={styles.referenceInfo}>
                  <Text style={styles.referenceTitle} numberOfLines={1}>
                    Select from catalogue
                  </Text>
                  <Text style={styles.referenceSubtitle} numberOfLines={1}>
                    {selectedStyle.title}
                  </Text>
                </View>
              </>
            ) : (
              <View style={[styles.referenceImage, styles.referenceInfo]}>
                <Text style={styles.referenceTitle}>
                  Select from catalogue
                </Text>
                <Text style={styles.referenceSubtitle}>
                  Choose a style
                </Text>
              </View>
            )}
          </TouchableOpacity>

          <View
            style={styles.uploadButton}
            accessibilityLabel="Upload a style reference"
          >
            <View style={styles.uploadIcon}>
              <Ionicons
                name="cloud-upload-outline"
                size={15}
                color="#762433"
              />
            </View>
            <Text style={styles.uploadTitle}>Upload new style</Text>
            <Text style={styles.uploadSubtitle}>JPG or PNG</Text>
          </View>
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Order notes</Text>
          <CustomTextInput
            value={notes}
            onChangeText={setNotes}
            hintText="Add fitting or fabric notes"
            multiline
            numberOfLines={3}
            textAlignVertical="top"
            containerStyle={styles.notesInput}
            inputStyle={styles.notesText}
            accessibilityLabel="Order notes"
          />
        </View>

        <CustomButton
          title={isSaving ? 'Saving...' : 'Save order'}
          icon="check"
          onPress={saveOrder}
          disabled={isSaving || loading || clients.length === 0}
          style={styles.saveButton}
          textStyle={styles.saveButtonText}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
