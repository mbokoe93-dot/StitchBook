export interface Client {
  id: string;
  initials: string;
  avatarBg: string;
  name: string;
  category: string;
  measurementGender: 'Woman' | 'Man';
  measurementsCount: number;
  lastUpdated: string;
  updatedAt: string;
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