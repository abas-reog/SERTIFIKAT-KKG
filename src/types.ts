export type RoleType = 'Peserta' | 'Panitia';

export type KKGGroupType = 
  | 'Kelas 1' 
  | 'Kelas 2' 
  | 'Kelas 3' 
  | 'Kelas 4' 
  | 'Kelas 5' 
  | 'Kelas 6' 
  | 'PAI' 
  | 'PJOK';

export interface TeacherRegistration {
  id: string;
  registrationNumber: string;
  fullName: string;
  nip: string;
  schoolName: string;
  role: RoleType;
  kkgGroup?: KKGGroupType | '';
  createdAt: string; // ISO date string
}

export interface KKGSchedule {
  date: string;
  displayDate: string;
  groups: string[];
  location: string;
  description: string;
}

export interface SpreadsheetConfig {
  webAppUrl: string;
  autoSync: boolean;
  lastSyncedAt?: string;
}
