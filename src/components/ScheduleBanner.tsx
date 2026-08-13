import React from 'react';
import { KKG_SCHEDULES } from '../data/schools';
import { Calendar, MapPin, Users, BookOpen } from 'lucide-react';

export const ScheduleBanner: React.FC = () => {
  return (
    <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl p-5 md:p-6 shadow-xl border border-blue-700/50 my-6 relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-5 border-b border-blue-800/80 pb-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-amber-400 text-slate-950 mb-2">
            <Calendar className="w-3.5 h-3.5" />
            JADWAL PELAKSANAAN KKG
          </div>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-white font-serif">
            Jadwal & Tempat Kegiatan KKG Kecamatan Sampung
          </h2>
          <p className="text-sm text-blue-200 mt-1">
            Peserta wajib mengisi data pendaftaran sesuai dengan jadwal KKG yang diikuti.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {KKG_SCHEDULES.map((schedule, idx) => (
          <div
            key={idx}
            className="bg-slate-800/90 backdrop-blur border border-slate-700/80 hover:border-amber-400/60 rounded-xl p-4 transition-all duration-300 shadow-lg flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-md border border-amber-400/20">
                  {schedule.displayDate}
                </span>
                <span className="text-xs text-blue-300 font-medium flex items-center gap-1">
                  <Users className="w-3.5 h-3.5" />
                  2026
                </span>
              </div>

              <h3 className="font-bold text-white text-base mb-1.5 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-400 shrink-0" />
                <span>{schedule.description}</span>
              </h3>

              <div className="flex items-center gap-1.5 flex-wrap my-2">
                {schedule.groups.map((group, gIdx) => (
                  <span
                    key={gIdx}
                    className="inline-block bg-blue-950 text-blue-200 border border-blue-700/60 text-xs px-2 py-0.5 rounded font-semibold"
                  >
                    KKG {group}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-3 pt-3 border-t border-slate-700/60 flex items-center gap-2 text-xs text-slate-300 bg-slate-900/50 p-2.5 rounded-lg">
              <MapPin className="w-4 h-4 text-emerald-400 shrink-0" />
              <div>
                <span className="text-slate-400 block text-[10px] uppercase font-semibold">Bertempat di:</span>
                <span className="font-bold text-emerald-300">{schedule.location}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
