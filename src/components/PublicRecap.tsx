import React, { useState, useMemo } from 'react';
import { TeacherRegistration } from '../types';
import { getScheduleForKKG, SAMPUNG_SCHOOLS } from '../data/schools';
import { Search, Filter, RefreshCw, Users, Building2, UserCheck, BookOpen } from 'lucide-react';

interface PublicRecapProps {
  registrations: TeacherRegistration[];
  onRefreshData: () => void;
}

export const PublicRecap: React.FC<PublicRecapProps> = ({
  registrations,
  onRefreshData,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRole, setSelectedRole] = useState<string>('ALL');
  const [selectedKKG, setSelectedKKG] = useState<string>('ALL');
  const [selectedSchool, setSelectedSchool] = useState<string>('ALL');

  // Filtered dataset
  const filteredData = useMemo(() => {
    return registrations.filter((item) => {
      // Search
      const matchSearch =
        item.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.nip.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.schoolName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.registrationNumber.toLowerCase().includes(searchQuery.toLowerCase());

      // Role
      const matchRole = selectedRole === 'ALL' || item.role === selectedRole;

      // KKG
      const matchKKG =
        selectedKKG === 'ALL' ||
        (selectedKKG === 'Panitia' && item.role === 'Panitia') ||
        item.kkgGroup === selectedKKG;

      // School
      const matchSchool =
        selectedSchool === 'ALL' || item.schoolName === selectedSchool;

      return matchSearch && matchRole && matchKKG && matchSchool;
    });
  }, [registrations, searchQuery, selectedRole, selectedKKG, selectedSchool]);

  // Summary statistics
  const totalPeserta = registrations.filter((r) => r.role === 'Peserta').length;
  const totalPanitia = registrations.filter((r) => r.role === 'Panitia').length;
  const uniqueSchools = new Set(registrations.map((r) => r.schoolName)).size;

  return (
    <div className="max-w-7xl mx-auto my-6 px-4 space-y-6">
      
      {/* Page Title Header */}
      <div className="bg-white rounded-2xl p-6 shadow-md border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-900 mb-2">
            HALAMAN 2 • PUBLIK
          </div>
          <h2 className="text-2xl font-extrabold text-slate-900 font-serif">
            Rekapitasi Pendaftaran Peserta &amp; Panitia
          </h2>
          <p className="text-sm text-slate-600 mt-0.5">
            Daftar rekapitulasi data guru yang telah mendaftar KKG Kelas 1 s/d 6, PAI &amp; PJOK Kecamatan Sampung.
          </p>
        </div>

        <button
          id="btn-refresh-rekap-data"
          onClick={onRefreshData}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold border border-slate-300 transition"
        >
          <RefreshCw className="w-4 h-4 text-slate-600" />
          <span>Perbarui Data</span>
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-blue-900 to-indigo-900 text-white rounded-2xl p-5 shadow-md flex items-center justify-between border border-blue-800">
          <div>
            <span className="text-xs uppercase font-bold text-blue-200 tracking-wider">Total Pendaftar</span>
            <div className="text-3xl font-extrabold mt-1 font-serif">{registrations.length} <span className="text-sm font-normal text-blue-200">Guru</span></div>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-amber-400 backdrop-blur">
            <Users className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-900 to-teal-900 text-white rounded-2xl p-5 shadow-md flex items-center justify-between border border-emerald-800">
          <div>
            <span className="text-xs uppercase font-bold text-emerald-200 tracking-wider">Peserta / Panitia</span>
            <div className="text-2xl font-extrabold mt-1 font-serif">
              {totalPeserta} <span className="text-xs font-normal text-emerald-200">Peserta</span> / {totalPanitia} <span className="text-xs font-normal text-emerald-200">Panitia</span>
            </div>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-emerald-300 backdrop-blur">
            <UserCheck className="w-6 h-6" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-900 to-slate-900 text-white rounded-2xl p-5 shadow-md flex items-center justify-between border border-purple-800">
          <div>
            <span className="text-xs uppercase font-bold text-purple-200 tracking-wider">Sekolah Terwakili</span>
            <div className="text-3xl font-extrabold mt-1 font-serif">{uniqueSchools} <span className="text-sm font-normal text-purple-200">dari 31 SD</span></div>
          </div>
          <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-purple-300 backdrop-blur">
            <Building2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white p-5 rounded-2xl shadow-md border border-slate-200 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          
          {/* Search text */}
          <div className="relative md:col-span-1">
            <Search className="w-4 h-4 absolute left-3.5 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder="Cari Nama, NIP, atau No. Reg..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-xs font-medium text-slate-800 focus:border-blue-600 focus:ring-1 focus:ring-blue-100 outline-none"
            />
          </div>

          {/* Filter Peran */}
          <div>
            <select
              value={selectedRole}
              onChange={(e) => setSelectedRole(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 bg-white focus:border-blue-600 outline-none"
            >
              <option value="ALL">Semua Peran (Peserta &amp; Panitia)</option>
              <option value="Peserta">Hanya Peserta</option>
              <option value="Panitia">Hanya Panitia</option>
            </select>
          </div>

          {/* Filter KKG */}
          <div>
            <select
              value={selectedKKG}
              onChange={(e) => setSelectedKKG(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 bg-white focus:border-blue-600 outline-none"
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

          {/* Filter Sekolah */}
          <div>
            <select
              value={selectedSchool}
              onChange={(e) => setSelectedSchool(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 bg-white focus:border-blue-600 outline-none truncate"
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

        <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
          <span>Menampilkan <b>{filteredData.length}</b> dari <b>{registrations.length}</b> data pendaftar</span>
          {(searchQuery || selectedRole !== 'ALL' || selectedKKG !== 'ALL' || selectedSchool !== 'ALL') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedRole('ALL');
                setSelectedKKG('ALL');
                setSelectedSchool('ALL');
              }}
              className="text-blue-600 hover:underline font-semibold"
            >
              Reset Filter
            </button>
          )}
        </div>
      </div>

      {/* Public Data Table (WITHOUT ACTIONS & WITHOUT CETAK SERTIFIKAT as requested) */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white text-xs uppercase font-bold tracking-wider">
                <th className="py-3.5 px-4 text-center w-12">No</th>
                <th className="py-3.5 px-4">No. Pendaftaran</th>
                <th className="py-3.5 px-4">Nama Guru &amp; NIP</th>
                <th className="py-3.5 px-4">Instansi / Sekolah</th>
                <th className="py-3.5 px-4 text-center">Peran</th>
                <th className="py-3.5 px-4 text-center">KKG</th>
                <th className="py-3.5 px-4">Jadwal &amp; Tempat KKG</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
              {filteredData.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-slate-500">
                    <BookOpen className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                    <p className="font-semibold text-slate-700">Tidak ada data pendaftar ditemukan.</p>
                    <p className="text-xs text-slate-400 mt-1">Coba ubah kata kunci pencarian atau reset filter.</p>
                  </td>
                </tr>
              ) : (
                filteredData.map((item, index) => {
                  const schedule = getScheduleForKKG(item.kkgGroup, item.role);

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-slate-50/80 transition-colors duration-150"
                    >
                      <td className="py-3 px-4 text-center font-bold text-slate-400">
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
                          className={`inline-block px-2.5 py-1 rounded-full text-xs font-extrabold ${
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
                          <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded border border-amber-300 font-extrabold">
                            {item.kkgGroup}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-xs">
                        <div className="font-bold text-emerald-800">{schedule.displayDate}</div>
                        <div className="text-slate-500">{schedule.location}</div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
