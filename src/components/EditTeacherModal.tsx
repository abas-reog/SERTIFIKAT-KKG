import React, { useState, useEffect } from 'react';
import { TeacherRegistration, RoleType, KKGGroupType } from '../types';
import { SAMPUNG_SCHOOLS, KKG_GROUPS } from '../data/schools';
import { X, Save, Edit, Building2, User, CreditCard, UserCheck, BookOpen } from 'lucide-react';

interface EditTeacherModalProps {
  teacher: TeacherRegistration | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updated: TeacherRegistration) => void;
}

export const EditTeacherModal: React.FC<EditTeacherModalProps> = ({
  teacher,
  isOpen,
  onClose,
  onSave,
}) => {
  const [fullName, setFullName] = useState('');
  const [nip, setNip] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [role, setRole] = useState<RoleType>('Peserta');
  const [kkgGroup, setKkgGroup] = useState<KKGGroupType>('Kelas 1');

  useEffect(() => {
    if (teacher) {
      setFullName(teacher.fullName);
      setNip(teacher.nip);
      setSchoolName(teacher.schoolName);
      setRole(teacher.role);
      setKkgGroup((teacher.kkgGroup as KKGGroupType) || 'Kelas 1');
    }
  }, [teacher]);

  if (!isOpen || !teacher) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;

    onSave({
      ...teacher,
      fullName: fullName.trim(),
      nip: nip.trim() || '-',
      schoolName: schoolName.toUpperCase(),
      role: role,
      kkgGroup: role === 'Panitia' ? '' : kkgGroup
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-lg w-full overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-900 to-indigo-950 text-white p-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center">
              <Edit className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-serif">Edit Data Guru</h3>
              <p className="text-xs text-slate-300">No. Reg: {teacher.registrationNumber}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          
          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-blue-600" />
              <span>Nama Lengkap &amp; Gelar</span>
            </label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:border-blue-600 outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <CreditCard className="w-3.5 h-3.5 text-blue-600" />
              <span>NIP</span>
            </label>
            <input
              type="text"
              value={nip}
              onChange={(e) => setNip(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-mono focus:border-blue-600 outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
              <Building2 className="w-3.5 h-3.5 text-blue-600" />
              <span>Instansi / Sekolah</span>
            </label>
            <input
              type="text"
              required
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium focus:border-blue-600 outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <label className="text-xs font-bold text-slate-700 flex items-center gap-1.5">
                <UserCheck className="w-3.5 h-3.5 text-blue-600" />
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
                  <BookOpen className="w-3.5 h-3.5 text-blue-600" />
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
              className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white text-xs font-bold shadow transition flex items-center gap-1.5"
            >
              <Save className="w-4 h-4" />
              <span>Simpan Perubahan</span>
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
