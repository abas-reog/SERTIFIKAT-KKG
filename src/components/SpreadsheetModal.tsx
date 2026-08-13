import React, { useState, useEffect } from 'react';
import { SpreadsheetConfig, TeacherRegistration } from '../types';
import { getSpreadsheetConfig, saveSpreadsheetConfig } from '../utils/storage';
import { Database, Link, RefreshCw, CheckCircle, Copy, AlertCircle, X, ExternalLink } from 'lucide-react';

interface SpreadsheetModalProps {
  isOpen: boolean;
  onClose: () => void;
  registrations: TeacherRegistration[];
}

export const SpreadsheetModal: React.FC<SpreadsheetModalProps> = ({
  isOpen,
  onClose,
  registrations,
}) => {
  const [webAppUrl, setWebAppUrl] = useState('');
  const [autoSync, setAutoSync] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error' | 'info'; text: string } | null>(null);
  const [isTesting, setIsTesting] = useState(false);
  const [isSyncingAll, setIsSyncingAll] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);

  useEffect(() => {
    if (isOpen) {
      const cfg = getSpreadsheetConfig();
      setWebAppUrl(cfg.webAppUrl || '');
      setAutoSync(cfg.autoSync || false);
      setStatusMsg(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSaveConfig = () => {
    saveSpreadsheetConfig({
      webAppUrl: webAppUrl.trim(),
      autoSync
    });
    setStatusMsg({
      type: 'success',
      text: 'Pengaturan koneksi Google Sheets berhasil disimpan!'
    });
  };

  const handleTestConnection = async () => {
    if (!webAppUrl.trim()) {
      setStatusMsg({ type: 'error', text: 'Masukkan Web App URL terlebih dahulu!' });
      return;
    }

    setIsTesting(true);
    setStatusMsg(null);

    try {
      const samplePayload = {
        test: true,
        registrationNumber: 'TEST-001',
        fullName: 'Uji Koneksi KKG Sampung',
        nip: '1234567890',
        schoolName: 'SD NEGERI TEST',
        role: 'Peserta',
        kkgGroup: 'Kelas 1',
        createdAt: new Date().toISOString()
      };

      await fetch(webAppUrl.trim(), {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(samplePayload)
      });

      setStatusMsg({
        type: 'success',
        text: 'Koneksi ke Google Sheets berhasil! Sinyal data telah dikirim.'
      });
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text: 'Gagal menghubungkan ke Web App URL. Pastikan URL Apps Script dipublikasikan dengan akses "Anyone" (Siapa Saja).'
      });
    } finally {
      setIsTesting(false);
    }
  };

  const handleSyncAllNow = async () => {
    if (!webAppUrl.trim()) {
      setStatusMsg({ type: 'error', text: 'Masukkan Web App URL terlebih dahulu!' });
      return;
    }

    setIsSyncingAll(true);
    setStatusMsg(null);

    try {
      let successCount = 0;
      for (const item of registrations) {
        await fetch(webAppUrl.trim(), {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(item)
        });
        successCount++;
      }

      saveSpreadsheetConfig({
        webAppUrl: webAppUrl.trim(),
        autoSync,
        lastSyncedAt: new Date().toISOString()
      });

      setStatusMsg({
        type: 'success',
        text: `Berhasil mengirim ${successCount} data pendaftar ke Google Spreadsheet!`
      });
    } catch (e) {
      setStatusMsg({
        type: 'error',
        text: 'Proses sinkronisasi sebagian atau seluruhnya gagal. Periksa URL Apps Script Anda.'
      });
    } finally {
      setIsSyncingAll(false);
    }
  };

  const appsScriptCode = `function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  var data = JSON.parse(e.postData.contents);
  
  if (sheet.getLastRow() === 0) {
    sheet.appendRow(["No. Reg", "Nama Lengkap", "NIP", "Instansi", "Peran", "KKG", "Tanggal"]);
  }
  
  sheet.appendRow([
    data.registrationNumber,
    data.fullName,
    data.nip,
    data.schoolName,
    data.role,
    data.kkgGroup || "-",
    new Date(data.createdAt).toLocaleString("id-ID")
  ]);
  
  return ContentService.createTextOutput("SUCCESS").setMimeType(ContentService.MimeType.TEXT);
}`;

  const copyScriptToClipboard = () => {
    navigator.clipboard.writeText(appsScriptCode);
    setCopiedScript(true);
    setTimeout(() => setCopiedScript(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm animate-fadeIn">
      <div className="bg-white rounded-2xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden max-h-[90vh] flex flex-col">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-emerald-900 to-teal-950 text-white p-6 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center justify-center">
              <Database className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-serif">Koneksi Google Spreadsheet</h3>
              <p className="text-xs text-emerald-200">Integrasi Webhook Google Apps Script</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-emerald-200 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scroll Content */}
        <div className="p-6 space-y-6 overflow-y-auto">
          
          {statusMsg && (
            <div
              className={`p-4 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                statusMsg.type === 'success'
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                  : 'bg-red-50 border-red-200 text-red-800'
              }`}
            >
              {statusMsg.type === 'success' ? (
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-600 shrink-0" />
              )}
              <span>{statusMsg.text}</span>
            </div>
          )}

          {/* Web App URL Form */}
          <div className="space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200">
            <label className="text-xs font-bold text-slate-800 flex items-center gap-2">
              <Link className="w-4 h-4 text-emerald-700" />
              <span>Google Apps Script Web App URL</span>
            </label>
            <input
              type="url"
              placeholder="https://script.google.com/macros/s/AKfycb.../exec"
              value={webAppUrl}
              onChange={(e) => setWebAppUrl(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs font-mono text-slate-800 focus:border-emerald-600 outline-none bg-white"
            />

            <div className="flex items-center gap-3 pt-1">
              <label className="flex items-center gap-2 text-xs font-bold text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoSync}
                  onChange={(e) => setAutoSync(e.target.checked)}
                  className="rounded text-emerald-600 focus:ring-emerald-500 w-4 h-4"
                />
                <span>Otomatis kirim pendaftaran baru ke Spreadsheet</span>
              </label>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200">
              <button
                onClick={handleSaveConfig}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 transition"
              >
                Simpan Pengaturan
              </button>

              <button
                onClick={handleTestConnection}
                disabled={isTesting}
                className="px-4 py-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs transition flex items-center gap-1.5"
              >
                {isTesting ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : null}
                <span>Uji Koneksi</span>
              </button>

              <button
                onClick={handleSyncAllNow}
                disabled={isSyncingAll}
                className="px-4 py-2 rounded-xl bg-blue-900 hover:bg-blue-800 text-white font-bold text-xs transition flex items-center gap-1.5 ml-auto"
              >
                {isSyncingAll ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />}
                <span>Sync {registrations.length} Data Sekarang</span>
              </button>
            </div>
          </div>

          {/* Tutorial How to setup Google Sheets Web App */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span>Cara Menghubungkan Google Sheets dalam 3 Langkah:</span>
            </h4>

            <ol className="text-xs text-slate-600 space-y-2 list-decimal pl-4">
              <li>
                Buka Google Spreadsheet baru di Google Drive Anda, lalu klik menu <b>Ekstensi</b> &gt; <b>Apps Script</b>.
              </li>
              <li>
                Hapus kode default dan <b>salin kode di bawah ini</b> ke dalam Apps Script:
              </li>
            </ol>

            {/* Code Snippet Box */}
            <div className="relative bg-slate-900 text-amber-300 p-4 rounded-xl text-[11px] font-mono overflow-x-auto border border-slate-800">
              <button
                onClick={copyScriptToClipboard}
                className="absolute top-2.5 right-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-bold px-2.5 py-1 rounded-md border border-slate-700 flex items-center gap-1 transition"
              >
                <Copy className="w-3 h-3 text-amber-400" />
                <span>{copiedScript ? 'Tersalin!' : 'Salin Kode'}</span>
              </button>
              <pre>{appsScriptCode}</pre>
            </div>

            <ol start={3} className="text-xs text-slate-600 space-y-1 list-decimal pl-4">
              <li>
                Klik tombol <b>Apply / Deploy</b> &gt; <b>New deployment</b>.
                Pilih type: <i>Web app</i>, Set <i>Execute as: Me</i>, dan <i>Who has access: <b>Anyone</b> (Siapa saja)</i>. lalu klik <b>Deploy</b> dan tempelkan URL Web App ke kolom di atas.
              </li>
            </ol>
          </div>

        </div>

      </div>
    </div>
  );
};
