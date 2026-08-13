import { KKGSchedule, KKGGroupType } from '../types';

export const SAMPUNG_SCHOOLS: string[] = [
  "SD NEGERI 1 CARANGREJO",
  "SD NEGERI 1 GELANGKULON",
  "SD NEGERI 1 JENANGAN",
  "SD NEGERI 1 KARANGWALUH",
  "SD NEGERI 1 KUNTI",
  "SD NEGERI 1 NGLURUP",
  "SD NEGERI 1 PAGERUKIR",
  "SD NEGERI 1 POHIJO",
  "SD NEGERI 1 SAMPUNG",
  "SD NEGERI 1 TULUNG",
  "SD NEGERI 2 CARANGREJO",
  "SD NEGERI 2 GELANGKULON",
  "SD NEGERI 2 GLINGGANG",
  "SD NEGERI 2 JENANGAN",
  "SD NEGERI 2 KARANGWALUH",
  "SD NEGERI 2 KUNTI",
  "SD NEGERI 2 NGLURUP",
  "SD NEGERI 2 PAGERUKIR",
  "SD NEGERI 2 SAMPUNG",
  "SD NEGERI 2 TULUNG",
  "SD NEGERI 3 CARANGREJO",
  "SD NEGERI 3 KUNTI",
  "SD NEGERI 3 PAGERUKIR",
  "SD NEGERI 3 SAMPUNG",
  "SD NEGERI 3 TULUNG",
  "SD NEGERI 4 CARANGREJO",
  "SD NEGERI 4 GELANGKULON",
  "SD NEGERI 4 POHIJO",
  "SD NEGERI 5 CARANGREJO",
  "SD NEGERI 5 POHIJO",
  "SD NEGERI 4 SAMPUNG"
];

export const KKG_GROUPS: KKGGroupType[] = [
  'Kelas 1',
  'Kelas 2',
  'Kelas 3',
  'Kelas 4',
  'Kelas 5',
  'Kelas 6',
  'PAI',
  'PJOK'
];

export const KKG_SCHEDULES: KKGSchedule[] = [
  {
    date: '2026-07-29',
    displayDate: '29 Juli 2026',
    groups: ['Kelas 1', 'Kelas 2', 'Kelas 3'],
    location: 'SD Negeri 1 Gelangkulon',
    description: 'Pelaksanaan KKG Kelas 1, Kelas 2, dan Kelas 3'
  },
  {
    date: '2026-07-30',
    displayDate: '30 Juli 2026',
    groups: ['Kelas 4', 'Kelas 5', 'Kelas 6'],
    location: 'SD Negeri 3 Carangrejo',
    description: 'Pelaksanaan KKG Kelas 4, Kelas 5, dan Kelas 6'
  },
  {
    date: '2026-07-31',
    displayDate: '31 Juli 2026',
    groups: ['PAI', 'PJOK'],
    location: 'SD Negeri 1 Sampung',
    description: 'Pelaksanaan KKG Agama Islam (PAI) dan PJOK'
  }
];

export const LOGO_URL = 'https://iili.io/CPfSLuf.th.jpg';

export function getScheduleForKKG(group?: string, role?: string): { displayDate: string; location: string } {
  if (role === 'Panitia' && !group) {
    return {
      displayDate: '29 - 31 Juli 2026',
      location: 'Kecamatan Sampung'
    };
  }

  const schedule = KKG_SCHEDULES.find(s => group && s.groups.includes(group));
  if (schedule) {
    return {
      displayDate: schedule.displayDate,
      location: schedule.location
    };
  }

  return {
    displayDate: '29 - 31 Juli 2026',
    location: 'Kecamatan Sampung'
  };
}
