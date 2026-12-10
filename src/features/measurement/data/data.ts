export const MEASUREMENT_FIELDS = [
  { key: 'bust', label: 'Bust' },
  { key: 'waist', label: 'Waist' },
  { key: 'hip', label: 'Hip' },
  { key: 'shoulder', label: 'Shoulder' },
  { key: 'sleeve', label: 'Sleeve' },
  { key: 'length', label: 'Length' },
] as const;

export type MeasurementFieldKey = (typeof MEASUREMENT_FIELDS)[number]['key'];

export interface MeasurementRecord {
  id: string;
  clientId: string;
  gender: 'Woman' | 'Man';
  values: Record<string, string>;
  recordedAt: string;
}
