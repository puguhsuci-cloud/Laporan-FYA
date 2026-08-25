import React, { useState } from 'react';
import {
  ArrowLeft,
  Printer,
  Download,
  Edit2,
  FileText,
  Building,
  Calendar,
  CheckCircle2,
  XCircle,
  Clock,
  Layers,
  PackageCheck,
  Tag,
  ShieldCheck,
  FileCheck2,
  Save,
  MessageSquare,
  HardHat,
  Building2,
  Paperclip,
} from 'lucide-react';
import { MaterialApproval, MaterialApprovalStatus, User } from '../types';
import { storage } from '../utils/storage';
import { exportMaterialApprovalPdf } from '../utils/exportMaterialApprovalPdf';
import { exportMaterialApprovalDocx } from '../utils/exportMaterialApprovalDocx';
import { KopSuratHeader } from '../components/KopSuratHeader';
import { DocumentFooter } from '../components/DocumentFooter';
import { PdfAttachmentListCard } from '../components/PdfAttachmentListCard';

interface MaterialApprovalShowViewProps {
  approval: MaterialApproval;
  onUpdateApproval?: (updated: MaterialApproval) => void;
  navigate: (route: string, id?: string) => void;
}

export const MaterialApprovalShowView: React.FC<MaterialApprovalShowViewProps> = ({
  approval,
  onUpdateApproval,
  navigate,
}) => {
  const currentUser: User | null = storage.getUser();
  const [viewMode, setViewMode] = useState<'paper' | 'modern'>('paper');
  const [currentApproval, setCurrentApproval] = useState<MaterialApproval>(approval);
  const [isEditingReview, setIsEditingReview] = useState(false);
  const [tempStatus, setTempStatus] = useState<MaterialApprovalStatus>(approval.status || 'APPROVED');
  const [tempRemark, setTempRemark] = useState(approval.catatan_remark || '');
  const [tempCheckedBy, setTempCheckedBy] = useState({
    struktur: approval.checked_by?.struktur ?? true,
    arsitektur: approval.checked_by?.arsitektur ?? false,
    mekanikal: approval.checked_by?.mekanikal ?? false,
    elektrikal: approval.checked_by?.elektrikal ?? false,
  });

  const project =
    storage.getProjects().find((p) => p.id === currentApproval.project_id) ||
    storage.getProjects().find((p) => p.is_default) ||
    storage.getProjects()[0];

  const canReview =
    currentUser?.role === 'superuser' ||
    currentUser?.role === 'konsultan' ||
    currentUser?.role === 'instansi';

  const handleStatusChange = (newStatus: MaterialApprovalStatus) => {
    const updated = { ...currentApproval, status: newStatus };
    setCurrentApproval(updated);
    if (onUpdateApproval) {
      onUpdateApproval(updated);
    }
  };

  const handleSaveReview = () => {
    const updated: MaterialApproval = {
      ...currentApproval,
      status: tempStatus,
      catatan_remark: tempRemark,
      checked_by: tempCheckedBy,
    };
    setCurrentApproval(updated);
    if (onUpdateApproval) {
      onUpdateApproval(updated);
    }
    setIsEditingReview(false);
    alert('Keputusan status dan Catatan Rekomendasi Persetujuan Material berhasil disimpan!');
  };

  const handlePrint = () => {
    window.print();
  };

  const isApproved = currentApproval.status === 'APPROVED';
  const isApprovedWithNote = currentApproval.status === 'APPROVED_WITH_NOTE';
  const isPending = currentApproval.status === 'PENDING';
  const isRevision = currentApproval.status === 'REVISED_AND_RESUBMITTED';
  const isRejected = currentApproval.status === 'REJECTED';

  const getStatusBadge = (status?: MaterialApprovalStatus) => {
    switch (status) {
      case 'APPROVED':
        return <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-300 font-bold text-[10px]">A. DISETUJUI PENUH (APPROVED)</span>;
      case 'APPROVED_WITH_NOTE':
        return <span className="px-2.5 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-300 font-bold text-[10px]">B. DISETUJUI DENGAN CATATAN</span>;
      case 'REVISED_AND_RESUBMITTED':
        return <span className="px-2.5 py-0.5 rounded bg-amber-100 text-amber-800 border border-amber-300 font-bold text-[10px]">C. REVISI &amp; AJUKAN ULANG</span>;
      case 'REJECTED':
        return <span className="px-2.5 py-0.5 rounded bg-rose-100 text-rose-800 border border-rose-300 font-bold text-[10px]">D. DITOLAK (REJECTED)</span>;
      case 'PENDING':
      default:
        return <span className="px-2.5 py-0.5 rounded bg-slate-100 text-slate-800 border border-slate-300 font-bold text-[10px]">PENDING REVIEW</span>;
    }
  };

  return (
    <div className="space-y-4 max-w-5xl mx-auto pb-12">
      {/* Top Action Bar (hidden on print) */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#111827] p-3 rounded-xl border border-slate-800 shadow-md print:hidden">
        <div className="flex items-center gap-2">
          <button
            onClick={() =>
              navigate(
                currentUser?.role === 'instansi' || currentUser?.role === 'konsultan'
                  ? 'dashboard'
                  : 'material-approval.index'
              )
            }
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all cursor-pointer"
            title="Kembali ke Daftar"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-sm font-bold font-mono text-slate-100 flex items-center gap-2">
              <PackageCheck className="w-4 h-4 text-sky-400" />
              <span>{currentApproval.nomor_approval || 'PERSETUJUAN MATERIAL'}</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-mono">
              Material: <span className="text-sky-300 font-bold">{currentApproval.nama_material}</span>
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
              onClick={() => setViewMode('modern')}
              className={`px-2.5 py-1 rounded-md transition-all cursor-pointer ${
                viewMode === 'modern' ? 'bg-sky-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              Modern View
            </button>
          </div>

          {currentApproval.lampiran_dokumen && currentApproval.lampiran_dokumen.length > 0 && (
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[11px] font-mono font-semibold">
              <Paperclip className="w-3.5 h-3.5" />
              <span>{currentApproval.lampiran_dokumen.length} Lampiran PDF</span>
            </span>
          )}

          {canReview && (
            <button
              onClick={() => setIsEditingReview(!isEditingReview)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-mono font-bold shadow-md shadow-amber-950 transition-all cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>{isEditingReview ? 'Tutup Form Keputusan' : 'Beri Status & Catatan'}</span>
            </button>
          )}

          {(currentUser?.role === 'superuser' || currentUser?.role === 'user') && (
            <button
              onClick={() => navigate('material-approval.edit', currentApproval.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono transition-all cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5" />
              <span>Edit Pengajuan</span>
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
            onClick={() => exportMaterialApprovalPdf(currentApproval)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-mono font-bold shadow-md shadow-rose-950 transition-all cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>PDF</span>
          </button>

          <button
            onClick={() => exportMaterialApprovalDocx(currentApproval)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold shadow-md shadow-sky-950 transition-all cursor-pointer"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Word (.docx)</span>
          </button>
        </div>
      </div>

      {/* Interactive Review & Status Panel for Konsultan / Instansi / Superuser */}
      {canReview && (
        <div className="bg-[#111827] rounded-xl border border-amber-500/40 p-4 font-mono text-xs space-y-3 shadow-lg print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
            <div className="flex items-center gap-2 text-amber-400 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>
                PANEL OTORISASI KEPUTUSAN &amp; CATATAN PENGAWAS / PPKOM (HAK AKSES:{' '}
                {currentUser?.role?.toUpperCase()})
              </span>
            </div>
            <div className="text-[10px] text-slate-400">
              Pengguna Aktif:{' '}
              <strong className="text-slate-200">{currentUser?.name}</strong> (
              {currentUser?.jabatan || currentUser?.role})
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Status Selector */}
            <div>
              <label className="block text-slate-400 mb-1.5 font-bold">
                Keputusan Status Approval Material:
              </label>
              <select
                value={tempStatus}
                onChange={(e) => setTempStatus(e.target.value as MaterialApprovalStatus)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 text-xs font-bold"
              >
                <option value="APPROVED">✓ APPROVED (Disetujui Penuh)</option>
                <option value="APPROVED_WITH_NOTE">ℹ APPROVED WITH NOTE (Disetujui Dengan Catatan)</option>
                <option value="REVISED_AND_RESUBMITTED">↺ REVISED AND RESUBMITTED (Revisi &amp; Diajukan Ulang)</option>
                <option value="REJECTED">✕ REJECTED (Ditolak)</option>
                <option value="PENDING">⏳ PENDING (Menunggu Pemeriksaan)</option>
              </select>

              <div className="mt-2.5">
                <label className="block text-slate-400 mb-1 text-[10px] font-bold">
                  Disiplin Pemeriksaan (Checked By):
                </label>
                <div className="flex flex-wrap gap-3">
                  <label className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tempCheckedBy.struktur}
                      onChange={(e) => setTempCheckedBy({ ...tempCheckedBy, struktur: e.target.checked })}
                      className="rounded border-slate-700 text-sky-500 focus:ring-0"
                    />
                    <span>Struktur</span>
                  </label>
                  <label className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tempCheckedBy.arsitektur}
                      onChange={(e) => setTempCheckedBy({ ...tempCheckedBy, arsitektur: e.target.checked })}
                      className="rounded border-slate-700 text-sky-500 focus:ring-0"
                    />
                    <span>Arsitektur</span>
                  </label>
                  <label className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tempCheckedBy.mekanikal}
                      onChange={(e) => setTempCheckedBy({ ...tempCheckedBy, mekanikal: e.target.checked })}
                      className="rounded border-slate-700 text-sky-500 focus:ring-0"
                    />
                    <span>Mekanikal</span>
                  </label>
                  <label className="flex items-center gap-1.5 text-[11px] text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={tempCheckedBy.elektrikal}
                      onChange={(e) => setTempCheckedBy({ ...tempCheckedBy, elektrikal: e.target.checked })}
                      className="rounded border-slate-700 text-sky-500 focus:ring-0"
                    />
                    <span>Elektrikal</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Remark Textarea */}
            <div>
              <label className="block text-slate-400 mb-1.5 font-bold">
                Catatan / Rekomendasi Konsultan Pengawas &amp; PPKOM:
              </label>
              <textarea
                rows={3}
                value={tempRemark}
                onChange={(e) => setTempRemark(e.target.value)}
                placeholder="Tuliskan catatan teknis, syarat pengujian laboratorium, merk alternatif, atau rekomendasi..."
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 text-xs placeholder:text-slate-600 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
            <button
              onClick={handleSaveReview}
              className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs shadow-md shadow-amber-950 transition-all cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>SIMPAN KEPUTUSAN &amp; CATATAN APPROVAL</span>
            </button>
          </div>
        </div>
      )}

      {/* VIEW MODE 1: OFFICIAL PAPER VIEW (Printable Clean Format) */}
      {viewMode === 'paper' ? (
        <div className="bg-white rounded-xl border border-slate-300 shadow-xl p-8 sm:p-10 font-sans text-[11px] leading-tight print:shadow-none print:border-none print:p-0 print:m-0 print:rounded-none text-slate-900">
          {/* Header Kop Surat & Logo */}
          <KopSuratHeader pageNumberText="LEMBAR PERSETUJUAN MATERIAL" />

          {/* Document Title Header */}
          <div className="text-center my-3 border-y border-slate-400 py-1.5 bg-slate-50">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              PERSETUJUAN MATERIAL (MATERIAL APPROVAL)
            </h2>
            <p className="text-[10px] text-slate-600 font-mono mt-0.5">
              NO: {currentApproval.nomor_approval || '-'}
            </p>
          </div>

          {/* 4-Column Metadata Box */}
          <table className="w-full border-collapse border border-slate-400 mb-4 text-[11px]">
            <tbody>
              <tr className="border-b border-slate-300">
                <td className="w-1/4 p-1.5 font-bold bg-slate-100 border-r border-slate-300">NAMA PROYEK</td>
                <td className="w-1/4 p-1.5 border-r border-slate-300 font-semibold">{currentApproval.nama_proyek || '-'}</td>
                <td className="w-1/4 p-1.5 font-bold bg-slate-100 border-r border-slate-300">TANGGAL PENGAJUAN</td>
                <td className="w-1/4 p-1.5 font-semibold">{currentApproval.tanggal || '-'}</td>
              </tr>
              <tr className="border-b border-slate-300">
                <td className="p-1.5 font-bold bg-slate-100 border-r border-slate-300">NAMA MATERIAL</td>
                <td className="p-1.5 border-r border-slate-300 font-bold text-sky-800">{currentApproval.nama_material || '-'}</td>
                <td className="p-1.5 font-bold bg-slate-100 border-r border-slate-300">STATUS APPROVAL</td>
                <td className="p-1.5 font-bold">
                  {getStatusBadge(currentApproval.status)}
                </td>
              </tr>
              <tr>
                <td className="p-1.5 font-bold bg-slate-100 border-r border-slate-300">LINGKUP PEKERJAAN</td>
                <td className="p-1.5 border-r border-slate-300">{currentApproval.lingkup_pekerjaan || '-'}</td>
                <td className="p-1.5 font-bold bg-slate-100 border-r border-slate-300">LAMPIRAN DOKUMEN</td>
                <td className="p-1.5 font-bold text-slate-800">
                  {currentApproval.no_mata_pembayaran || (currentApproval.lampiran_dokumen && currentApproval.lampiran_dokumen.length > 0 ? `${currentApproval.lampiran_dokumen.length} Berkas PDF Lampiran` : 'Brosur & Dokumen Teknis Terlampir')}
                </td>
              </tr>
            </tbody>
          </table>

          {/* Section A: Spesifikasi & Foto Material Side-by-Side */}
          <div className="border border-slate-400 mb-4">
            <div className="bg-sky-100 font-bold px-2.5 py-1 border-b border-slate-400 text-slate-900 text-[11px] flex items-center justify-between">
              <span>A. SPESIFIKASI &amp; FOTO SAMPEL MATERIAL YANG DIAJUKAN</span>
              {currentApproval.no_mata_pembayaran && (
                <span className="text-sky-800 text-[10px] font-mono">
                  Mata Pembayaran: {currentApproval.no_mata_pembayaran}
                </span>
              )}
            </div>

            <div className="grid grid-cols-12 divide-x divide-slate-400">
              {/* Left Column: Spesifikasi Teknis */}
              <div className="col-span-6 p-3 space-y-2">
                <span className="font-bold text-slate-700 block text-[10px] uppercase">
                  Uraian Spesifikasi Teknis &amp; Merk:
                </span>
                <div className="whitespace-pre-line text-slate-800 text-[11px] leading-relaxed bg-slate-50 p-2.5 rounded border border-slate-200">
                  {currentApproval.spesifikasi_material || 'Tidak ada uraian spesifikasi.'}
                </div>
              </div>

              {/* Right Column: Foto Material */}
              <div className="col-span-6 p-3 flex flex-col items-center justify-center">
                <span className="font-bold text-slate-700 block text-[10px] uppercase mb-2 self-start">
                  Foto Sampel Material:
                </span>
                {currentApproval.foto_material ? (
                  <div className="w-full text-center">
                    <img
                      src={currentApproval.foto_material}
                      alt={currentApproval.nama_material}
                      className="max-h-48 w-full object-contain rounded border border-slate-300 bg-slate-100 p-1"
                    />
                    <p className="text-[9px] text-slate-600 italic mt-1">
                      {currentApproval.foto_keterangan || 'Foto contoh material'}
                    </p>
                  </div>
                ) : (
                  <div className="h-40 w-full flex items-center justify-center bg-slate-100 rounded border border-slate-300 text-slate-400 text-xs">
                    (Tidak ada foto material)
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Section B: Catatan & Rekomendasi Konsultan */}
          <div className="border border-slate-400 mb-4">
            <div className="bg-sky-100 font-bold px-2.5 py-1 border-b border-slate-400 text-slate-900 text-[11px]">
              B. CATATAN / REKOMENDASI KONSULTAN PENGAWAS &amp; DIREKSI
            </div>
            <div className="p-3 text-slate-800 text-[11px] min-h-12 leading-relaxed whitespace-pre-line">
              {currentApproval.catatan_remark || 'Material disetujui untuk digunakan sesuai spesifikasi kontrak.'}
            </div>
          </div>

          {/* Section C: Lembar Persetujuan 3 Pihak (Cleaned - Row Tanggal & PPKOM removed) */}
          <div className="border border-slate-400 mb-4">
            <div className="bg-sky-100 font-bold px-2.5 py-1 border-b border-slate-400 text-slate-900 text-[11px] text-center">
              C. LEMBAR PERSETUJUAN (SIGNATURE SHEET)
            </div>

            <div className="grid grid-cols-3 divide-x divide-slate-400 text-center">
              {/* Kolom Kontraktor */}
              <div className="p-2 flex flex-col justify-between h-32">
                <div>
                  <p className="font-bold text-[10px] text-slate-700 uppercase">DIAJUKAN OLEH:</p>
                  <p className="font-bold text-[10px] text-slate-900">KONTRAKTOR PELAKSANA</p>
                  <p className="text-[9px] text-slate-600">{currentApproval.signers?.diajukan_instansi || currentApproval.kontraktor_perusahaan || project?.penyedia_jasa || 'PT. FAIRA YUMN ATMA JAYA'}</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900 underline text-[11px]">
                    ( {currentApproval.signers?.diajukan_nama || currentApproval.diajukan_kontraktor_nama || project?.signers?.diajukan_nama || 'HANDRIAN PUTRA A.'} )
                  </p>
                  <p className="text-[9px] text-slate-600">{currentApproval.signers?.diajukan_subjabatan || currentApproval.signers?.diajukan_jabatan || currentApproval.diajukan_kontraktor_jabatan || 'Pelaksana Lapangan'}</p>
                </div>
              </div>

              {/* Kolom Konsultan */}
              <div className="p-2 flex flex-col justify-between h-32">
                <div>
                  <p className="font-bold text-[10px] text-slate-700 uppercase">DISETUJUI OLEH:</p>
                  <p className="font-bold text-[10px] text-slate-900">KONSULTAN PENGAWAS</p>
                  <p className="text-[9px] text-slate-600">{currentApproval.signers?.diperiksa_instansi || currentApproval.konsultan_perusahaan || project?.konsultan_pengawas || 'CV. ROYAL CONSULTANT'}</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900 underline text-[11px]">
                    ( {currentApproval.signers?.diperiksa_nama || currentApproval.disetujui_konsultan_nama || project?.signers?.diperiksa_nama || 'DEDI MURDIANTO'} )
                  </p>
                  <p className="text-[9px] text-slate-600">{currentApproval.signers?.diperiksa_subjabatan || currentApproval.signers?.diperiksa_jabatan || currentApproval.disetujui_konsultan_jabatan || 'Inspector'}</p>
                </div>
              </div>

              {/* Kolom PPKOM (Cleaned: Kata PPKOM dihapus, hanya nama & NIP) */}
              <div className="p-2 flex flex-col justify-between h-32">
                <div>
                  <p className="font-bold text-[10px] text-slate-700 uppercase">MENGETAHUI:</p>
                  <p className="font-bold text-[10px] text-slate-900">{currentApproval.signers?.menyetujui_jabatan || 'PEJABAT PEMBUAT KOMITMEN (PPK)'}</p>
                  <p className="text-[9px] text-slate-600">{currentApproval.signers?.menyetujui_instansi || currentApproval.pemkab_instansi || project?.pengawas_teknis || 'DINAS KESEHATAN KAB. MALANG'}</p>
                </div>
                <div>
                  <p className="font-bold text-slate-900 underline text-[11px]">
                    ( {currentApproval.signers?.menyetujui_nama || currentApproval.mengetahui_ppk_nama || project?.pejabat_pembuat_komitmen || 'Faisal Shodiq, SKM'} )
                  </p>
                  {(currentApproval.signers?.menyetujui_nip || currentApproval.mengetahui_ppk_nip || project?.ppk_nip) && (
                    <p className="text-[9px] text-slate-600 font-mono">NIP. {currentApproval.signers?.menyetujui_nip || currentApproval.mengetahui_ppk_nip || project?.ppk_nip}</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Official Footer */}
          <DocumentFooter />

          {/* 6. LAMPIRAN DOKUMEN PDF (Embedded in Paper View) */}
          {currentApproval.lampiran_dokumen && currentApproval.lampiran_dokumen.length > 0 && (
            <div className="print:hidden">
              <PdfAttachmentListCard
                attachments={currentApproval.lampiran_dokumen}
                isPaperView={true}
                title="DOKUMEN LAMPIRAN PENDUKUNG (PDF)"
                subtitle="Brosur, Sertifikat Uji Tarik, Mill Certificate, atau Data Teknis Terlampir"
              />
            </div>
          )}
        </div>
      ) : (
        /* VIEW MODE 2: MODERN INTERACTIVE VIEW */
        <div className="bg-[#111827] rounded-xl border border-slate-800 p-6 space-y-6 shadow-xl">
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
            <div>
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-xs font-bold">
                  {currentApproval.nomor_approval}
                </span>
                <span
                  className={`px-2.5 py-1 rounded font-mono text-xs font-bold uppercase ${
                    isApproved
                      ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                      : isPending
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40'
                      : isRejected
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                      : 'bg-sky-500/20 text-sky-400 border border-sky-500/40'
                  }`}
                >
                  {currentApproval.status || 'APPROVED'}
                </span>
              </div>
              <h2 className="text-xl font-bold font-mono text-slate-100 mt-2">
                {currentApproval.nama_material}
              </h2>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Proyek: {currentApproval.nama_proyek}
              </p>
            </div>

            {/* Status Quick Switch (for authorized roles) */}
            {canReview && (
              <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-lg border border-slate-800">
                <span className="text-[10px] text-slate-400 font-mono px-2">Ubah Status:</span>
                <button
                  onClick={() => handleStatusChange('APPROVED')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-bold transition-all cursor-pointer ${
                    isApproved ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-emerald-400'
                  }`}
                >
                  Approve
                </button>
                <button
                  onClick={() => handleStatusChange('APPROVED_WITH_NOTE')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-bold transition-all cursor-pointer ${
                    isApprovedWithNote ? 'bg-sky-600 text-white' : 'text-slate-400 hover:text-sky-400'
                  }`}
                >
                  Catatan
                </button>
                <button
                  onClick={() => handleStatusChange('REVISED_AND_RESUBMITTED')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-bold transition-all cursor-pointer ${
                    isRevision ? 'bg-amber-600 text-white' : 'text-slate-400 hover:text-amber-400'
                  }`}
                >
                  Revisi
                </button>
                <button
                  onClick={() => handleStatusChange('REJECTED')}
                  className={`px-2.5 py-1 rounded text-xs font-mono font-bold transition-all cursor-pointer ${
                    isRejected ? 'bg-rose-600 text-white' : 'text-slate-400 hover:text-rose-400'
                  }`}
                >
                  Reject
                </button>
              </div>
            )}
          </div>

          {/* Lampiran Dokumen PDF in Dashboard View */}
          {currentApproval.lampiran_dokumen && currentApproval.lampiran_dokumen.length > 0 && (
            <PdfAttachmentListCard
              attachments={currentApproval.lampiran_dokumen}
              isPaperView={false}
              title="Lampiran Dokumen PDF Terlampir"
              subtitle="Brosur, Sertifikat Uji Tarik, Mill Certificate, atau Data Teknis"
            />
          )}

          {/* Grid Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left Box: Specs & Mata Pembayaran */}
            <div className="space-y-4">
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3">
                <h3 className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider flex items-center gap-2">
                  <Tag className="w-4 h-4" />
                  <span>No. Mata Pembayaran &amp; Lingkup</span>
                </h3>
                <div className="space-y-2 text-xs font-mono">
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">No. Mata Pembayaran:</span>
                    <span className="text-sky-300 font-bold">{currentApproval.no_mata_pembayaran || '-'}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Lingkup Pekerjaan:</span>
                    <span className="text-slate-200">{currentApproval.lingkup_pekerjaan || '-'}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-slate-800">
                    <span className="text-slate-400">Tanggal Pengajuan:</span>
                    <span className="text-slate-200">{currentApproval.tanggal}</span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-slate-400">Disiplin / Checked:</span>
                    <span className="text-emerald-400 font-bold">
                      {[
                        currentApproval.checked_by?.struktur ? 'STRUKTUR' : '',
                        currentApproval.checked_by?.arsitektur ? 'ARSITEKTUR' : '',
                        currentApproval.checked_by?.mekanikal ? 'MEKANIKAL' : '',
                        currentApproval.checked_by?.elektrikal ? 'ELEKTRIKAL' : '',
                      ].filter(Boolean).join(', ') || 'STRUKTUR'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <h3 className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider">
                  Uraian Spesifikasi Teknis
                </h3>
                <p className="text-xs text-slate-200 font-mono whitespace-pre-line leading-relaxed">
                  {currentApproval.spesifikasi_material || '-'}
                </p>
              </div>

              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <h3 className="text-xs font-bold text-amber-400 uppercase font-mono tracking-wider flex items-center justify-between">
                  <span>Catatan Konsultan / PPKOM</span>
                  <span className="text-[10px] text-slate-500 font-normal">Official Review</span>
                </h3>
                <p className="text-xs text-slate-200 font-mono whitespace-pre-line leading-relaxed bg-slate-950 p-3 rounded-lg border border-slate-800">
                  {currentApproval.catatan_remark || '-'}
                </p>
              </div>
            </div>

            {/* Right Box: Material Photo & Signatories */}
            <div className="space-y-4">
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-2">
                <h3 className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider">
                  Dokumentasi Foto Sampel Material
                </h3>
                {currentApproval.foto_material ? (
                  <div className="space-y-1 text-center">
                    <img
                      src={currentApproval.foto_material}
                      alt={currentApproval.nama_material}
                      className="w-full h-56 object-cover rounded-lg border border-slate-800"
                    />
                    <p className="text-[10px] text-slate-400 font-mono italic">
                      {currentApproval.foto_keterangan || 'Foto contoh sampel'}
                    </p>
                  </div>
                ) : (
                  <div className="h-48 flex items-center justify-center text-slate-500 font-mono text-xs">
                    Tidak ada foto material
                  </div>
                )}
              </div>

              {/* Signers Info */}
              <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800 space-y-3">
                <h3 className="text-xs font-bold text-emerald-400 uppercase font-mono tracking-wider">
                  Verifikasi Tanda Tangan 3 Pihak
                </h3>
                <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-mono">
                  <div className="bg-slate-950 p-2 rounded border border-slate-800">
                    <span className="text-slate-400 block mb-1">Kontraktor:</span>
                    <p className="text-slate-200 font-bold">{currentApproval.diajukan_kontraktor_nama || 'HANDRIAN PUTRA A.'}</p>
                    <p className="text-slate-500">{currentApproval.diajukan_kontraktor_jabatan || 'Pelaksana Lapangan'}</p>
                  </div>
                  <div className="bg-slate-950 p-2 rounded border border-slate-800">
                    <span className="text-slate-400 block mb-1">Konsultan:</span>
                    <p className="text-slate-200 font-bold">{currentApproval.disetujui_konsultan_nama || 'DEDI MURDIANTO'}</p>
                    <p className="text-slate-500">{currentApproval.disetujui_konsultan_jabatan || 'Inspector'}</p>
                  </div>
                  <div className="bg-slate-950 p-2 rounded border border-slate-800">
                    <span className="text-slate-400 block mb-1">PPKOM:</span>
                    <p className="text-slate-200 font-bold">{currentApproval.mengetahui_ppk_nama || 'Faisal Shodiq, SKM'}</p>
                    <p className="text-slate-500">{currentApproval.mengetahui_ppk_nip ? 'NIP. ' + currentApproval.mengetahui_ppk_nip : ''}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
