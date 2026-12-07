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
import { CLIENTS_DATA } from '../../clients/data/data';
import {
  CATALOGUE_DATA,
  type CatalogueCategory,
} from '../../catalogue/data/catalogueData';
import { addOrderRecord } from '../data/orderdata';
import { styles } from '../styles/createOrder.styles';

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
  const [selectedClientId, setSelectedClientId] = useState(
    () => CLIENTS_DATA.find((client) => client.id === clientId)?.id ?? CLIENTS_DATA[0].id,
  );
  const initialStyle = CATALOGUE_DATA.find((item) => item.id === styleId);
  const [styleType, setStyleType] = useState<CatalogueCategory>(
    initialStyle?.category ?? 'Bridal',
  );
  const [styleName, setStyleName] = useState(initialStyle?.title ?? '');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [fittings, setFittings] = useState(3);
  const [notes, setNotes] = useState('');
  const [catalogueStyleId, setCatalogueStyleId] = useState(
    initialStyle?.id ?? '',
  );
  const [clientPickerOpen, setClientPickerOpen] = useState(false);
  const [fittingsOpen, setFittingsOpen] = useState(false);

  const selectedClient =
    CLIENTS_DATA.find((client) => client.id === selectedClientId) ??
    CLIENTS_DATA[0];
  const selectedStyle = CATALOGUE_DATA.find(
    (item) => item.id === catalogueStyleId,
  );

  const openCatalogue = () => {
    router.push({
      pathname: '/catalogue',
      params: {
        selectForOrder: '1',
        clientId: selectedClient.id,
      },
    });
  };

  const saveOrder = () => {
    if (!styleName.trim()) {
      Alert.alert('Style name required', 'Enter a name for this order.');
      return;
    }
    if (!deliveryDate.trim()) {
      Alert.alert('Delivery date required', 'Enter the delivery date.');
      return;
    }

    addOrderRecord({
      clientId: selectedClient.id,
      styleName,
      styleType,
      deliveryDate,
      fittings,
      notes,
      catalogueStyleId: catalogueStyleId || undefined,
    });
    Alert.alert('Order saved', `The order for ${selectedClient.name} was saved.`, [
      {
        text: 'Done',
        onPress: () =>
          router.replace({
            pathname: '/orders',
            params: { clientId: selectedClient.id },
          }),
      },
    ]);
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
          >
            <Text style={styles.saveText}>Save</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.clientCard}
          onPress={() => setClientPickerOpen((open) => !open)}
          accessibilityRole="button"
          accessibilityState={{ expanded: clientPickerOpen }}
        >
          <View style={styles.clientAvatar}>
            <Text style={styles.clientInitials}>{selectedClient.initials}</Text>
          </View>
          <View style={styles.clientInfo}>
            <Text style={styles.clientLabel}>CLIENT</Text>
            <Text style={styles.clientName}>{selectedClient.name}</Text>
            <Text style={styles.clientSubtitle}>
              {selectedClient.isCustomClient ? 'New client' : 'Existing client'}
            </Text>
          </View>
          <Text style={styles.changeText}>Change</Text>
        </TouchableOpacity>

        {clientPickerOpen ? (
          <View style={styles.picker}>
            {CLIENTS_DATA.map((client) => (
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
                <Text style={[styles.typeText, active && styles.activeTypeText]}>
                  {type === 'Suit' ? 'Suit' : type}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.field}>
          <Text style={styles.fieldLabel}>Style name</Text>
          <CustomTextInput
            value={styleName}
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
                    <Text style={styles.fittingsText}>{count} fittings</Text>
                  </TouchableOpacity>
                ))}
              </View>
            ) : null}
          </View>
        </View>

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
                <Text style={styles.referenceTitle}>Select from catalogue</Text>
                <Text style={styles.referenceSubtitle}>Choose a style</Text>
              </View>
            )}
          </TouchableOpacity>

          <View style={styles.uploadButton} accessibilityLabel="Upload a style reference">
            <View style={styles.uploadIcon}>
              <Ionicons name="cloud-upload-outline" size={15} color="#762433" />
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
          title="Save order"
          icon="check"
          onPress={saveOrder}
          style={styles.saveButton}
          textStyle={styles.saveButtonText}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
