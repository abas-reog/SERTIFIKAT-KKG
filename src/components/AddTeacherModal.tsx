import React, { useState } from 'react';
import { RoleType, KKGGroupType, TeacherRegistration } from '../types';
import { SAMPUNG_SCHOOLS, KKG_GROUPS } from '../data/schools';
import { saveRegistration } from '../utils/storage';
import { X, UserPlus, User, CreditCard, Building2, UserCheck, BookOpen } from 'lucide-react';

interface AddTeacherModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdded: (created: TeacherRegistration) => void;
}

export const AddTeacherModal: React.FC<AddTeacherModalProps> = ({
  isOpen,
  onClose,
  onAdded,
}) => {
  const [fullName, setFullName] = useState('');
  const [nip, setNip] = useState('');
  const [schoolName, setSchoolName] = useState(SAMPUNG_SCHOOLS[0]);
  const [role, setRole] = useState<RoleType>('Peserta');
  const [kkgGroup, setKkgGroup] = useState<KKGGroupType>('Kelas 1');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    const created = saveRegistration({
      fullName: fullName.trim(),
      nip: nip.trim() || '-',
      schoolName: schoolName.toUpperCase(),
      role: role,
      kkgGroup: role === 'Panitia' ? '' : kkgGroup
    });

    onAdded(created);
    setFullName('');
    setNip('');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 to-teal-950 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-serif">Tambah Data Guru Baru</h3>
              <p className="text-xs text-emerald-200">Input Manual oleh Admin</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-emerald-200 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-emerald-700" />
              <span>Nama Lengkap &amp; Gelar</span>
            </label>
            <input
              type="text"
              required
              placeholder="Contoh: Budi Santoso, S.Pd."
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:border-emerald-600 outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-emerald-700" />
              <span>NIP</span>
            </label>
            <input
              type="text"
              placeholder="198501152010011005 atau -"
              value={nip}
              onChange={(e) => setNip(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:border-emerald-600 outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-emerald-700" />
              <span>Instansi / Sekolah</span>
            </label>
            <select
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:border-emerald-600 outline-none bg-white"
            >
              {SAMPUNG_SCHOOLS.map((sc, i) => (
                <option key={i} value={sc}>
                  {sc}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-emerald-700" />
                <span>Peran</span>
              </label>
              <select
                value={role}
                onChange={(e) => setRole(e.target.value as RoleType)}
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 bg-white"
              >
                <option value="Peserta">Peserta</option>
                <option value="Panitia">Panitia</option>
              </select>
            </div>

            {role === 'Peserta' && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-emerald-700" />
                  <span>KKG</span>
                </label>
                <select
                  value={kkgGroup}
                  onChange={(e) => setKkgGroup(e.target.value as KKGGroupType)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-800 bg-white"
                >
                  {KKG_GROUPS.map((g) => (
                    <option key={g} value={g}>
                      KKG {g}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>

          <div className="pt-4 flex items-center justify-end gap-2 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white text-xs font-bold shadow flex items-center gap-1.5"
            >
              <UserPlus className="w-4 h-4" />
              <span>Simpan Data Guru</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
