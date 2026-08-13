import React from 'react';
import { TeacherRegistration } from '../types';
import { getScheduleForKKG, LOGO_URL } from '../data/schools';
import { Printer, X, QrCode, Award } from 'lucide-react';

interface BatchCertificateModalProps {
  teachers: TeacherRegistration[];
  isOpen: boolean;
  onClose: () => void;
}

export const BatchCertificateModal: React.FC<BatchCertificateModalProps> = ({
  teachers,
  isOpen,
  onClose,
}) => {
  if (!isOpen || teachers.length === 0) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto print:p-0 print:bg-white print:static">
      
      {/* Modal Container */}
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-300 max-w-5xl w-full my-auto overflow-hidden flex flex-col max-h-[95vh] print:shadow-none print:border-none print:max-w-none print:w-full print:rounded-none print:max-h-none">
        
        {/* Top Control Bar (Hidden when printing) */}
        <div className="bg-slate-900 text-white px-6 py-4 flex items-center justify-between border-b border-slate-800 shrink-0 print:hidden">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold font-serif">Cetak Banyak Sertifikat sekaligus</h3>
              <p className="text-xs text-slate-400">Total {teachers.length} Sertifikat Siap Dicetak</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handlePrint}
              id="btn-print-batch-certificates"
              className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-md transition"
            >
              <Printer className="w-4 h-4" />
              <span>Cetak {teachers.length} Sertifikat (PDF)</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Certificates Stream */}
        <div className="p-4 sm:p-8 bg-slate-100 overflow-y-auto space-y-8 print:p-0 print:bg-white print:space-y-0">
          {teachers.map((teacher, index) => {
            const schedule = getScheduleForKKG(teacher.kkgGroup, teacher.role);
            const certNumber = teacher.registrationNumber.replace('KKG-SMPG-2026-', '005/KKG-SMPG/VII/');

            return (
              <div key={teacher.id} className="flex justify-center print:page-break-after-always">
                
                <div
                  className="batch-cert-card bg-white text-slate-900 w-full max-w-[1000px] aspect-[1.414/1] p-8 sm:p-12 relative border-[12px] border-double border-amber-800/90 shadow-2xl font-serif flex flex-col justify-between select-none print:w-full print:h-full print:max-w-none print:shadow-none print:border-[10px] print:m-0"
                  style={{
                    backgroundImage: 'radial-gradient(circle, rgba(251, 191, 36, 0.03) 0%, rgba(255, 255, 255, 1) 100%)'
                  }}
                >
                  {/* Decorative Corner Frames */}
                  <div className="absolute top-2 left-2 w-8 h-8 border-t-2 border-l-2 border-amber-700"></div>
                  <div className="absolute top-2 right-2 w-8 h-8 border-t-2 border-r-2 border-amber-700"></div>
                  <div className="absolute bottom-2 left-2 w-8 h-8 border-b-2 border-l-2 border-amber-700"></div>
                  <div className="absolute bottom-2 right-2 w-8 h-8 border-b-2 border-r-2 border-amber-700"></div>

                  {/* Header Section */}
                  <div>
                    <div className="flex items-center justify-between pb-3 border-b-2 border-slate-900 relative">
                      <div className="w-20 h-20 flex items-center justify-center">
                        <img
                          src={LOGO_URL}
                          alt="Logo KKG"
                          className="w-16 h-16 object-contain"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Tutwuri-handayani.png/240px-Tutwuri-handayani.png';
                          }}
                        />
                      </div>

                      <div className="text-center flex-1 px-4">
                        <h4 className="text-sm font-bold tracking-widest text-slate-800 uppercase">
                          PEMERINTAH KABUPATEN PONOROGO
                        </h4>
                        <h3 className="text-lg sm:text-xl font-extrabold tracking-wider text-slate-900 uppercase">
                          DINAS PENDIDIKAN
                        </h3>
                        <h2 className="text-base sm:text-lg font-bold text-amber-900 uppercase tracking-tight">
                          KELOMPOK KERJA GURU (KKG) KECAMATAN SAMPUNG
                        </h2>
                        <p className="text-[11px] font-sans text-slate-600 italic">
                          Sekretariat: Kec. Sampung, Kab. Ponorogo, Jawa Timur 63454
                        </p>
                      </div>

                      <div className="w-20 h-20 flex items-center justify-center">
                        <div className="w-16 h-16 rounded-full border-2 border-amber-600 bg-amber-50 flex items-center justify-center text-amber-900 text-center font-extrabold text-[10px] p-1 shadow-inner leading-tight">
                          KKG SAMPUNG 2026
                        </div>
                      </div>
                    </div>
                    <div className="border-b border-slate-900 mt-0.5"></div>
                  </div>

                  {/* Title */}
                  <div className="text-center my-3">
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-widest text-amber-950 uppercase font-serif">
                      SERTIFIKAT
                    </h1>
                    <p className="text-xs font-sans text-slate-700 mt-1 font-semibold">
                      Nomor: <span className="font-mono">{certNumber}</span>
                    </p>
                  </div>

                  {/* Recipient Content */}
                  <div className="text-center space-y-2">
                    <p className="text-xs sm:text-sm font-sans text-slate-700 italic">
                      Panitia Kelompok Kerja Guru Kecamatan Sampung memberikan sertifikat kepada:
                    </p>

                    <div className="py-1">
                      <div className="text-xl sm:text-2xl md:text-3xl font-extrabold text-slate-900 border-b-2 border-slate-400 inline-block px-8 pb-1 tracking-wide">
                        {teacher.fullName}
                      </div>
                      <div className="text-xs font-sans text-slate-600 font-semibold mt-1">
                        NIP: <span className="font-mono">{teacher.nip}</span>
                      </div>
                      <div className="text-sm font-sans text-slate-800 font-bold uppercase tracking-wider mt-0.5">
                        {teacher.schoolName}
                      </div>
                    </div>

                    <p className="text-xs sm:text-sm font-sans text-slate-700 max-w-2xl mx-auto leading-relaxed pt-1">
                      Atas partisipasinya aktif sebagai{' '}
                      <span className="font-extrabold text-amber-950 uppercase underline">
                        {teacher.role}
                      </span>{' '}
                      dalam kegiatan{' '}
                      <span className="font-bold text-slate-900">
                        {teacher.role === 'Panitia'
                          ? 'Kelompok Kerja Guru (KKG) Kelas 1 s/d 6, PAI & PJOK Kecamatan Sampung'
                          : `Kelompok Kerja Guru (KKG) ${teacher.kkgGroup}`}
                      </span>{' '}
                      yang dilaksanakan pada tanggal{' '}
                      <span className="font-bold">{schedule.displayDate}</span> bertempat di{' '}
                      <span className="font-bold">{schedule.location}</span>, Kecamatan Sampung, Kabupaten Ponorogo.
                    </p>
                  </div>

                  {/* Signatures */}
                  <div className="pt-4 mt-2">
                    <div className="grid grid-cols-2 gap-8 text-center text-xs font-sans">
                      <div className="flex flex-col items-center justify-between">
                        <div>
                          <p className="text-slate-600">Mengetahui,</p>
                          <p className="font-bold text-slate-900 uppercase">Koordinator Wilayah Dindik</p>
                          <p className="font-bold text-slate-900 uppercase">Kecamatan Sampung</p>
                        </div>
                        <div className="h-14 flex items-center justify-center opacity-80">
                          <span className="text-[10px] text-slate-400 italic font-mono">[Tanda Tangan &amp; Stempel]</span>
                        </div>
                        <div>
                          <p className="font-extrabold text-slate-900 underline uppercase">H. SUPRAYITNO, M.Pd.</p>
                          <p className="text-[11px] font-mono text-slate-600">NIP. 196804121992031005</p>
                        </div>
                      </div>

                      <div className="flex flex-col items-center justify-between">
                        <div>
                          <p className="text-slate-600">Sampung, 31 Juli 2026</p>
                          <p className="font-bold text-slate-900 uppercase">Ketua Panitia KKG</p>
                          <p className="font-bold text-slate-900 uppercase">Kecamatan Sampung</p>
                        </div>
                        <div className="h-14 flex items-center justify-center">
                          <div className="flex items-center gap-2 border border-emerald-600 bg-emerald-50/50 p-1 rounded-lg text-emerald-900">
                            <QrCode className="w-8 h-8 text-emerald-800 shrink-0" />
                            <div className="text-left text-[8px] leading-tight">
                              <span className="font-bold block">Digital Verified</span>
                              <span>ID: {teacher.registrationNumber}</span>
                            </div>
                          </div>
                        </div>
                        <div>
                          <p className="font-extrabold text-slate-900 underline uppercase">SLAMET BASUKI, S.Pd.</p>
                          <p className="text-[11px] font-mono text-slate-600">NIP. 197509182005011003</p>
                        </div>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            );
          })}
        </div>

        <style>{`
          @media print {
            body * {
              visibility: hidden;
            }
            .batch-cert-card, .batch-cert-card * {
              visibility: visible;
            }
            .batch-cert-card {
              position: absolute;
              left: 0;
              top: 0;
              width: 100vw !important;
              height: 100vh !important;
              page-break-after: always !important;
              break-after: page !important;
            }
            @page {
              size: landscape A4;
              margin: 0;
            }
          }
        `}</style>

      </div>
    </div>
  );
};
