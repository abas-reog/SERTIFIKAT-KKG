import { TeacherRegistration } from '../types';
import { getScheduleForKKG } from '../data/schools';

export function exportToCSV(data: TeacherRegistration[], filename = 'Data_Peserta_KKG_Sampung_2026.csv'): void {
  const headers = [
    'No. Pendaftaran',
    'Nama Lengkap',
    'NIP',
    'Instansi / Sekolah',
    'Peran dalam Kegiatan',
    'KKG',
    'Jadwal KKG',
    'Tempat Pelaksanaan',
    'Tanggal Pendaftaran'
  ];

  const rows = data.map(item => {
    const schedule = getScheduleForKKG(item.kkgGroup, item.role);
    const dateFormatted = new Date(item.createdAt).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });

    return [
      `"${item.registrationNumber}"`,
      `"${item.fullName.replace(/"/g, '""')}"`,
      `"${item.nip}"`,
      `"${item.schoolName.replace(/"/g, '""')}"`,
      `"${item.role}"`,
      `"${item.role === 'Panitia' ? 'Panitia' : (item.kkgGroup || '-')}"`,
      `"${schedule.displayDate}"`,
      `"${schedule.location}"`,
      `"${dateFormatted}"`
    ].join(',');
  });

  const csvContent = '\uFEFF' + [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function exportToExcelHTML(data: TeacherRegistration[], filename = 'Data_Peserta_KKG_Sampung_2026.xls'): void {
  const dateStr = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  let tableRows = '';
  data.forEach((item, index) => {
    const schedule = getScheduleForKKG(item.kkgGroup, item.role);
    tableRows += `
      <tr>
        <td style="text-align: center;">${index + 1}</td>
        <td>${item.registrationNumber}</td>
        <td><b>${item.fullName}</b></td>
        <td>'${item.nip}</td>
        <td>${item.schoolName}</td>
        <td style="text-align: center;">${item.role}</td>
        <td style="text-align: center;">${item.role === 'Panitia' ? 'Panitia' : (item.kkgGroup || '-')}</td>
        <td>${schedule.displayDate}</td>
        <td>${schedule.location}</td>
      </tr>
    `;
  });

  const excelTemplate = `
    <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns="http://www.w3.org/TR/REC-html40">
    <head>
      <meta http-equiv="Content-Type" content="text/html; charset=utf-8">
      <!--[if gte mso 9]>
      <xml>
        <x:ExcelWorkbook>
          <x:ExcelWorksheets>
            <x:ExcelWorksheet>
              <x:Name>Data Peserta KKG</x:Name>
              <x:WorksheetOptions>
                <x:DisplayGridlines/>
              </x:WorksheetOptions>
            </x:ExcelWorksheet>
          </x:ExcelWorksheets>
        </x:ExcelWorkbook>
      </xml>
      <![endif]-->
      <style>
        body { font-family: Arial, sans-serif; }
        h2 { color: #1e3a8a; }
        table { border-collapse: collapse; width: 100%; }
        th { background-color: #1e3a8a; color: white; border: 1px solid #000; padding: 8px; text-align: center; }
        td { border: 1px solid #ccc; padding: 6px; font-size: 13px; }
      </style>
    </head>
    <body>
      <h2>REKAPITULASI PENDAFTARAN KKG KECAMATAN SAMPUNG 2026</h2>
      <p><b>Judul:</b> SERTIFIKAT KKG KELAS 1 s/d 6, PAI & PJOK</p>
      <p><b>Tanggal Tanggal Ekspor:</b> ${dateStr}</p>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>No. Pendaftaran</th>
            <th>Nama Lengkap</th>
            <th>NIP</th>
            <th>Instansi / Sekolah</th>
            <th>Peran</th>
            <th>KKG</th>
            <th>Jadwal Pelaksanaan</th>
            <th>Tempat Pelaksanaan</th>
          </tr>
        </thead>
        <tbody>
          ${tableRows}
        </tbody>
      </table>
    </body>
    </html>
  `;

  const blob = new Blob([excelTemplate], { type: 'application/vnd.ms-excel;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
