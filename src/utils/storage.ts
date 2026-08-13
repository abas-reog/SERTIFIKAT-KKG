import { TeacherRegistration, SpreadsheetConfig } from '../types';

const STORAGE_KEY = 'kkg_sampung_registrations_v1';
const CONFIG_KEY = 'kkg_sampung_spreadsheet_config_v1';

export const INITIAL_SAMPLE_DATA: TeacherRegistration[] = [
  {
    id: 'reg-001',
    registrationNumber: 'KKG-SMPG-2026-001',
    fullName: 'Siti Rahmawati, S.Pd.',
    nip: '198205122008012015',
    schoolName: 'SD NEGERI 1 SAMPUNG',
    role: 'Peserta',
    kkgGroup: 'Kelas 1',
    createdAt: '2026-07-20T08:30:00.000Z'
  },
  {
    id: 'reg-002',
    registrationNumber: 'KKG-SMPG-2026-002',
    fullName: 'Budi Santoso, S.Pd.SD',
    nip: '197911042006041008',
    schoolName: 'SD NEGERI 1 GELANGKULON',
    role: 'Panitia',
    kkgGroup: '',
    createdAt: '2026-07-20T09:15:00.000Z'
  },
  {
    id: 'reg-003',
    registrationNumber: 'KKG-SMPG-2026-003',
    fullName: 'Ahmad Nur Hidayat, S.Pd.I',
    nip: '199003182019031012',
    schoolName: 'SD NEGERI 3 CARANGREJO',
    role: 'Peserta',
    kkgGroup: 'PAI',
    createdAt: '2026-07-21T10:00:00.000Z'
  },
  {
    id: 'reg-004',
    registrationNumber: 'KKG-SMPG-2026-004',
    fullName: 'Eko Prasetyo, S.Pd.',
    nip: '-',
    schoolName: 'SD NEGERI 2 JENANGAN',
    role: 'Peserta',
    kkgGroup: 'PJOK',
    createdAt: '2026-07-21T11:20:00.000Z'
  },
  {
    id: 'reg-005',
    registrationNumber: 'KKG-SMPG-2026-005',
    fullName: 'Dewi Lestari, S.Pd.SD',
    nip: '198608242010012020',
    schoolName: 'SD NEGERI 1 TULUNG',
    role: 'Peserta',
    kkgGroup: 'Kelas 4',
    createdAt: '2026-07-22T08:05:00.000Z'
  }
];

export function getRegistrations(): TeacherRegistration[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_SAMPLE_DATA));
      return INITIAL_SAMPLE_DATA;
    }
    return JSON.parse(data);
  } catch (error) {
    console.error('Failed to load registrations:', error);
    return INITIAL_SAMPLE_DATA;
  }
}

export function saveRegistration(newTeacher: Omit<TeacherRegistration, 'id' | 'registrationNumber' | 'createdAt'>): TeacherRegistration {
  const current = getRegistrations();
  const indexNumber = current.length + 1;
  const registrationNumber = `KKG-SMPG-2026-${String(indexNumber).padStart(3, '0')}`;
  
  const created: TeacherRegistration = {
    ...newTeacher,
    id: 'reg-' + Date.now() + '-' + Math.random().toString(36).substring(2, 7),
    registrationNumber,
    createdAt: new Date().toISOString()
  };

  const updated = [created, ...current];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));

  // Trigger auto sync to spreadsheet if configured
  syncToSpreadsheetIfConfigured(created);

  return created;
}

export function updateRegistration(id: string, updatedFields: Partial<TeacherRegistration>): TeacherRegistration[] {
  const current = getRegistrations();
  const updated = current.map(item => item.id === id ? { ...item, ...updatedFields } : item);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function deleteRegistration(id: string): TeacherRegistration[] {
  const current = getRegistrations();
  const updated = current.filter(item => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function getSpreadsheetConfig(): SpreadsheetConfig {
  try {
    const data = localStorage.getItem(CONFIG_KEY);
    if (data) {
      return JSON.parse(data);
    }
  } catch (e) {
    console.error(e);
  }
  return {
    webAppUrl: '',
    autoSync: false
  };
}

export function saveSpreadsheetConfig(config: SpreadsheetConfig): void {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
}

export async function syncToSpreadsheetIfConfigured(registration: TeacherRegistration): Promise<boolean> {
  const config = getSpreadsheetConfig();
  if (!config.webAppUrl || !config.autoSync) {
    return false;
  }

  try {
    await fetch(config.webAppUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8'
      },
      body: JSON.stringify(registration)
    });

    config.lastSyncedAt = new Date().toISOString();
    saveSpreadsheetConfig(config);
    return true;
  } catch (err) {
    console.warn('Google Sheets auto-sync failed or blocked by CORS:', err);
    return false;
  }
}
