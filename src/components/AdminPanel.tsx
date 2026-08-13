import React, { useState, useMemo } from 'react';
import { TeacherRegistration } from '../types';
import { getScheduleForKKG, SAMPUNG_SCHOOLS } from '../data/schools';
import { exportToCSV, exportToExcelHTML } from '../utils/export';
import {
  Search,
  Download,
  Database,
  Printer,
  Edit3,
  Trash2,
  Plus,
  RefreshCw,
  UserPlus,
  ShieldAlert,
  Building2,
  Users,
  CheckSquare,
  Square,
  FileSpreadsheet,
  FileText
} from 'lucide-react';

interface AdminPanelProps {
  registrations: TeacherRegistration[];
  onUpdateTeacher: (teacher: TeacherRegistration) => void;
  onDeleteTeacher: (id: string) => void;
  onAddNewTeacher: () => void;
  onOpenSpreadsheetModal: () => void;
  onPrintCertificate: (teacher: TeacherRegistration) => void;
  onOpenEditModal: (teacher: TeacherRegistration) => void;
  onPrintBatchCertificates: (teachers: TeacherRegistration[]) => void;
  onRefreshData: () => void;
}

export const AdminPanel: React.FC<AdminPanelProps> = ({
  registrations,
  onUpdateTeacher,
  onDeleteTeacher,
  onAddNewTeacher,
  onOpenSpreadsheetModal,
  onPrintCertificate,
  onOpenEditModal,
  onPrintBatchCertificates,
  onRefreshData,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('ALL');
  const [selectedKKG, setSelectedKKG] = useState<string>('ALL');
  const [selectedSchool, setSelectedSchool] = useState<string>('ALL');

  // Selected checkboxes for batch operations
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Delete confirmation state
  const [deleteId, setDeleteId] = useState<string | null>(null);

  // Filtered dataset
  const filteredData = useMemo(() => {
    return registrations.filter((item) => {
      const matchSearch =
        item.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.nip.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.schoolName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.registrationNumber.toLowerCase().includes(searchQuery.toLowerCase());

      const matchRole = selectedRole === 'ALL' || item.role === selectedRole;
      const matchKKG =
        selectedKKG === 'ALL' ||
        (selectedKKG === 'Panitia' && item.role === 'Panitia') ||
        item.kkgGroup === selectedKKG;
      const matchSchool =
        selectedSchool === 'ALL' || item.schoolName === selectedSchool;

      return matchSearch && matchRole && matchKKG && matchSchool;
    });
  }, [registrations, searchQuery, selectedRole, selectedKKG, selectedSchool]);

  // Checkbox handlers
  const toggleSelectAll = () => {
    if (selectedIds.length === filteredData.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredData.map((d) => d.id));
    }
  };

  const toggleSelectRow = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter((item) => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const handlePrintSelected = () => {
    const selectedTeachers = registrations.filter((r) => selectedIds.includes(r.id));
    if (selectedTeachers.length > 0) {
      onPrintBatchCertificates(selectedTeachers);
    }
  };

  const confirmDelete = () => {
    if (deleteId) {
      onDeleteTeacher(deleteId);
      setDeleteId(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto my-6 px-4 space-y-6">
      
      {/* Admin Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white rounded-2xl p-6 shadow-xl border border-emerald-800/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500 text-slate-950 mb-2">
            PANEL KELOLA ADMIN
          </div>
          <h2 className="text-2xl font-extrabold font-serif tracking-tight text-white">
            Kelola Data &amp; Aksi Sertifikat KKG
          </h2>
          <p className="text-xs text-emerald-200 mt-1">
            Fitur lengkap admin: Edit Data Guru, Hapus, Cetak Sertifikat Digital, Ekspor CSV/Excel &amp; Koneksi Spreadsheet.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Koneksi ke Spreadsheet Button */}
          <button
            id="btn-admin-spreadsheet"
            onClick={onOpenSpreadsheetModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition"
          >
            <Database className="w-4 h-4" />
            <span>Koneksi Spreadsheet</span>
          </button>

          {/* Export CSV Button */}
          <button
            id="btn-admin-export-csv"
            onClick={() => exportToCSV(filteredData)}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 font-bold text-xs transition"
            title="Unduh Data CSV"
          >
            <FileText className="w-4 h-4 text-amber-400" />
            <span>Unduh CSV</span>
          </button>

          {/* Export Excel Button */}
          <button
            id="btn-admin-export-excel"
            onClick={() => exportToExcelHTML(filteredData)}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/30 font-bold text-xs transition"
            title="Unduh Data Excel"
          >
            <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
            <span>Ekspor Excel</span>
          </button>

          {/* Add Manual Teacher Button */}
          <button
            id="btn-admin-add-manual"
            onClick={onAddNewTeacher}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow-md transition"
          >
            <Plus className="w-4 h-4" />
            <span>+ Tambah Guru</span>
          </button>
        </div>
      </div>

      {/* Batch Operations Bar */}
      {selectedIds.length > 0 && (
        <div className="bg-amber-500 text-slate-950 p-4 rounded-2xl shadow-lg flex items-center justify-between gap-4 font-bold text-xs sm:text-sm animate-fadeIn">
          <div className="flex items-center gap-2">
            <CheckSquare className="w-5 h-5 text-slate-950" />
            <span>{selectedIds.length} Data Guru Dipilih</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintSelected}
              className="px-4 py-2 rounded-xl bg-slate-900 text-amber-400 font-extrabold hover:bg-slate-800 transition flex items-center gap-2 shadow"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak {selectedIds.length} Sertifikat Sekaligus</span>
            </button>

            <button
              onClick={() => setSelectedIds([])}
              className="px-3 py-2 rounded-xl bg-amber-600/30 text-slate-950 hover:bg-amber-600/50 transition"
            >
              Batal Pilih
            </button>
          </div>
        </div>
      )}

      {/* Search & Filter Controls */}
      <div className="bg-white p-5 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          <div className="relative md:col-span-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari Nama, NIP, atau No. Reg..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 focus:border-emerald-600 outline-none"
            />
          </div>

          <div>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 bg-white"
            >
              <option value="ALL">Semua Peran (Peserta &amp; Panitia)</option>
              <option value="Peserta">Hanya Peserta</option>
              <option value="Panitia">Hanya Panitia</option>
            </select>
          </div>

          <div>
            <select
              value={selectedKKG}
              onChange={(e) => setSelectedKKG(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 bg-white"
            >
              <option value="ALL">Semua Kelompok KKG</option>
              <option value="Kelas 1">KKG Kelas 1</option>
              <option value="Kelas 2">KKG Kelas 2</option>
              <option value="Kelas 3">KKG Kelas 3</option>
              <option value="Kelas 4">KKG Kelas 4</option>
              <option value="Kelas 5">KKG Kelas 5</option>
              <option value="Kelas 6">KKG Kelas 6</option>
              <option value="PAI">KKG PAI</option>
              <option value="PJOK">KKG PJOK</option>
            </select>
          </div>

          <div>
            <select
              value={selectedSchool}
              onChange={(e) => setSelectedSchool(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 bg-white truncate"
            >
              <option value="ALL">Semua Sekolah (31 SD)</option>
              {SAMPUNG_SCHOOLS.map((sc, i) => (
                <option key={i} value={sc}>
                  {sc}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Admin Interactive Table */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white text-xs uppercase font-bold tracking-wider">
                <th className="py-3.5 px-3 text-center w-10">
                  <button
                    onClick={toggleSelectAll}
                    title="Pilih Semua Data"
                    className="p-1 hover:text-amber-400 transition"
                  >
                    {selectedIds.length > 0 && selectedIds.length === filteredData.length ? (
                      <CheckSquare className="w-4 h-4 text-amber-400" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </th>
                <th className="py-3.5 px-3 text-center w-10">No</th>
                <th className="py-3.5 px-4">No. Pendaftaran</th>
                <th className="py-3.5 px-4">Nama Guru &amp; NIP</th>
                <th className="py-3.5 px-4">Instansi / Sekolah</th>
                <th className="py-3.5 px-4 text-center">Peran</th>
                <th className="py-3.5 px-4 text-center">KKG</th>
                <th className="py-3.5 px-4 text-center min-w-[200px]">Aksi / Cetak Sertifikat</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-slate-500">
                    <p className="font-semibold">Tidak ada data ditemukan.</p>
                  </td>
                </tr>
              ) : (
                filteredData.map((item, index) => {
                  const isChecked = selectedIds.includes(item.id);

                  return (
                    <tr
                      key={item.id}
                      className={`hover:bg-slate-50 transition ${isChecked ? 'bg-amber-50/60' : ''}`}
                    >
                      <td className="py-3 px-3 text-center">
                        <button
                          onClick={() => toggleSelectRow(item.id)}
                          className="p-1 text-slate-400 hover:text-amber-600"
                        >
                          {isChecked ? (
                            <CheckSquare className="w-4 h-4 text-amber-600" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-300" />
                          )}
                        </button>
                      </td>
                      <td className="py-3 px-3 text-center font-bold text-slate-400">
                        {index + 1}
                      </td>
                      <td className="py-3 px-4 font-mono font-semibold text-slate-700 whitespace-nowrap">
                        {item.registrationNumber}
                      </td>
                      <td className="py-3 px-4">
                        <div className="font-extrabold text-slate-900">{item.fullName}</div>
                        <div className="text-xs text-slate-500 font-mono">NIP: {item.nip}</div>
                      </td>
                      <td className="py-3 px-4 font-semibold text-slate-800">
                        {item.schoolName}
                      </td>
                      <td className="py-3 px-4 text-center">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-bold ${
                            item.role === 'Panitia'
                              ? 'bg-purple-100 text-purple-800 border border-purple-300'
                              : 'bg-blue-100 text-blue-800 border border-blue-300'
                          }`}
                        >
                          {item.role}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-center font-bold">
                        {item.role === 'Panitia' ? (
                          <span className="text-slate-400 italic font-normal">Panitia</span>
                        ) : (
                          <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded border border-amber-300">
                            {item.kkgGroup}
                          </span>
                        )}
                      </td>

                      {/* Action Column */}
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          
                          {/* Cetak Sertifikat Digital Button */}
                          <button
                            onClick={() => onPrintCertificate(item)}
                            id={`btn-print-cert-${item.id}`}
                            className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs shadow transition"
                            title="Cetak Sertifikat KKG Digital"
                          >
                            <Printer className="w-3.5 h-3.5" />
                            <span>Cetak</span>
                          </button>

                          {/* Edit Button */}
                          <button
                            onClick={() => onOpenEditModal(item)}
                            id={`btn-edit-${item.id}`}
                            className="p-1.5 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 transition"
                            title="Edit Data Guru"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>

                          {/* Hapus Button */}
                          <button
                            onClick={() => setDeleteId(item.id)}
                            id={`btn-delete-${item.id}`}
                            className="p-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 border border-red-200 transition"
                            title="Hapus Data Guru"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>

                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center gap-3 text-red-600">
              <ShieldAlert className="w-8 h-8 shrink-0" />
              <h3 className="text-lg font-bold">Konfirmasi Hapus Data</h3>
            </div>
            <p className="text-xs text-slate-600">
              Apakah Anda yakin ingin menghapus data guru ini dari sistem pendaftaran KKG Sampung?
            </p>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setDeleteId(null)}
                className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
              >
                Batal
              </button>
              <button
                onClick={confirmDelete}
                className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold shadow"
              >
                Ya, Hapus
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
