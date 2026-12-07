export interface Client {
  id: string;
  initials: string;
  avatarBg: string;
  name: string;
  category: string;
  measurementGender: 'Woman' | 'Man';
  measurementsCount: number;
  lastUpdated: string;
  isRecent: boolean;
  isFavourite: boolean;
  // Optional fields for upcoming fittings on the Home screen
  hasUpcomingFitting: boolean;
  fittingTask?: string;
  fittingDay?: string;
  isCustomClient?: boolean;
  phone?: string;
  email?: string;
  notes?: string;
  sendAppointmentReminders?: boolean;
}

export interface NewClientRecord {
  fullName: string;
  phone: string;
  email: string;
  notes: string;
  sendReminders?: boolean;
}

export const CLIENTS_DATA: Client[] = [
  {
    id: '1',
    initials: 'AO',
    avatarBg: '#EBD9C8',
    name: 'Amara Okafor',
    category: 'Bridal',
    measurementGender: 'Woman',
    measurementsCount: 12,
    lastUpdated: '12 Sep',
    isRecent: true,
    isFavourite: true,
    hasUpcomingFitting: true,
    fittingTask: 'Bridal gown · Fitting 2',
    fittingDay: 'Today',
  },
  {
    id: '2',
    initials: 'JM',
    avatarBg: '#D8E0D5',
    name: 'James Mensah',
    category: 'Menswear',
    measurementGender: 'Man',
    measurementsCount: 11,
    lastUpdated: '08 Sep',
    isRecent: true,
    isFavourite: true,
    hasUpcomingFitting: true,
    fittingTask: 'Three-piece suit · Cutting',
    fittingDay: 'Tomorrow',
  },
  {
    id: '3',
    initials: 'SZ',
    avatarBg: '#DDD6E8',
    name: 'Sofia Zane',
    category: 'Evening wear',
    measurementGender: 'Woman',
    measurementsCount: 14,
    lastUpdated: '30 Aug',
    isRecent: true,
    isFavourite: false,
    hasUpcomingFitting: true,
    fittingTask: 'Silk evening dress · Hemming',
    fittingDay: 'Friday',
  },
  {
    id: '4',
    initials: 'EA',
    avatarBg: '#EED6C9',
    name: 'Efua Asante',
    category: 'Womenswear',
    measurementGender: 'Woman',
    measurementsCount: 8,
    lastUpdated: '12 Sep',
    isRecent: false,
    isFavourite: false,
    hasUpcomingFitting: true,
    fittingTask: 'Aso-ebi corset · Fitting 1',
    fittingDay: 'Next Mon',
  },
  {
    id: '5',
    initials: 'KB',
    avatarBg: '#DDD5CC',
    name: 'Kojo Boateng',
    category: 'Menswear',
    measurementGender: 'Man',
    measurementsCount: 9,
    lastUpdated: '18 Aug',
    isRecent: false,
    isFavourite: false,
    hasUpcomingFitting: false,
  },
];

export function addClientRecord(values: NewClientRecord): Client {
  const nextId = String(
    CLIENTS_DATA.reduce(
      (largestId, client) => Math.max(largestId, Number(client.id) || 0),
      0,
    ) + 1,
  );
  const initials = values.fullName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
  const client: Client = {
    id: nextId,
    initials,
    avatarBg: '#EBD9C8',
    name: values.fullName.trim(),
    category: 'Womenswear',
    measurementGender: 'Woman',
    measurementsCount: 0,
    lastUpdated: 'Just now',
    isRecent: true,
    isFavourite: false,
    hasUpcomingFitting: false,
    isCustomClient: true,
    phone: values.phone.trim(),
    email: values.email.trim(),
    notes: values.notes.trim(),
    sendAppointmentReminders: values.sendReminders ?? true,
  };

  CLIENTS_DATA.push(client);
  return client;
}

export function addClientMeasurement(clientId: string): void {
  const client = CLIENTS_DATA.find((item) => item.id === clientId);
  if (!client) return;

  client.measurementsCount += 1;
  client.lastUpdated = 'Today';
}