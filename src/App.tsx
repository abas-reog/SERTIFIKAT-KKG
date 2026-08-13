import React, { useState, useEffect } from 'react';
import { TeacherRegistration } from './types';
import { getRegistrations, updateRegistration, deleteRegistration } from './utils/storage';
import { Header } from './components/Header';
import { ScheduleBanner } from './components/ScheduleBanner';
import { RegistrationForm } from './components/RegistrationForm';
import { PublicRecap } from './components/PublicRecap';
import { AdminPanel } from './components/AdminPanel';
import { AdminLoginModal } from './components/AdminLoginModal';
import { CertificateModal } from './components/CertificateModal';
import { BatchCertificateModal } from './components/BatchCertificateModal';
import { EditTeacherModal } from './components/EditTeacherModal';
import { AddTeacherModal } from './components/AddTeacherModal';
import { SpreadsheetModal } from './components/SpreadsheetModal';

export default function App() {
  const [activeTab, setActiveTab] = useState<'form' | 'rekap' | 'admin'>('form');
  const [registrations, setRegistrations] = useState<TeacherRegistration[]>([]);
  
  // Admin auth
  const [isAdmin, setIsAdmin] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  // Modals
  const [selectedCertTeacher, setSelectedCertTeacher] = useState<TeacherRegistration | null>(null);
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);

  const [batchCertTeachers, setBatchCertTeachers] = useState<TeacherRegistration[]>([]);
  const [isBatchCertModalOpen, setIsBatchCertModalOpen] = useState(false);

  const [editTeacher, setEditTeacher] = useState<TeacherRegistration | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const [isAddTeacherModalOpen, setIsAddTeacherModalOpen] = useState(false);
  const [isSpreadsheetModalOpen, setIsSpreadsheetModalOpen] = useState(false);

  // Refresh registrations
  const reloadData = () => {
    const data = getRegistrations();
    setRegistrations(data);
  };

  useEffect(() => {
    reloadData();
  }, []);

  // Handlers
  const handleFormSuccessSubmitted = (created: TeacherRegistration) => {
    reloadData();
  };

  const handleUpdateTeacher = (updated: TeacherRegistration) => {
    const newRegs = updateRegistration(updated.id, updated);
    setRegistrations(newRegs);
  };

  const handleDeleteTeacher = (id: string) => {
    const newRegs = deleteRegistration(id);
    setRegistrations(newRegs);
  };

  const handleOpenCertificate = (teacher: TeacherRegistration) => {
    setSelectedCertTeacher(teacher);
    setIsCertModalOpen(true);
  };

  const handleOpenEditModal = (teacher: TeacherRegistration) => {
    setEditTeacher(teacher);
    setIsEditModalOpen(true);
  };

  const handleOpenBatchCertificates = (teachers: TeacherRegistration[]) => {
    setBatchCertTeachers(teachers);
    setIsBatchCertModalOpen(true);
  };

  const handleAdminLoginSuccess = () => {
    setIsAdmin(true);
    setActiveTab('admin');
  };

  const handleAdminLogout = () => {
    setIsAdmin(false);
    if (activeTab === 'admin') {
      setActiveTab('rekap');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 font-sans text-slate-800 flex flex-col justify-between selection:bg-amber-400 selection:text-slate-950">
      
      {/* Top Application Bar */}
      <div>
        <Header
          activeTab={activeTab}
          setActiveTab={(tab) => {
            if (tab === 'admin' && !isAdmin) {
              setIsAdminModalOpen(true);
            } else {
              setActiveTab(tab);
            }
          }}
          isAdmin={isAdmin}
          setIsAdminModalOpen={setIsAdminModalOpen}
          onAdminLogout={handleAdminLogout}
        />

        {/* Schedule Banner */}
        <div className="max-w-7xl mx-auto px-4">
          <ScheduleBanner />
        </div>

        {/* MAIN BODY CONTENT */}
        <main className="pb-16">
          
          {/* Halaman 1: Formulir Pendaftaran Mandiri */}
          {activeTab === 'form' && (
            <RegistrationForm
              onSuccessSubmitted={handleFormSuccessSubmitted}
              onGoToRekap={() => setActiveTab('rekap')}
            />
          )}

          {/* Halaman 2: Rekap Data Hasil Pengisian (Tanpa tempat aksi & cetak sertifikat) */}
          {activeTab === 'rekap' && (
            <PublicRecap
              registrations={registrations}
              onRefreshData={reloadData}
            />
          )}

          {/* Panel Admin: Rekap + Tombol Edit, Hapus, Koneksi Spreadsheet, Unduh CSV/Excel, Cetak Aksi */}
          {activeTab === 'admin' && isAdmin && (
            <AdminPanel
              registrations={registrations}
              onUpdateTeacher={handleUpdateTeacher}
              onDeleteTeacher={handleDeleteTeacher}
              onAddNewTeacher={() => setIsAddTeacherModalOpen(true)}
              onOpenSpreadsheetModal={() => setIsSpreadsheetModalOpen(true)}
              onPrintCertificate={handleOpenCertificate}
              onOpenEditModal={handleOpenEditModal}
              onPrintBatchCertificates={handleOpenBatchCertificates}
              onRefreshData={reloadData}
            />
          )}

        </main>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-6 border-t border-slate-800 text-center text-xs">
        <div className="max-w-7xl mx-auto px-4 space-y-1">
          <p className="font-bold text-slate-200">
            Aplikasi Pendaftaran &amp; Sertifikat KKG Kecamatan Sampung © 2026
          </p>
          <p className="text-slate-500">
            Sertifikat KKG Kelas 1 s/d 6, PAI &amp; PJOK • SD Negeri se-Kecamatan Sampung, Kabupaten Ponorogo
          </p>
        </div>
      </footer>

      {/* MODALS */}
      <AdminLoginModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onSuccessLogin={handleAdminLoginSuccess}
      />

      <CertificateModal
        teacher={selectedCertTeacher}
        isOpen={isCertModalOpen}
        onClose={() => setIsCertModalOpen(false)}
      />

      <BatchCertificateModal
        teachers={batchCertTeachers}
        isOpen={isBatchCertModalOpen}
        onClose={() => setIsBatchCertModalOpen(false)}
      />

      <EditTeacherModal
        teacher={editTeacher}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleUpdateTeacher}
      />

      <AddTeacherModal
        isOpen={isAddTeacherModalOpen}
        onClose={() => setIsAddTeacherModalOpen(false)}
        onAdded={() => reloadData()}
      />

      <SpreadsheetModal
        isOpen={isSpreadsheetModalOpen}
        onClose={() => setIsSpreadsheetModalOpen(false)}
        registrations={registrations}
      />

    </div>
  );
}
