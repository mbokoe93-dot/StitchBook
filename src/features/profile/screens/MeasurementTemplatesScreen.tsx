import React, { useRef, useState } from 'react';
import {
  Modal,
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

type MeasurementTemplateField = {
  id: string;
  name: string;
  unit: string;
};

const INITIAL_FIELDS: MeasurementTemplateField[] = [
  { id: 'field-1', name: 'Chest', unit: 'in' },
  { id: 'field-2', name: 'Waist', unit: 'in' },
  { id: 'field-3', name: 'Hips', unit: 'in' },
  { id: 'field-4', name: 'Shoulder', unit: 'in' },
  { id: 'field-5', name: 'Sleeve Length', unit: 'in' },
  { id: 'field-6', name: 'Armhole', unit: 'in' },
  { id: 'field-7', name: 'Neck', unit: 'in' },
  { id: 'field-8', name: 'Top Length', unit: 'in' },
  { id: 'field-9', name: 'Trouser Waist', unit: 'in' },
  { id: 'field-10', name: 'Trouser Length', unit: 'in' },
  { id: 'field-11', name: 'Inseam', unit: 'in' },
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

export default function MeasurementTemplatesScreen(): React.JSX.Element {
  const [fields, setFields] = useState(INITIAL_FIELDS);
  const [editorVisible, setEditorVisible] = useState(false);
  const [editingFieldId, setEditingFieldId] = useState<string | null>(null);
  const [fieldName, setFieldName] = useState('');
  const [fieldUnit, setFieldUnit] = useState('in');
  const [validationMessage, setValidationMessage] = useState('');
  const [deleteTarget, setDeleteTarget] =
    useState<MeasurementTemplateField | null>(null);
  const nextCustomFieldId = useRef(12);

  const openAddField = () => {
    setEditingFieldId(null);
    setFieldName('');
    setFieldUnit('in');
    setValidationMessage('');
    setEditorVisible(true);
  };

  const openEditField = (field: MeasurementTemplateField) => {
    setEditingFieldId(field.id);
    setFieldName(field.name);
    setFieldUnit(field.unit);
    setValidationMessage('');
    setEditorVisible(true);
  };

  const saveField = () => {
    const name = fieldName.trim();
    const unit = fieldUnit.trim();

    if (!name || !unit) {
      setValidationMessage('Enter a field name and measurement unit.');
      return;
    }

    const duplicate = fields.some(
      (field) =>
        field.id !== editingFieldId &&
        field.name.trim().toLowerCase() === name.toLowerCase(),
    );
    if (duplicate) {
      setValidationMessage('A field with this name already exists.');
      return;
    }

    if (editingFieldId) {
      setFields((current) =>
        current.map((field) =>
          field.id === editingFieldId ? { ...field, name, unit } : field,
        ),
      );
    } else {
      const newField = {
        id: `field-${nextCustomFieldId.current}`,
        name,
        unit,
      };
      nextCustomFieldId.current += 1;
      setFields((current) => [...current, newField]);
    }

    setEditorVisible(false);
  };

  const deleteField = () => {
    if (!deleteTarget) return;

    setFields((current) =>
      current.filter((field) => field.id !== deleteTarget.id),
    );
    setDeleteTarget(null);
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
        <View style={styles.headerText}>
          <Text style={styles.headerTitle}>Measurement Templates</Text>
          <Text style={styles.headerSubtitle}>FIT & MEASUREMENT SETTINGS</Text>
        </View>
        <View style={styles.headerSpacer} />
      </View>

      <View style={styles.intro}>
        <Text style={styles.description}>
          Manage the measurement fields you use when recording client fittings.
        </Text>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.fieldList}
        showsVerticalScrollIndicator={false}
      >
        {fields.map((field) => (
          <View key={field.id} style={styles.fieldCard}>
            <View style={styles.fieldIcon}>
              <Ionicons
                name="resize-outline"
                size={17}
                color={COLORS.burgundy}
              />
            </View>
            <View style={styles.fieldText}>
              <Text style={styles.fieldName}>{field.name}</Text>
              <Text style={styles.fieldUnit}>Unit · {field.unit}</Text>
            </View>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel={`Edit ${field.name}`}
              style={styles.rowAction}
              activeOpacity={0.7}
              onPress={() => openEditField(field)}
            >
              <Ionicons name="create-outline" size={18} color={COLORS.burgundy} />
            </TouchableOpacity>
            <TouchableOpacity
              accessibilityRole="button"
              accessibilityLabel={`Delete ${field.name}`}
              style={styles.rowAction}
              activeOpacity={0.7}
              onPress={() => setDeleteTarget(field)}
            >
              <Ionicons name="trash-outline" size={17} color={COLORS.muted} />
            </TouchableOpacity>
          </View>
        ))}
        {fields.length === 0 ? (
          <Text style={styles.emptyText}>
            No measurement fields yet. Add a field to get started.
          </Text>
        ) : null}
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity
          accessibilityRole="button"
          style={styles.addButton}
          activeOpacity={0.8}
          onPress={openAddField}
        >
          <Ionicons name="add" size={20} color={COLORS.white} />
          <Text style={styles.addButtonText}>Add Measurement Field</Text>
        </TouchableOpacity>
      </View>

      <Modal
        transparent
        visible={editorVisible}
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setEditorVisible(false)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>
              {editingFieldId ? 'Edit measurement field' : 'Add measurement field'}
            </Text>
            <Text style={styles.inputLabel}>Field name</Text>
            <TextInput
              accessibilityLabel="Measurement field name"
              style={styles.modalInput}
              value={fieldName}
              onChangeText={(value) => {
                setFieldName(value);
                setValidationMessage('');
              }}
              placeholder="For example, Chest"
              placeholderTextColor={COLORS.muted}
              autoCapitalize="words"
              returnKeyType="next"
            />
            <Text style={styles.inputLabel}>Measurement unit</Text>
            <TextInput
              accessibilityLabel="Measurement unit"
              style={styles.modalInput}
              value={fieldUnit}
              onChangeText={(value) => {
                setFieldUnit(value);
                setValidationMessage('');
              }}
              placeholder="Enter a unit"
              placeholderTextColor={COLORS.muted}
              autoCapitalize="none"
            />
            <View style={styles.unitOptions}>
              {['in', 'cm'].map((unit) => (
                <TouchableOpacity
                  key={unit}
                  accessibilityRole="button"
                  accessibilityState={{ selected: fieldUnit === unit }}
                  style={[
                    styles.unitOption,
                    fieldUnit === unit && styles.unitOptionSelected,
                  ]}
                  activeOpacity={0.75}
                  onPress={() => {
                    setFieldUnit(unit);
                    setValidationMessage('');
                  }}
                >
                  <Text
                    style={[
                      styles.unitOptionText,
                      fieldUnit === unit && styles.unitOptionTextSelected,
                    ]}
                  >
                    {unit}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
            {validationMessage ? (
              <Text style={styles.validationMessage}>{validationMessage}</Text>
            ) : null}
            <View style={styles.modalActions}>
              <TouchableOpacity
                accessibilityRole="button"
                style={[styles.modalButton, styles.cancelButton]}
                activeOpacity={0.75}
                onPress={() => setEditorVisible(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                accessibilityRole="button"
                style={[styles.modalButton, styles.confirmButton]}
                activeOpacity={0.75}
                onPress={saveField}
              >
                <Text style={styles.confirmButtonText}>Save Field</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <Modal
        transparent
        visible={deleteTarget !== null}
        animationType="fade"
        statusBarTranslucent
        onRequestClose={() => setDeleteTarget(null)}
      >
        <View style={styles.modalBackdrop}>
          <View
            accessibilityRole="alert"
            style={styles.modalCard}
          >
            <Text style={styles.modalTitle}>Delete measurement field?</Text>
            <Text style={styles.deleteMessage}>
              Remove {deleteTarget?.name ?? 'this field'} from your local
              template list?
            </Text>
            <View style={styles.modalActions}>
              <TouchableOpacity
                accessibilityRole="button"
                style={[styles.modalButton, styles.cancelButton]}
                activeOpacity={0.75}
                onPress={() => setDeleteTarget(null)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                accessibilityRole="button"
                style={[styles.modalButton, styles.deleteButton]}
                activeOpacity={0.75}
                onPress={deleteField}
              >
                <Text style={styles.confirmButtonText}>Delete</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  header: {
    minHeight: 62,
    flexDirection: 'row',
    alignItems: 'center',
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
  headerText: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 10,
  },
  headerTitle: {
    color: COLORS.ink,
    fontFamily: 'serif',
    fontSize: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  headerSubtitle: {
    marginTop: 3,
    color: COLORS.muted,
    fontSize: 8,
    fontWeight: '700',
    letterSpacing: 1.1,
  },
  headerSpacer: {
    width: 38,
  },
  intro: {
    paddingHorizontal: 20,
    paddingTop: 17,
    paddingBottom: 11,
  },
  description: {
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  scrollView: {
    flex: 1,
  },
  fieldList: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  fieldCard: {
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    paddingHorizontal: 12,
    paddingVertical: 9,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  fieldIcon: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 11,
    borderRadius: 12,
    backgroundColor: COLORS.cream,
  },
  fieldText: {
    flex: 1,
  },
  fieldName: {
    color: COLORS.ink,
    fontSize: 13,
    fontWeight: '700',
  },
  fieldUnit: {
    marginTop: 4,
    color: COLORS.muted,
    fontSize: 10,
  },
  rowAction: {
    width: 36,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyText: {
    marginTop: 28,
    color: COLORS.muted,
    fontSize: 13,
    textAlign: 'center',
  },
  footer: {
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  addButton: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderRadius: 24,
    backgroundColor: COLORS.burgundy,
  },
  addButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
  modalBackdrop: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    backgroundColor: 'rgba(32, 21, 22, 0.42)',
  },
  modalCard: {
    width: '100%',
    maxWidth: 380,
    padding: 21,
    borderRadius: 20,
    backgroundColor: COLORS.white,
  },
  modalTitle: {
    color: COLORS.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  inputLabel: {
    marginTop: 17,
    marginBottom: 7,
    color: COLORS.ink,
    fontSize: 12,
    fontWeight: '600',
  },
  modalInput: {
    minHeight: 44,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 12,
    backgroundColor: COLORS.white,
    color: COLORS.ink,
    fontSize: 14,
  },
  unitOptions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 9,
  },
  unitOption: {
    minWidth: 48,
    minHeight: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 16,
    backgroundColor: COLORS.white,
  },
  unitOptionSelected: {
    borderColor: COLORS.burgundy,
    backgroundColor: COLORS.cream,
  },
  unitOptionText: {
    color: COLORS.muted,
    fontSize: 12,
    fontWeight: '600',
  },
  unitOptionTextSelected: {
    color: COLORS.burgundy,
  },
  validationMessage: {
    marginTop: 10,
    color: COLORS.burgundy,
    fontSize: 12,
  },
  deleteMessage: {
    marginTop: 10,
    color: COLORS.muted,
    fontSize: 13,
    lineHeight: 19,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
    marginTop: 21,
  },
  modalButton: {
    minWidth: 88,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 14,
    borderRadius: 20,
  },
  cancelButton: {
    backgroundColor: COLORS.cream,
  },
  cancelButtonText: {
    color: COLORS.ink,
    fontSize: 13,
    fontWeight: '600',
  },
  confirmButton: {
    backgroundColor: COLORS.burgundy,
  },
  deleteButton: {
    backgroundColor: COLORS.burgundy,
  },
  confirmButtonText: {
    color: COLORS.white,
    fontSize: 13,
    fontWeight: '700',
  },
});
