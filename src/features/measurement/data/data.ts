
import {
  addClientMeasurement,
  CLIENTS_DATA,
} from '@/features/clients/data/data';

export const MEASUREMENT_SUMMARY = {
  totalRecords: 128,
  updatedThisWeek: 6,
};

const INITIAL_MEASUREMENT_CLIENT_IDS = new Set(['1', '2', '3', '5']);

export function getMeasurementClients() {
  return CLIENTS_DATA.filter(
    (client) =>
      INITIAL_MEASUREMENT_CLIENT_IDS.has(client.id) || client.isCustomClient,
  );
}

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
  values: Record<MeasurementFieldKey, string>;
  recordedAt: string;
}

export const MEASUREMENT_RECORDS: MeasurementRecord[] = [];

export function saveMeasurementRecord(
  clientId: string,
  gender: MeasurementRecord['gender'],
  values: MeasurementRecord['values'],
): boolean {
  if (!CLIENTS_DATA.some((client) => client.id === clientId)) return false;

  MEASUREMENT_RECORDS.push({
    id: `${clientId}-${Date.now()}-${MEASUREMENT_RECORDS.length + 1}`,
    clientId,
    gender,
    values: { ...values },
    recordedAt: new Date().toISOString(),
  });

  addClientMeasurement(clientId);
  MEASUREMENT_SUMMARY.totalRecords += 1;
  MEASUREMENT_SUMMARY.updatedThisWeek += 1;

  return true;
}
