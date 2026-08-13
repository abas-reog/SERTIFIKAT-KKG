import React, { useState } from 'react';
import { SAMPUNG_SCHOOLS, KKG_GROUPS, getScheduleForKKG } from '../data/schools';
import { RoleType, KKGGroupType, TeacherRegistration } from '../types';
import { saveRegistration } from '../utils/storage';
import { User, CreditCard, Building2, UserCheck, BookOpen, CheckCircle, ArrowRight, RefreshCw, AlertCircle } from 'lucide-react';

interface RegistrationFormProps {
  onSuccessSubmitted: (registration: TeacherRegistration) => void;
  onGoToRekap: () => void;
}

export const RegistrationForm: React.FC<RegistrationFormProps> = ({
  onSuccessSubmitted,
  onGoToRekap,
}) => {
  const [fullName, setFullName] = useState('');
  const [nip, setNip] = useState('');
  const [schoolName, setSchoolName] = useState(SAMPUNG_SCHOOLS[0]);
  const [customSchool, setCustomSchool] = useState('');
  const [isCustomSchool, setIsCustomSchool] = useState(false);
  const [role, setRole] = useState<RoleType>('Peserta');
  const [kkgGroup, setKkgGroup] = useState<KKGGroupType>('Kelas 1');

  const [errorMsg, setErrorMsg] = useState('');
  const [submittedData, setSubmittedData] = useState<TeacherRegistration | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!fullName.trim()) {
      setErrorMsg('Nama lengkap wajib diisi!');
      return;
    }

    const finalSchool = isCustomSchool ? customSchool.trim() : schoolName;
    if (!finalSchool) {
      setErrorMsg('Nama instansi / sekolah wajib dipilih atau diisi!');
      return;
    }

    if (role === 'Peserta' && !kkgGroup) {
      setErrorMsg('Silakan pilih Kelompok Kerja Guru (KKG) yang diikuti!');
      return;
    }

    setIsSubmitting(true);

    setTimeout(() => {
      const created = saveRegistration({
        fullName: fullName.trim(),
        nip: nip.trim() || '-',
        schoolName: finalSchool.toUpperCase(),
        role: role,
        kkgGroup: role === 'Panitia' ? '' : kkgGroup
      });

      setSubmittedData(created);
      setIsSubmitting(false);
      onSuccessSubmitted(created);
    }, 400);
  };

  const resetForm = () => {
    setFullName('');
    setNip('');
    setSchoolName(SAMPUNG_SCHOOLS[0]);
    setIsCustomSchool(false);
    setCustomSchool('');
    setRole('Peserta');
    setKkgGroup('Kelas 1');
    setSubmittedData(null);
    setErrorMsg('');
  };

  return (
    <div className="max-w-4xl mx-auto my-6 px-4">
      
      {/* Success Modal / Card */}
      {submittedData ? (
        <div className="bg-white rounded-2xl shadow-2xl border-2 border-emerald-500 overflow-hidden animate-fadeIn">
          <div className="bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-6 text-center">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-3 backdrop-blur border border-white/30">
              <CheckCircle className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold font-serif">Pendaftaran Berhasil!</h3>
            <p className="text-emerald-100 text-sm mt-1">
              Data pendaftaran Anda telah tercatat dengan baik di sistem.
            </p>
          </div>

          <div className="p-6 md:p-8 space-y-6">
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-200 text-center">
              <span className="text-xs uppercase font-bold tracking-wider text-amber-800">Nomor Registrasi Anda:</span>
              <div className="text-2xl md:text-3xl font-extrabold text-amber-900 font-mono mt-1">
                {submittedData.registrationNumber}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm bg-slate-50 p-5 rounded-xl border border-slate-200">
              <div>
                <span className="text-slate-500 text-xs block font-medium">Nama Lengkap</span>
                <span className="font-bold text-slate-800 text-base">{submittedData.fullName}</span>
              </div>
              <div>
                <span className="text-slate-500 text-xs block font-medium">NIP</span>
                <span className="font-semibold text-slate-800 font-mono">{submittedData.nip}</span>
              </div>
              <div>
                <span className="text-slate-500 text-xs block font-medium">Instansi / Sekolah</span>
                <span className="font-bold text-slate-800">{submittedData.schoolName}</span>
              </div>
              <div>
                <span className="text-slate-500 text-xs block font-medium">Peran &amp; KKG</span>
                <span className="font-bold text-indigo-700">
                  {submittedData.role} {submittedData.kkgGroup ? `• KKG ${submittedData.kkgGroup}` : ''}
                </span>
              </div>
              <div className="md:col-span-2 pt-2 border-t border-slate-200 flex items-center justify-between">
                <span className="text-slate-500 text-xs">Tanggal Pelaksanaan:</span>
                <span className="font-bold text-emerald-700">
                  {getScheduleForKKG(submittedData.kkgGroup, submittedData.role).displayDate} ({getScheduleForKKG(submittedData.kkgGroup, submittedData.role).location})
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
              <button
                id="btn-add-another"
                onClick={resetForm}
                className="w-full sm:w-1/2 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold border border-slate-300 transition"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Isi Form Baru Lagi</span>
              </button>

              <button
                id="btn-go-to-rekap"
                onClick={onGoToRekap}
                className="w-full sm:w-1/2 flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold shadow-lg shadow-blue-900/20 transition"
              >
                <span>Lihat Halaman Rekap Data</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Form Card */
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          
          {/* Header Card */}
          <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white p-6 md:p-8">
            <div className="flex items-center gap-3 mb-2">
              <span className="bg-amber-400 text-slate-950 text-xs font-extrabold px-3 py-1 rounded-full uppercase tracking-wider">
                Halaman 1
              </span>
              <span className="text-blue-200 text-xs font-semibold">
                Formulir Mandiri Peserta / Panitia
              </span>
            </div>
            <h2 className="text-2xl md:text-3xl font-extrabold font-serif tracking-tight text-white">
              Formulir Pendaftaran KKG
            </h2>
            <p className="text-slate-300 text-sm mt-1 max-w-2xl">
              Silakan isi data diri Anda secara cermat untuk pembuatan Sertifikat KKG Kelas 1 s/d 6, PAI &amp; PJOK Kecamatan Sampung.
            </p>
          </div>

          {/* Form Body */}
          <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
            
            {errorMsg && (
              <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-xl flex items-center gap-3 text-sm font-medium">
                <AlertCircle className="w-5 h-5 shrink-0 text-red-500" />
                <span>{errorMsg}</span>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* 1. Nama Lengkap */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <User className="w-4 h-4 text-blue-600" />
                  <span>Nama Lengkap (beserta Gelar)</span>
                  <span className="text-red-500">*</span>
                </label>
                <input
                  id="input-nama"
                  type="text"
                  required
                  placeholder="Contoh: Ahmad Supriadi, S.Pd."
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none font-medium text-slate-800 transition"
                />
                <p className="text-xs text-slate-500">
                  Pastikan ejaan nama dan gelar sudah benar untuk dicetak pada sertifikat.
                </p>
              </div>

              {/* 2. NIP */}
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <CreditCard className="w-4 h-4 text-blue-600" />
                  <span>NIP (Nomor Induk Pegawai)</span>
                  <span className="text-xs text-slate-400 font-normal">(Isi '-' bila Non-NIP / Honorer)</span>
                </label>
                <input
                  id="input-nip"
                  type="text"
                  placeholder="198501152010011005 atau -"
                  value={nip}
                  onChange={(e) => setNip(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none font-mono text-slate-800 transition"
                />
              </div>

              {/* 3. Peran Dalam Kegiatan */}
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-slate-800 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-blue-600" />
                  <span>Peran dalam Kegiatan</span>
                  <span className="text-red-500">*</span>
                </label>
                <div className="grid grid-cols-2 gap-3 pt-0.5">
                  <label
                    className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition font-bold text-sm ${
                      role === 'Peserta'
                        ? 'border-blue-600 bg-blue-50 text-blue-900'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                    }`}
                  >
                    <input
                      id="radio-peran-peserta"
                      type="radio"
                      name="role"
                      value="Peserta"
                      checked={role === 'Peserta'}
                      onChange={() => setRole('Peserta')}
                      className="sr-only"
                    />
                    <span>Peserta</span>
                  </label>

                  <label
                    className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 cursor-pointer transition font-bold text-sm ${
                      role === 'Panitia'
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-900'
                        : 'border-slate-200 hover:border-slate-300 bg-white text-slate-600'
                    }`}
                  >
                    <input
                      id="radio-peran-panitia"
                      type="radio"
                      name="role"
                      value="Panitia"
                      checked={role === 'Panitia'}
                      onChange={() => setRole('Panitia')}
                      className="sr-only"
                    />
                    <span>Panitia</span>
                  </label>
                </div>
              </div>

              {/* 4. Instansi / Sekolah */}
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-sm font-bold text-slate-800 flex items-center gap-2 justify-between">
                  <span className="flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-blue-600" />
                    <span>Instansi / Sekolah</span>
                    <span className="text-red-500">*</span>
                  </span>
                  <button
                    type="button"
                    onClick={() => setIsCustomSchool(!isCustomSchool)}
                    className="text-xs text-blue-600 hover:underline font-semibold"
                  >
                    {isCustomSchool ? "Pilih dari daftar sekolah" : "+ Input Sekolah Manual"}
                  </button>
                </label>

                {!isCustomSchool ? (
                  <select
                    id="select-instansi"
                    value={schoolName}
                    onChange={(e) => setSchoolName(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none font-medium text-slate-800 bg-white transition"
                  >
                    {SAMPUNG_SCHOOLS.map((school, i) => (
                      <option key={i} value={school}>
                        {school}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    id="input-instansi-manual"
                    type="text"
                    placeholder="Ketik Nama Sekolah / Instansi"
                    value={customSchool}
                    onChange={(e) => setCustomSchool(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none font-medium text-slate-800 transition"
                  />
                )}
                <p className="text-xs text-slate-500">
                  Daftar 31 SD Negeri se-Kecamatan Sampung.
                </p>
              </div>

              {/* 5. KKG Field (STRICT RULE: TERSEMBUNYI JIKA ROLE === 'Panitia') */}
              {role === 'Peserta' ? (
                <div className="space-y-2 md:col-span-2 bg-blue-50/70 p-5 rounded-xl border border-blue-200 transition-all">
                  <label className="text-sm font-bold text-blue-950 flex items-center gap-2">
                    <BookOpen className="w-4 h-4 text-blue-700" />
                    <span>Kelompok Kerja Guru (KKG)</span>
                    <span className="text-red-500">*</span>
                  </label>
                  
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-1">
                    {KKG_GROUPS.map((group) => {
                      const isSelected = kkgGroup === group;
                      return (
                        <button
                          type="button"
                          key={group}
                          id={`btn-kkg-${group.toLowerCase().replace(/\s+/g, '-')}`}
                          onClick={() => setKkgGroup(group)}
                          className={`p-3 rounded-xl border-2 text-center text-xs sm:text-sm font-extrabold transition-all ${
                            isSelected
                              ? 'bg-amber-400 border-amber-500 text-slate-950 shadow-md scale-[1.02]'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          KKG {group}
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-3 pt-2 text-xs text-blue-900 border-t border-blue-200/60 flex items-center justify-between">
                    <span>Jadwal Terkait:</span>
                    <span className="font-bold text-blue-950">
                      {getScheduleForKKG(kkgGroup, 'Peserta').displayDate} • {getScheduleForKKG(kkgGroup, 'Peserta').location}
                    </span>
                  </div>
                </div>
              ) : (
                /* Notice when Panitia is selected */
                <div className="md:col-span-2 bg-indigo-50/80 p-4 rounded-xl border border-indigo-200 text-indigo-900 text-xs flex items-center gap-3">
                  <UserCheck className="w-5 h-5 text-indigo-600 shrink-0" />
                  <div>
                    <span className="font-bold block text-sm">Formulir KKG Tersembunyi (Akses Panitia)</span>
                    Sebagai Panitia Kegiatan KKG Kecamatan Sampung, Anda terdaftar dalam kepanitiaan umum seluruh rangkaian acara tanggal 29-31 Juli 2026.
                  </div>
                </div>
              )}

            </div>

            {/* Submit Button */}
            <div className="pt-4 border-t border-slate-200">
              <button
                id="btn-submit-form"
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 px-6 bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-extrabold text-base rounded-xl shadow-lg shadow-amber-500/25 transition-all duration-200 flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    <span>Menyimpan Pendaftaran...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-5 h-5" />
                    <span>Kirim Data Pendaftaran</span>
                  </>
                )}
              </button>
            </div>

          </form>

        </div>
      )}

    </div>
  );
};
