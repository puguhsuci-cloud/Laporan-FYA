import React, { useState } from 'react';
import {
  ArrowLeft,
  Printer,
  FileText,
  Edit2,
  Calendar,
  Building,
  Layers,
  Camera,
  CheckCircle2,
  Share2,
  Save,
  MessageSquare,
  ShieldCheck,
  Lock,
} from 'lucide-react';
import { LaporanHarian, User } from '../types';
import { storage } from '../utils/storage';
import { exportLaporanHarianPdf } from '../utils/exportPdf';
import { exportLaporanHarianDocx } from '../utils/exportDocx';
import { splitVolSat } from '../utils/volSatHelper';
import { KopSuratHeader } from '../components/KopSuratHeader';
import { DocumentFooter } from '../components/DocumentFooter';

interface LaporanHarianShowViewProps {
  report: LaporanHarian;
  onUpdateReport?: (updated: LaporanHarian) => void;
  navigate: (route: string, id?: string) => void;
}

export const LaporanHarianShowView: React.FC<LaporanHarianShowViewProps> = ({
  report,
  onUpdateReport,
  navigate,
}) => {
  const currentUser: User | null = storage.getUser();
  const [viewMode, setViewMode] = useState<'paper' | 'dashboard'>('paper');
  const [currentReport, setCurrentReport] = useState<LaporanHarian>(report);

  // Notes state
  const existingKonsultanNote =
    currentReport.usul_saran?.find((u) => u.dari.toUpperCase().includes('PENGAWAS'))?.uraian || '';
  const existingDireksiNote =
    currentReport.usul_saran?.find((u) => u.dari.toUpperCase().includes('DIREKSI'))?.uraian || '';

  const [konsultanNote, setKonsultanNote] = useState(existingKonsultanNote);
  const [direksiNote, setDireksiNote] = useState(existingDireksiNote);
  const [isEditingNotes, setIsEditingNotes] = useState(false);

  const isKonsultan = currentUser?.role === 'konsultan';
  const isInstansi = currentUser?.role === 'instansi';
  const isSuperuser = currentUser?.role === 'superuser';
  const isRegularUser = currentUser?.role === 'user' || !currentUser?.role;

  const canEditAnyNote = isKonsultan || isInstansi || isSuperuser;

  // Project reference
  const project =
    storage.getProjects().find((p) => p.id === currentReport.project_id) ||
    storage.getProjects().find((p) => p.is_default) ||
    storage.getProjects()[0];

  const handlePrint = () => {
    window.print();
  };

  const handleSaveNotes = () => {
    const updatedUsulSaran = [
      { dari: 'KONSULTAN PENGAWAS', uraian: konsultanNote.trim() },
      { dari: 'DIREKSI LAPANGAN', uraian: direksiNote.trim() },
    ];

    const updated: LaporanHarian = {
      ...currentReport,
      usul_saran: updatedUsulSaran,
    };

    setCurrentReport(updated);
    storage.saveLaporanHarian(updated);
    if (onUpdateReport) {
      onUpdateReport(updated);
    }
    setIsEditingNotes(false);
    alert('Catatan Pengawas / Direksi Lapangan berhasil disimpan ke Laporan Harian!');
  };

  const signers = currentReport.signers || project?.signers || {
    menyetujui_jabatan: 'Pejabat Pembuat Komitmen (PPK)',
    menyetujui_instansi: project?.pengawas_teknis || 'DINAS KESEHATAN KAB. MALANG',
    menyetujui_nama: project?.pejabat_pembuat_komitmen || 'Faisal Shodiq, SKM',
    menyetujui_nip: project?.ppk_nip || 'NIP 198104302010011020',
    diperiksa_jabatan: 'Direktur',
    diperiksa_instansi: project?.konsultan_pengawas || 'CV. ROYAL CONSULTANT',
    diperiksa_nama: 'Dedi Murdianto',
    diperiksa_subjabatan: 'Direktur',
    diajukan_jabatan: 'Direktur',
    diajukan_instansi: project?.penyedia_jasa || 'PT. FAIRA YUMN ATMAJAYA',
    diajukan_nama: 'Handrian Putra A.',
    diajukan_subjabatan: 'Direktur',
  };

  // Ensure 10 rows for official paper look
  const displayPekerjaan = [...(currentReport.pekerjaan || [])];
  while (displayPekerjaan.length < 10) {
    displayPekerjaan.push({
      id: `empty-pek-${displayPekerjaan.length}`,
      no: displayPekerjaan.length + 1,
      jenis_pekerjaan: '',
      vol_sat: '',
      lokasi: '',
    });
  }

  const displayMutasi = [...(currentReport.mutasi_bahan || [])];
  while (displayMutasi.length < 5) {
    displayMutasi.push({
      id: `empty-mut-${displayMutasi.length}`,
      no: displayMutasi.length + 1,
      jenis: '',
      vol_sat: '',
      lokasi_asal: '',
      lokasi_tujuan: '',
    });
  }

  const displayPeralatan = [...(currentReport.peralatan || [])];
  while (displayPeralatan.length < 5) {
    displayPeralatan.push({
      id: `empty-alt-${displayPeralatan.length}`,
      no: displayPeralatan.length + 1,
      jenis_peralatan: '',
      jml: '',
      lokasi: '',
      rusak_no: displayPeralatan.length + 1,
      rusak_jenis: '-',
    });
  }

  const displayPersonil = [...(currentReport.personil || [])];

  const displayHambatan = [...(currentReport.hambatan || [])];
  while (displayHambatan.length < 5) {
    displayHambatan.push({
      id: `empty-hmb-${displayHambatan.length}`,
      no: displayHambatan.length + 1,
      jenis: '',
      waktu: '',
      lokasi: '',
      tanggung_jawab: '',
    });
  }

  return (
    <div className="space-y-4 max-w-5xl mx-auto pb-12">
      {/* Top Action Bar (hidden on print) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#111827] p-3 rounded-xl border border-slate-800 shadow-md print:hidden">
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(isKonsultan || isInstansi ? 'dashboard' : 'laporan-harian.riwayat')}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all cursor-pointer"
            title="Kembali ke Daftar"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-sm font-bold font-mono text-slate-100 flex items-center gap-2">
              <span>LAPORAN HARIAN #{currentReport.no_urut || '001'}</span>
              <span className="text-xs text-sky-400 font-normal">({currentReport.hari_tanggal})</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-mono">
              Paket: {currentReport.nama_paket} | Nilai: {currentReport.nilai_kontrak}
            </p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center flex-wrap gap-2">
          {/* View Mode Toggle */}
          <div className="flex bg-slate-900 p-0.5 rounded-lg border border-slate-800 text-xs font-mono">
            <button
              onClick={() => setViewMode('paper')}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                viewMode === 'paper' ? 'bg-sky-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Paper View (A4)
            </button>
            <button
              onClick={() => setViewMode('dashboard')}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                viewMode === 'dashboard' ? 'bg-sky-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Dashboard View
            </button>
          </div>

          {canEditAnyNote && (
            <button
              onClick={() => setIsEditingNotes(!isEditingNotes)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-mono font-bold shadow-md shadow-amber-950 transition-all cursor-pointer"
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{isEditingNotes ? 'Tutup Catatan' : 'Beri Catatan / Instruksi'}</span>
            </button>
          )}

          {(isSuperuser || isRegularUser) && (
            <button
              onClick={() => navigate('reports.edit', currentReport.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition-all cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5" />
              <span>Edit Laporan</span>
            </button>
          )}

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition-all cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>

          <button
            onClick={() => exportLaporanHarianPdf(currentReport)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-mono font-bold shadow-md shadow-rose-950 transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>PDF</span>
          </button>

          <button
            onClick={() => exportLaporanHarianDocx(currentReport)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold shadow-md shadow-sky-950 transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Word (.docx)</span>
          </button>
        </div>
      </div>

      {/* Role-Based Interactive Notes Panel for Konsultan & Instansi */}
      {canEditAnyNote && (
        <div className="bg-[#111827] rounded-xl border border-amber-500/40 p-4 font-mono text-xs space-y-3 shadow-lg print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2 text-amber-400 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>
                PANEL CATATAN / INSTRUKSI RESMI (ROLE AKTIF: {currentUser?.role?.toUpperCase()})
              </span>
            </div>
            <div className="text-[10px] text-slate-400">
              User: <strong className="text-slate-200">{currentUser?.name}</strong> (
              {currentUser?.jabatan || currentUser?.role})
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Box 1: Dari Konsultan Pengawas */}
            <div className={`p-3 rounded-lg border ${isKonsultan || isSuperuser ? 'bg-slate-900 border-amber-500/50' : 'bg-slate-950/60 border-slate-800 opacity-60'}`}>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-slate-200 font-bold flex items-center gap-1.5">
                  <span>DARI: KONSULTAN PENGAWAS</span>
                  {(isKonsultan || isSuperuser) ? (
                    <span className="text-[9px] text-amber-400 px-1.5 py-0.5 rounded bg-amber-500/20">Akses Edit</span>
                  ) : (
                    <span className="text-[9px] text-slate-500 flex items-center gap-1"><Lock className="w-3 h-3" /> Hanya Lihat</span>
                  )}
                </label>
              </div>
              <textarea
                rows={3}
                disabled={!(isKonsultan || isSuperuser)}
                value={konsultanNote}
                onChange={(e) => setKonsultanNote(e.target.value)}
                placeholder={isKonsultan || isSuperuser ? 'Tuliskan catatan teknis pengawasan, instruksi mutu, atau arahan konsultan...' : 'Tidak ada catatan dari Konsultan Pengawas.'}
                className={`w-full px-3 py-2 rounded bg-slate-950 border text-slate-200 text-xs focus:outline-none ${isKonsultan || isSuperuser ? 'border-slate-700 focus:border-amber-500' : 'border-slate-850 cursor-not-allowed text-slate-400'}`}
              />
            </div>

            {/* Box 2: Dari Direksi Lapangan */}
            <div className={`p-3 rounded-lg border ${isInstansi || isSuperuser ? 'bg-slate-900 border-sky-500/50' : 'bg-slate-950/60 border-slate-800 opacity-60'}`}>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-slate-200 font-bold flex items-center gap-1.5">
                  <span>DARI: DIREKSI LAPANGAN</span>
                  {(isInstansi || isSuperuser) ? (
                    <span className="text-[9px] text-sky-400 px-1.5 py-0.5 rounded bg-sky-500/20">Akses Edit</span>
                  ) : (
                    <span className="text-[9px] text-slate-500 flex items-center gap-1"><Lock className="w-3 h-3" /> Hanya Lihat</span>
                  )}
                </label>
              </div>
              <textarea
                rows={3}
                disabled={!(isInstansi || isSuperuser)}
                value={direksiNote}
                onChange={(e) => setDireksiNote(e.target.value)}
                placeholder={isInstansi || isSuperuser ? 'Tuliskan catatan evaluasi direksi, persetujuan lapangan, atau disposisi dinas...' : 'Tidak ada catatan dari Direksi Lapangan.'}
                className={`w-full px-3 py-2 rounded bg-slate-950 border text-slate-200 text-xs focus:outline-none ${isInstansi || isSuperuser ? 'border-slate-700 focus:border-sky-500' : 'border-slate-850 cursor-not-allowed text-slate-400'}`}
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
            <button
              onClick={handleSaveNotes}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow-md shadow-amber-950 transition-all cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>SIMPAN CATATAN KE LAPORAN HARIAN</span>
            </button>
          </div>
        </div>
      )}

      {/* VIEW MODE 1: OFFICIAL PAPER VIEW (Printable Clean 2-Page Format) */}
      {viewMode === 'paper' ? (
        <div className="space-y-6">
          {/* ======================================================== */}
          {/* PAGE 1 CONTAINER */}
          {/* ======================================================== */}
          <div className="bg-white rounded-xl border border-slate-300 shadow-xl p-8 sm:p-10 font-sans text-[11px] leading-tight print:shadow-none print:border-none print:p-0 print:m-0 print:rounded-none text-slate-900">
            {/* Header Kop Surat & Logo */}
            <KopSuratHeader pageNumberText="HALAMAN 1 DARI 2" />

            {/* Document Title Header */}
            <div className="text-center my-3 border-y border-slate-400 py-1 bg-slate-50">
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                LAPORAN HARIAN PELAKSANAAN
              </h2>
            </div>

            {/* Metadata Table (Header Information) */}
            <table className="w-full border-collapse border border-slate-400 mb-3 text-[10.5px]">
              <tbody>
                <tr className="border-b border-slate-300">
                  <td className="w-32 p-1 font-bold bg-slate-100 border-r border-slate-300">Nama Paket</td>
                  <td className="p-1 border-r border-slate-300 font-semibold">{currentReport.nama_paket}</td>
                  <td className="w-32 p-1 font-bold bg-slate-100 border-r border-slate-300">No. Laporan</td>
                  <td className="w-40 p-1 font-bold font-mono">{currentReport.no_urut || '001'}</td>
                </tr>
                <tr className="border-b border-slate-300">
                  <td className="p-1 font-bold bg-slate-100 border-r border-slate-300">No. Kontrak</td>
                  <td className="p-1 border-r border-slate-300 font-mono">{currentReport.no_kontrak}</td>
                  <td className="p-1 font-bold bg-slate-100 border-r border-slate-300">Hari / Tanggal</td>
                  <td className="p-1 font-bold">{currentReport.hari_tanggal}</td>
                </tr>
                <tr className="border-b border-slate-300">
                  <td className="p-1 font-bold bg-slate-100 border-r border-slate-300">Nilai Kontrak</td>
                  <td className="p-1 border-r border-slate-300 font-mono">{currentReport.nilai_kontrak}</td>
                  <td className="p-1 font-bold bg-slate-100 border-r border-slate-300">Konsultan Pengawas</td>
                  <td className="p-1">{currentReport.konsultan_pengawas || project?.konsultan_pengawas || 'CV. ROYAL CONSULTANT'}</td>
                </tr>
                <tr>
                  <td className="p-1 font-bold bg-slate-100 border-r border-slate-300">Penyedia Jasa</td>
                  <td className="p-1 border-r border-slate-300 font-bold text-sky-900">{currentReport.penyedia_jasa || project?.penyedia_jasa || 'PT. FAIRA YUMN ATMAJAYA'}</td>
                  <td className="p-1 font-bold bg-slate-100 border-r border-slate-300">Tgl. Kontrak</td>
                  <td className="p-1">{currentReport.tanggal_kontrak}</td>
                </tr>
              </tbody>
            </table>

            {/* Middle Grid: Section A (Left) vs Section B & C (Right) */}
            <div className="grid grid-cols-12 gap-2 mb-3">
              {/* Left Column: Section A (Pekerjaan) */}
              <div className="col-span-6 border border-slate-400">
                <div className="bg-sky-100 font-bold px-2 py-1 border-b border-slate-400 text-slate-900 text-[11px] flex justify-between">
                  <span>A. JENIS PEKERJAAN</span>
                  <span className="text-[10px] text-slate-600 font-normal">Halaman 1</span>
                </div>
                <table className="w-full text-[9.5px] border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-400 text-center font-bold text-slate-800">
                      <th className="border-r border-slate-400 w-5 py-1">No.</th>
                      <th className="border-r border-slate-400 w-16 py-1">No. MP</th>
                      <th className="border-r border-slate-400 py-1 text-left px-1">Jenis Pekerjaan</th>
                      <th className="border-r border-slate-400 w-11 py-1 text-right px-1">Vol</th>
                      <th className="border-r border-slate-400 w-9 py-1 text-center">Sat.</th>
                      <th className="py-1 px-1 text-left w-16">Lokasi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayPekerjaan.map((p, idx) => {
                      const vol = p.volume !== undefined ? p.volume : splitVolSat(p.vol_sat).volume;
                      const sat = p.satuan !== undefined ? p.satuan : splitVolSat(p.vol_sat).satuan;
                      return (
                        <tr key={idx} className="border-b border-slate-300 h-5">
                          <td className="border-r border-slate-300 text-center font-medium text-slate-600">
                            {p.jenis_pekerjaan ? idx + 1 : ''}
                          </td>
                          <td className="border-r border-slate-300 text-center font-mono text-[9px] text-sky-800">
                            {p.no_mata_pembayaran || '-'}
                          </td>
                          <td className="border-r border-slate-300 px-1 font-medium text-slate-900 leading-tight">
                            {p.jenis_pekerjaan}
                          </td>
                          <td className="border-r border-slate-300 px-1 text-right font-mono text-slate-800">
                            {vol}
                          </td>
                          <td className="border-r border-slate-300 text-center font-mono text-slate-700">
                            {sat}
                          </td>
                          <td className="px-1 text-slate-800">{p.lokasi}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Right Column: Section B + C */}
              <div className="col-span-6 space-y-2">
                {/* Section B: Tiba / Mutasi Material */}
                <div className="border border-slate-400">
                  <div className="bg-sky-100 font-bold px-2 py-1 border-b border-slate-400 text-slate-900 text-[11px]">
                    B. TIBA / MUTASI : PERALATAN &amp; BAHAN KONSTRUKSI POKOK
                  </div>
                  <table className="w-full text-[9.5px] border-collapse">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-400 text-center font-bold text-slate-800">
                        <th className="border-r border-slate-400 w-5 py-1">No.</th>
                        <th className="border-r border-slate-400 py-1 text-left px-1">Jenis</th>
                        <th className="border-r border-slate-400 w-12 py-1 text-right px-1">Volume</th>
                        <th className="border-r border-slate-400 w-9 py-1 text-center">Sat.</th>
                        <th className="border-r border-slate-400 py-1 px-1 text-left w-16">Lokasi Asal</th>
                        <th className="py-1 px-1 text-left w-16">Lokasi Tujuan</th>
                      </tr>
                    </thead>
                    <tbody>
                      {displayMutasi.map((m, idx) => {
                        const vol = m.volume !== undefined ? m.volume : splitVolSat(m.vol_sat).volume;
                        const sat = m.satuan !== undefined ? m.satuan : splitVolSat(m.vol_sat).satuan;
                        return (
                          <tr key={idx} className="border-b border-slate-300 h-5">
                            <td className="border-r border-slate-300 text-center font-medium text-slate-600">
                              {m.jenis ? idx + 1 : ''}
                            </td>
                            <td className="border-r border-slate-300 px-1 font-medium text-slate-900">
                              {m.jenis}
                            </td>
                            <td className="border-r border-slate-300 px-1 text-right font-mono text-slate-800">
                              {vol}
                            </td>
                            <td className="border-r border-slate-300 text-center font-mono text-slate-700">
                              {sat}
                            </td>
                            <td className="border-r border-slate-300 px-1 text-slate-800">
                              {m.lokasi_asal}
                            </td>
                            <td className="px-1 text-slate-800">{m.lokasi_tujuan}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Section C: Pemakaian Peralatan */}
                <div className="border border-slate-400">
                  <div className="bg-sky-100 font-bold px-2 py-1 border-b border-slate-400 text-slate-900 text-[11px]">
                    C. PEMAKAIAN PERALATAN
                  </div>
                  <table className="w-full text-[10px] border-collapse">
                    <thead>
                      <tr className="bg-slate-100 border-b border-slate-400 text-center font-bold text-slate-800">
                        <th className="border-r border-slate-400 w-7 py-1">No.</th>
                        <th className="border-r border-slate-400 py-1 text-left px-1.5">Jenis Peralatan</th>
                        <th className="border-r border-slate-400 w-12 py-1">Jml</th>
                        <th className="border-r border-slate-400 py-1 px-1 text-left">Lokasi</th>
                        <th className="border-r border-slate-400 w-7 py-1">No.</th>
                        <th className="py-1 px-1 text-left">Jenis Peralatan Rusak</th>
                      </tr>
                    </thead>
                    <tbody>
                      {displayPeralatan.map((a, idx) => (
                        <tr key={idx} className="border-b border-slate-300 h-5">
                          <td className="border-r border-slate-300 text-center font-medium text-slate-600">
                            {a.jenis_peralatan ? idx + 1 : ''}
                          </td>
                          <td className="border-r border-slate-300 px-1.5 font-medium text-slate-900">
                            {a.jenis_peralatan}
                          </td>
                          <td className="border-r border-slate-300 text-center text-slate-800">
                            {a.jml}
                          </td>
                          <td className="border-r border-slate-300 px-1 text-slate-800">
                            {a.lokasi}
                          </td>
                          <td className="border-r border-slate-300 text-center text-slate-600">
                            {a.jenis_peralatan ? idx + 1 : ''}
                          </td>
                          <td className="px-1 text-slate-800">{a.rusak_jenis || '-'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* Lower Middle Section: D (Personil) vs E (Hambatan) */}
            <div className="grid grid-cols-12 gap-2 mb-3">
              {/* Section D: Personil */}
              <div className="col-span-5 border border-slate-400">
                <div className="bg-sky-100 font-bold px-2 py-1 border-b border-slate-400 text-slate-900 text-[11px]">
                  D. PERSONIL PELAKSANA LAPANGAN
                </div>
                <table className="w-full text-[10px] border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-400 text-center font-bold text-slate-800">
                      <th className="border-r border-slate-400 w-7 py-1">No.</th>
                      <th className="border-r border-slate-400 py-1 text-left px-1.5">Tugas/Jabatan</th>
                      <th className="border-r border-slate-400 w-16 py-1">Cacah</th>
                      <th className="py-1 px-1.5 text-left">Lokasi</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayPersonil.map((pers, idx) => (
                      <tr key={idx} className="border-b border-slate-300 h-5">
                        <td className="border-r border-slate-300 text-center font-medium text-slate-600">
                          {idx + 1}
                        </td>
                        <td className="border-r border-slate-300 px-1.5 font-medium text-slate-900">
                          {pers.tugas_jabatan}
                        </td>
                        <td className="border-r border-slate-300 text-center font-bold text-slate-800">
                          {pers.cacah}
                        </td>
                        <td className="px-1.5 text-slate-800">{pers.lokasi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Section E: Hambatan */}
              <div className="col-span-7 border border-slate-400">
                <div className="bg-sky-100 font-bold px-2 py-1 border-b border-slate-400 text-slate-900 text-[11px]">
                  E. BENCANA ALAM / KEJADIAN PENGHAMBAT PEKERJAAN
                </div>
                <table className="w-full text-[10px] border-collapse">
                  <thead>
                    <tr className="bg-slate-100 border-b border-slate-400 text-center font-bold text-slate-800">
                      <th className="border-r border-slate-400 w-7 py-1">No.</th>
                      <th className="border-r border-slate-400 py-1 text-left px-1.5">Jenis</th>
                      <th className="border-r border-slate-400 w-24 py-1">Waktu</th>
                      <th className="border-r border-slate-400 w-24 py-1 px-1 text-left">Lokasi</th>
                      <th className="py-1 px-1 text-left">Tanggung Jawab Penyedia Jasa</th>
                    </tr>
                  </thead>
                  <tbody>
                    {displayHambatan.map((h, idx) => (
                      <tr key={idx} className="border-b border-slate-300 h-5">
                        <td className="border-r border-slate-300 text-center font-medium text-slate-600">
                          {h.jenis ? idx + 1 : ''}
                        </td>
                        <td className="border-r border-slate-300 px-1.5 font-medium text-slate-900">
                          {h.jenis}
                        </td>
                        <td className="border-r border-slate-300 text-center text-slate-800">
                          {h.waktu}
                        </td>
                        <td className="border-r border-slate-300 px-1 text-slate-800">{h.lokasi}</td>
                        <td className="px-1 text-slate-800">{h.tanggung_jawab}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Section F: Usul / Saran / Instruksi (Updated with Role-based Notes) */}
            <div className="border border-slate-400">
              <div className="bg-sky-100 font-bold px-2 py-1 border-b border-slate-400 text-slate-900 text-[11px] flex items-center justify-between">
                <span>F. USUL / PENGAJUAN / SARAN / INSTRUKSI KESEPAKATAN / LAPORAN</span>
                <span className="text-[9px] text-slate-600 font-normal">Official Supervision Notes</span>
              </div>
              <table className="w-full text-[10px] border-collapse">
                <thead>
                  <tr className="bg-slate-100 border-b border-slate-400 text-center font-bold text-slate-800">
                    <th className="border-r border-slate-400 w-44 py-1">DARI</th>
                    <th className="py-1 px-2 text-left">URAIAN</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-300">
                    <td className="border-r border-slate-400 p-2 font-bold text-slate-800 align-top bg-slate-50">
                      KONSULTAN PENGAWAS
                    </td>
                    <td className="p-2 text-slate-900 whitespace-pre-line font-medium leading-relaxed">
                      {konsultanNote || currentReport.usul_saran?.find((u) => u.dari.toUpperCase().includes('PENGAWAS'))?.uraian || '-'}
                    </td>
                  </tr>
                  <tr>
                    <td className="border-r border-slate-400 p-2 font-bold text-slate-800 align-top bg-slate-50">
                      DIREKSI LAPANGAN
                    </td>
                    <td className="p-2 text-slate-900 whitespace-pre-line font-medium leading-relaxed">
                      {direksiNote || currentReport.usul_saran?.find((u) => u.dari.toUpperCase().includes('DIREKSI'))?.uraian || '-'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Page 1 Bottom Footer */}
            <DocumentFooter pageText="HALAMAN 1 DARI 2" />
          </div>

          {/* ======================================================== */}
          {/* PAGE 2 CONTAINER */}
          {/* ======================================================== */}
          <div className="bg-white rounded-xl border border-slate-300 shadow-xl p-8 sm:p-10 font-sans text-[11px] leading-tight print:shadow-none print:border-none print:p-0 print:m-0 print:rounded-none">
            {/* Header Brand Page 2 */}
            <KopSuratHeader pageNumberText="HALAMAN 2 DARI 2" />

            {/* Section G: Cuaca */}
            <div className="border border-slate-400 mb-4">
              <div className="bg-sky-100 font-bold px-2 py-1 border-b border-slate-400 text-slate-900 text-[11px]">
                G. CUACA
              </div>
              <table className="w-full text-[10px] border-collapse">
                <tbody>
                  <tr className="border-b border-slate-300">
                    <td className="w-32 bg-slate-50 border-r border-slate-400 p-1.5 font-bold text-slate-700">
                      JAM KERJA
                    </td>
                    <td className="p-1.5 text-slate-900 font-medium">
                      {currentReport.cuaca?.jam_kerja || '08:00 - 17:00 WIB'}
                    </td>
                  </tr>
                  <tr>
                    <td className="bg-slate-50 border-r border-slate-400 p-1.5 font-bold text-slate-700">
                      KONDISI CUACA
                    </td>
                    <td className="p-1.5 text-slate-900 font-medium">
                      {currentReport.cuaca?.kondisi_cuaca || 'Cerah / Berawan'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Section H: Dokumentasi Foto (Grid of 6) */}
            <div className="mb-6">
              <div className="font-bold text-xs text-slate-900 uppercase mb-2 border-b border-slate-400 pb-1">
                H. DOKUMENTASI FOTO
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[0, 1, 2, 3, 4, 5].map((slotIdx) => {
                  const photo = currentReport.photos?.find((p) => p.slot_number === slotIdx + 1) || currentReport.photos?.[slotIdx];
                  return (
                    <div
                      key={slotIdx}
                      className="border border-slate-400 rounded overflow-hidden bg-slate-50 flex flex-col"
                    >
                      <div className="h-44 bg-slate-200 flex items-center justify-center overflow-hidden">
                        {photo?.photo_path ? (
                          <img
                            src={photo.photo_path}
                            alt={photo.caption || `Foto ${slotIdx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="text-[10px] text-slate-400 italic">
                            Foto Dokumentasi {slotIdx + 1}
                          </div>
                        )}
                      </div>
                      <div className="p-1.5 bg-white border-t border-slate-300 text-[10px] text-slate-800 text-center font-medium min-h-7 flex items-center justify-center">
                        {photo?.caption || `Dokumentasi Foto Lapangan #${slotIdx + 1}`}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 3-Column Signature Footer (Updated as per user instructions) */}
            <div className="border border-slate-400 rounded-lg p-4 bg-slate-50/50 mt-4">
              <div className="grid grid-cols-3 gap-4 text-center text-[10px]">
                {/* Column 1: Menyetujui (Pejabat Pembuat Komitmen (PPK)) */}
                <div className="space-y-1">
                  <div className="font-bold text-slate-900">Menyetujui :</div>
                  <div className="text-slate-700 font-medium">
                    {signers.menyetujui_jabatan || 'Pejabat Pembuat Komitmen (PPK)'}
                  </div>
                  <div className="font-bold text-slate-800">
                    {signers.menyetujui_instansi || project?.pengawas_teknis || 'DINAS KESEHATAN KAB. MALANG'}
                  </div>

                  {/* Sign Space */}
                  <div className="h-16 flex items-center justify-center">
                    <span className="text-[9px] text-slate-400 italic font-mono">
                      (Tanda Tangan)
                    </span>
                  </div>

                  <div className="font-bold text-slate-900 underline text-[11px]">
                    {signers.menyetujui_nama || project?.pejabat_pembuat_komitmen || 'Faisal Shodiq, SKM'}
                  </div>
                  {(signers.menyetujui_nip || project?.ppk_nip) && (
                    <div className="text-slate-600 font-mono text-[9px]">
                      NIP. {signers.menyetujui_nip || project?.ppk_nip}
                    </div>
                  )}
                </div>

                {/* Column 2: Diperiksa (Direktur Konsultan Pengawas) */}
                <div className="space-y-1">
                  <div className="font-bold text-slate-900">Diperiksa :</div>
                  <div className="text-slate-700 font-medium">
                    {signers.diperiksa_jabatan || 'Direktur'}
                  </div>
                  <div className="font-bold text-slate-800">
                    {signers.diperiksa_instansi || project?.konsultan_pengawas || 'CV. ROYAL CONSULTANT'}
                  </div>

                  {/* Sign Space */}
                  <div className="h-16 flex items-center justify-center">
                    <span className="text-[9px] text-slate-400 italic font-mono">
                      (Tanda Tangan)
                    </span>
                  </div>

                  <div className="font-bold text-slate-900 underline text-[11px]">
                    {signers.diperiksa_nama || project?.signers?.diperiksa_nama || 'Dedi Murdianto'}
                  </div>
                  <div className="text-slate-600 text-[9px]">
                    {signers.diperiksa_subjabatan || 'Direktur'}
                  </div>
                </div>

                {/* Column 3: Diajukan Oleh (Direktur Penyedia Jasa) */}
                <div className="space-y-1">
                  <div className="font-bold text-slate-900">Diajukan Oleh :</div>
                  <div className="text-slate-700 font-medium">
                    {signers.diajukan_jabatan || 'Direktur'}
                  </div>
                  <div className="font-bold text-sky-700">
                    {signers.diajukan_instansi || project?.penyedia_jasa || 'PT. FAIRA YUMN ATMAJAYA'}
                  </div>

                  {/* Sign Space */}
                  <div className="h-16 flex items-center justify-center">
                    <span className="text-[9px] text-slate-400 italic font-mono">
                      (Tanda Tangan &amp; Cap)
                    </span>
                  </div>

                  <div className="font-bold text-slate-900 underline text-[11px]">
                    {signers.diajukan_nama || project?.signers?.diajukan_nama || 'Handrian Putra A.'}
                  </div>
                  <div className="text-slate-600 text-[9px]">
                    {signers.diajukan_subjabatan || 'Direktur'}
                  </div>
                </div>
              </div>
            </div>

            {/* Page 2 Bottom Footer */}
            <DocumentFooter pageText="HALAMAN 2 DARI 2" />
          </div>
        </div>
      ) : (
        /* VIEW MODE 2: HIGH DENSITY DARK DASHBOARD */
        <div className="bg-[#111827] rounded-xl border border-slate-800 p-6 space-y-6 text-slate-200 font-mono">
          {/* Header Card */}
          <div className="border-b border-slate-800 pb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <span className="text-sky-400 text-xs font-bold uppercase tracking-wider block">
                NO. URUT: {currentReport.no_urut || '001'} // {currentReport.hari_tanggal}
              </span>
              <h1 className="text-lg font-bold text-slate-100">{currentReport.nama_paket}</h1>
              <p className="text-xs text-slate-400">Kontrak: {currentReport.no_kontrak}</p>
            </div>
            <div className="text-right">
              <span className="px-3 py-1 rounded bg-sky-500/20 text-sky-300 text-xs font-bold">
                {currentReport.nilai_kontrak}
              </span>
            </div>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800">
              <span className="text-slate-500 text-[10px] block">PEKERJAAN SELESAI</span>
              <span className="text-base font-bold text-slate-100">
                {currentReport.pekerjaan?.length || 0} Item
              </span>
            </div>
            <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800">
              <span className="text-slate-500 text-[10px] block">MATERIAL MASUK</span>
              <span className="text-base font-bold text-sky-400">
                {currentReport.mutasi_bahan?.length || 0} Jenis
              </span>
            </div>
            <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800">
              <span className="text-slate-500 text-[10px] block">ALAT BEROPERASI</span>
              <span className="text-base font-bold text-emerald-400">
                {currentReport.peralatan?.length || 0} Unit
              </span>
            </div>
            <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800">
              <span className="text-slate-500 text-[10px] block">FOTO DOKUMENTASI</span>
              <span className="text-base font-bold text-amber-400">
                {currentReport.photos?.length || 0} Foto
              </span>
            </div>
          </div>

          {/* List Pekerjaan */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-sky-400 uppercase">A. Pekerjaan Lapangan</h3>
            <div className="bg-slate-900/80 rounded-lg border border-slate-800 overflow-hidden">
              <table className="w-full text-xs text-left">
                <thead className="bg-slate-950 text-slate-400 border-b border-slate-800">
                  <tr>
                    <th className="p-2 w-10 text-center">No</th>
                    <th className="p-2 w-32">No. MP</th>
                    <th className="p-2">Jenis Pekerjaan</th>
                    <th className="p-2 w-24 text-right">Volume</th>
                    <th className="p-2 w-16 text-center">Sat.</th>
                    <th className="p-2 w-36">Lokasi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {currentReport.pekerjaan?.map((p, i) => {
                    const vol = p.volume !== undefined ? p.volume : splitVolSat(p.vol_sat).volume;
                    const sat = p.satuan !== undefined ? p.satuan : splitVolSat(p.vol_sat).satuan;
                    return (
                      <tr key={i}>
                        <td className="p-2 text-center text-slate-500 font-mono">{i + 1}</td>
                        <td className="p-2 font-mono text-sky-300 text-xs">{p.no_mata_pembayaran || '-'}</td>
                        <td className="p-2 font-bold text-slate-200">{p.jenis_pekerjaan}</td>
                        <td className="p-2 text-right font-mono text-emerald-400">{vol}</td>
                        <td className="p-2 text-center font-mono text-slate-400">{sat}</td>
                        <td className="p-2 text-slate-400">{p.lokasi}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Photos Showcase */}
          <div className="space-y-2">
            <h3 className="text-xs font-bold text-sky-400 uppercase">H. Foto Dokumentasi</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {currentReport.photos?.map((ph, idx) => (
                <div
                  key={idx}
                  className="rounded-lg overflow-hidden border border-slate-800 bg-slate-900"
                >
                  <img
                    src={ph.photo_path}
                    alt={ph.caption}
                    className="w-full h-32 object-cover"
                  />
                  <div className="p-2 text-[10px] text-slate-300 truncate">
                    {ph.caption}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
