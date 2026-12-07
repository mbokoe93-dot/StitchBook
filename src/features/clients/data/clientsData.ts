
export interface Client {
  id: string;
  initials: string;
  name: string;
  avatarBg: string;
  category: string;
  measurementGender: string;
  measurementsCount: number;
  lastUpdated: string;
  isFavourite: boolean;
  isRecent: boolean;
  upcomingFitting?: {
    garment: string;
    stage: string;
    dateLabel: string;
  };
}

export const CLIENTS_DATA: Client[] = [
  {
    id: '1',
    initials: 'AO',
    name: 'Amara Okafor',
    avatarBg: '#EBD9C8',
    category: 'Bridal',
    measurementGender: 'Female',
    measurementsCount: 12,
    lastUpdated: 'Today',
    isFavourite: true,
    isRecent: true,
    upcomingFitting: {
      garment: 'Bridal gown',
      stage: 'Fitting 2',
      dateLabel: 'Today',
    },
  },
  {
    id: '2',
    initials: 'JM',
    name: 'James Mensah',
    avatarBg: '#D8E0D7',
    category: 'Menswear',
    measurementGender: 'Male',
    measurementsCount: 9,
    lastUpdated: 'Yesterday',
    isFavourite: true,
    isRecent: true,
    upcomingFitting: {
      garment: 'Three-piece suit',
      stage: 'Cutting',
      dateLabel: 'Tomorrow',
    },
  },
  {
    id: '3',
    initials: 'SZ',
    name: 'Sofia Zane',
    avatarBg: '#DFDCE8',
    category: 'Evening wear',
    measurementGender: 'Female',
    measurementsCount: 14,
    lastUpdated: '18 Sep',
    isFavourite: false,
    isRecent: true,
  },
  {
    id: '4',
    initials: 'EA',
    name: 'Efua Asante',
    avatarBg: '#EED5C6',
    category: 'Womenswear',
    measurementGender: 'Female',
    measurementsCount: 8,
    lastUpdated: '12 Sep',
    isFavourite: false,
    isRecent: false,
  },
  {
    id: '5',
    initials: 'KB',
    name: 'Kojo Boateng',
    avatarBg: '#DBD6CF',
    category: 'Menswear',
    measurementGender: 'Male',
    measurementsCount: 11,
    lastUpdated: '06 Sep',
    isFavourite: false,
    isRecent: false,
  },
];
