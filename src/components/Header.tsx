import React from 'react';
import { LOGO_URL } from '../data/schools';
import { UserCheck, Shield, FileText, Table, LogOut } from 'lucide-react';

interface HeaderProps {
  activeTab: 'form' | 'rekap' | 'admin';
  setActiveTab: (tab: 'form' | 'rekap' | 'admin') => void;
  isAdmin: boolean;
  setIsAdminModalOpen: (open: boolean) => void;
  onAdminLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  isAdmin,
  setIsAdminModalOpen,
  onAdminLogout,
}) => {
  return (
    <header className="bg-slate-900 text-white shadow-xl border-b border-amber-500/30 sticky top-0 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Logo & Branding */}
          <div className="flex items-center gap-3 text-center md:text-left">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-blue-500 rounded-full blur opacity-30 group-hover:opacity-75 transition duration-300"></div>
              <img
                src={LOGO_URL}
                alt="Logo Tut Wuri Handayani / KKG"
                className="relative w-12 h-12 md:w-14 md:h-14 object-contain rounded-lg bg-white p-1 border border-amber-400 shadow-md"
                onError={(e) => {
                  // Fallback logo placeholder if image fails to load
                  (e.target as HTMLImageElement).src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Tutwuri-handayani.png/240px-Tutwuri-handayani.png';
                }}
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-500/30 mb-1">
                KECAMATAN SAMPUNG • KABUPATEN PONOROGO
              </div>
              <h1 className="text-lg md:text-xl font-extrabold tracking-tight text-white leading-tight font-serif">
                SERTIFIKAT KKG KELAS 1 s/d 6, PAI &amp; PJOK
              </h1>
              <p className="text-xs text-slate-300">
                Sistem Pendaftaran Mandiri &amp; Cetak Sertifikat Digital
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <button
              id="btn-nav-form"
              onClick={() => setActiveTab('form')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 ${
                activeTab === 'form'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              <FileText className="w-4 h-4" />
              <span>Halaman 1: Form Pendaftaran</span>
            </button>

            <button
              id="btn-nav-rekap"
              onClick={() => setActiveTab('rekap')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 ${
                activeTab === 'rekap'
                  ? 'bg-amber-500 text-slate-950 font-bold shadow-md shadow-amber-500/20'
                  : 'bg-slate-800 text-slate-200 hover:bg-slate-700 hover:text-white border border-slate-700'
              }`}
            >
              <Table className="w-4 h-4" />
              <span>Halaman 2: Rekap Data</span>
            </button>

            {/* Admin Button */}
            {isAdmin ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-700">
                <button
                  id="btn-nav-admin"
                  onClick={() => setActiveTab('admin')}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium transition-all duration-200 ${
                    activeTab === 'admin'
                      ? 'bg-emerald-500 text-slate-950 font-bold shadow-md shadow-emerald-500/20'
                      : 'bg-emerald-950 text-emerald-300 hover:bg-emerald-900 border border-emerald-700'
                  }`}
                >
                  <Shield className="w-4 h-4 text-emerald-400" />
                  <span>Panel Admin</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                </button>

                <button
                  id="btn-logout"
                  onClick={onAdminLogout}
                  title="Logout Admin"
                  className="p-2 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-300 border border-red-800/80 transition"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                id="btn-open-admin-login"
                onClick={() => setIsAdminModalOpen(true)}
                className="flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs md:text-sm font-medium bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/40 transition-all ml-1"
              >
                <UserCheck className="w-4 h-4 text-amber-400" />
                <span>Admin</span>
              </button>
            )}

          </div>

        </div>
      </div>
    </header>
  );
};
