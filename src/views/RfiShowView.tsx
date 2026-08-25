import React from 'react';
import {
  ArrowLeft,
  Printer,
  Edit2,
  HelpCircle,
  Building,
  CheckCircle2,
  Clock,
  MessageSquare,
  FileText,
  AlertCircle,
  Sparkles,
  Download,
} from 'lucide-react';
import { RequestForInformation, CompanySettings } from '../types';

interface RfiShowViewProps {
  rfi: RequestForInformation;
  companySettings?: CompanySettings;
  navigate: (route: string, id?: string) => void;
}

export const RfiShowView: React.FC<RfiShowViewProps> = ({
  rfi,
  companySettings,
  navigate,
}) => {
  const handlePrint = () => {
    window.print();
  };

  const statusBadgeColor =
    rfi.status === 'DIJAWAB' || rfi.status === 'DISETUJUI'
      ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
      : rfi.status === 'DIPERIKSA'
      ? 'bg-sky-500/20 text-sky-400 border-sky-500/30'
      : 'bg-amber-500/20 text-amber-400 border-amber-500/30';

  return (
    <div className="space-y-4 max-w-4xl mx-auto pb-12">
      {/* Top Action Bar (Hidden on Print) */}
      <div className="print:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#111827] p-4 rounded-xl border border-slate-800 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('rfi.index')}
            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-sm font-bold text-slate-100 font-mono flex items-center gap-2">
              <HelpCircle className="w-4 h-4 text-amber-400" />
              <span>DOKUMEN RFI: {rfi.nomor_rfi}</span>
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Formulir Permintaan Informasi & Clarification Gambar Teknis
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('rfi.create', rfi.id)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 text-xs font-mono font-semibold transition-all cursor-pointer"
          >
            <Edit2 className="w-3.5 h-3.5" />
            <span>Edit / Jawab</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold shadow-lg shadow-sky-950 transition-all cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>CETAK DOKUMEN (PDF)</span>
          </button>
        </div>
      </div>

      {/* RFI PRINTABLE CONTAINER */}
      <div className="bg-white text-slate-900 p-6 sm:p-8 rounded-xl shadow-xl border border-slate-300 font-sans print:p-0 print:border-none print:shadow-none print:bg-transparent">
        {/* Header Kop Surat Print */}
        <div className="border-b-2 border-slate-900 pb-4 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <img
              src="/logo.jpg"
              alt="Logo Perusahaan"
              className="w-14 h-14 object-contain"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div>
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                {companySettings?.nama_perusahaan || 'PT. FAIRA YUMN ATMAJAYA'}
              </h2>
              <p className="text-[10px] text-slate-600 leading-tight">
                {companySettings?.alamat || 'Jl. Raya Karangploso No. 45, Kab. Malang - Jawa Timur'}
              </p>
              <p className="text-[10px] text-slate-600">
                Email: {companySettings?.email || 'info@fairayumn.co.id'} | Telp: {companySettings?.telepon || '(0341) 789012'}
              </p>
            </div>
          </div>

          <div className="text-right">
            <div className="inline-block border-2 border-slate-900 px-3 py-1 text-center">
              <span className="block text-[11px] font-bold font-mono uppercase tracking-widest text-slate-900">
                FORM RFI
              </span>
              <span className="block text-[9px] font-mono text-slate-600">REQ. FOR INFORMATION</span>
            </div>
          </div>
        </div>

        {/* Title & Document Status */}
        <div className="text-center my-4">
          <h1 className="text-base font-extrabold uppercase font-mono tracking-wider underline text-slate-900">
            PERMINTAAN INFORMASI / CLARIFICATION (RFI)
          </h1>
          <p className="text-xs font-mono font-bold text-slate-700 mt-0.5">
            NO: {rfi.nomor_rfi}
          </p>
        </div>

        {/* Document Metadata Table */}
        <table className="w-full text-xs border-collapse border border-slate-800 mb-4">
          <tbody>
            <tr>
              <td className="border border-slate-800 bg-slate-100 p-2 font-bold w-1/4">Nama Pekerjaan/Proyek</td>
              <td className="border border-slate-800 p-2 font-semibold" colSpan={3}>
                {rfi.nama_proyek}
              </td>
            </tr>
            <tr>
              <td className="border border-slate-800 bg-slate-100 p-2 font-bold">Nomor Kontrak</td>
              <td className="border border-slate-800 p-2 font-mono">{rfi.no_kontrak}</td>
              <td className="border border-slate-800 bg-slate-100 p-2 font-bold w-1/5">Tanggal Pengajuan</td>
              <td className="border border-slate-800 p-2 font-mono">{rfi.tanggal_pengajuan}</td>
            </tr>
            <tr>
              <td className="border border-slate-800 bg-slate-100 p-2 font-bold">Disampaikan Kepada</td>
              <td className="border border-slate-800 p-2">{rfi.disampaikan_kepada}</td>
              <td className="border border-slate-800 bg-slate-100 p-2 font-bold">Target Jawaban</td>
              <td className="border border-slate-800 p-2 font-mono">{rfi.tanggal_target_jawaban || '-'}</td>
            </tr>
            <tr>
              <td className="border border-slate-800 bg-slate-100 p-2 font-bold">Dari (Kontraktor)</td>
              <td className="border border-slate-800 p-2">{rfi.dari_kontraktor}</td>
              <td className="border border-slate-800 bg-slate-100 p-2 font-bold">Lokasi / Grid</td>
              <td className="border border-slate-800 p-2 font-semibold">{rfi.lokasi_pekerjaan}</td>
            </tr>
            <tr>
              <td className="border border-slate-800 bg-slate-100 p-2 font-bold">Gambar Referensi</td>
              <td className="border border-slate-800 p-2 font-mono" colSpan={3}>
                {rfi.nomor_gambar_referensi || '-'}
                {rfi.spesifikasi_referensi && (
                  <span className="block text-[11px] text-slate-600 font-sans mt-0.5">
                    Spesifikasi: {rfi.spesifikasi_referensi}
                  </span>
                )}
              </td>
            </tr>
          </tbody>
        </table>

        {/* Section A: Permintaan Informasi Kontraktor */}
        <div className="border border-slate-800 rounded mb-4 overflow-hidden">
          <div className="bg-slate-200 p-2 font-bold text-xs uppercase border-b border-slate-800 flex items-center justify-between">
            <span>A. URAIAN KENDALA / PERTANYAAN CLARIFICATION KONTRAKTOR</span>
            <span className="text-[10px] font-mono font-normal">DIISI OLEH KONTRAKTOR</span>
          </div>
          <div className="p-3 space-y-3 text-xs">
            <div>
              <p className="font-bold text-slate-900">Judul Masalah / Topik:</p>
              <p className="text-slate-800 font-semibold bg-slate-50 p-1.5 border border-slate-300 rounded mt-0.5">
                {rfi.judul_permasalahan}
              </p>
            </div>

            <div>
              <p className="font-bold text-slate-900">Uraian Permasalahan Gambar / Lapangan:</p>
              <p className="text-slate-800 whitespace-pre-wrap leading-relaxed mt-0.5">
                {rfi.uraian_permasalahan}
              </p>
            </div>

            {rfi.usulan_solusi_kontraktor && (
              <div className="border-t border-slate-300 pt-2">
                <p className="font-bold text-slate-900">Usulan Solusi / Rekomendasi Kontraktor:</p>
                <p className="text-slate-700 italic bg-amber-50 p-2 border border-amber-200 rounded mt-0.5">
                  {rfi.usulan_solusi_kontraktor}
                </p>
              </div>
            )}

            {rfi.lampiran_foto_url && (
              <div className="border-t border-slate-300 pt-2">
                <p className="font-bold text-slate-900 mb-1">Lampiran Sketsa / Foto Lapangan:</p>
                <div className="max-w-md max-h-56 overflow-hidden rounded border border-slate-300 bg-slate-100 p-1">
                  <img
                    src={rfi.lampiran_foto_url}
                    alt="Lampiran RFI"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Section B: Tanggapan / Instruksi Konsultan Pengawas */}
        <div className="border border-slate-800 rounded mb-6 overflow-hidden">
          <div className="bg-emerald-100 text-emerald-900 p-2 font-bold text-xs uppercase border-b border-slate-800 flex items-center justify-between">
            <span>B. TANGGAPAN / INSTRUKSI TEKNIS KONSULTAN PENGAWAS</span>
            <span className="text-[10px] font-mono font-normal">DIISI OLEH KONSULTAN PENGAWAS</span>
          </div>
          <div className="p-3 space-y-3 text-xs">
            {rfi.tanggapan_konsultan ? (
              <>
                <div>
                  <p className="font-bold text-slate-900">Instruksi & Jawaban Clarification:</p>
                  <p className="text-slate-900 whitespace-pre-wrap font-mono leading-relaxed bg-emerald-50/60 p-2.5 border border-emerald-300 rounded mt-0.5">
                    {rfi.tanggapan_konsultan}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 pt-1 border-t border-slate-300 text-[11px] font-mono">
                  <div>
                    <span className="font-bold text-slate-700">Tgl Tanggapan:</span>{' '}
                    <span>{rfi.tanggal_tanggapan || rfi.tanggal_pengajuan}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700">Dampak Biaya:</span>{' '}
                    <span className="font-bold text-emerald-700">{rfi.dampak_biaya || 'TIDAK ADA'}</span>
                  </div>
                  <div>
                    <span className="font-bold text-slate-700">Dampak Waktu:</span>{' '}
                    <span className="font-bold text-emerald-700">{rfi.dampak_waktu || 'TIDAK ADA'}</span>
                  </div>
                </div>
              </>
            ) : (
              <div className="py-4 text-center text-slate-500 italic">
                - Belum ada tanggapan tertulis dari Konsultan Pengawas -
              </div>
            )}
          </div>
        </div>

        {/* Section C: Tanda Tangan 3 Kolom Resmi */}
        <div className="grid grid-cols-3 gap-2 text-center text-xs font-sans mt-8 pt-4 border-t border-slate-300 page-break-inside-avoid">
          <div>
            <p className="text-[10px] font-bold uppercase text-slate-600">DIAJUKAN OLEH:</p>
            <p className="font-bold text-slate-900 mt-0.5">KONTRAKTOR PELAKSANA</p>
            <p className="text-[10px] text-slate-600">{rfi.dari_kontraktor}</p>
            <div className="h-16 flex items-center justify-center">
              <span className="text-[10px] text-slate-400 italic">(Tanda Tangan)</span>
            </div>
            <p className="font-bold text-slate-900 underline">{rfi.diajukan_nama || 'HANDRIAN PUTRA A.'}</p>
            <p className="text-[10px] text-slate-600">{rfi.diajukan_jabatan || 'Pelaksana Lapangan'}</p>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase text-slate-600">DIPERIKSA / DIJAWAB OLEH:</p>
            <p className="font-bold text-slate-900 mt-0.5">KONSULTAN PENGAWAS</p>
            <p className="text-[10px] text-slate-600">{rfi.disampaikan_kepada}</p>
            <div className="h-16 flex items-center justify-center">
              <span className="text-[10px] text-slate-400 italic">(Tanda Tangan)</span>
            </div>
            <p className="font-bold text-slate-900 underline">{rfi.diperiksa_nama || 'DEDI MURDIANTO'}</p>
            <p className="text-[10px] text-slate-600">{rfi.diperiksa_jabatan || 'Inspector / Site Engineer'}</p>
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase text-slate-600">MENYETUJUI / MENGETAHUI:</p>
            <p className="font-bold text-slate-900 mt-0.5">PEJABAT PEMBUAT KOMITMEN (PPK)</p>
            <p className="text-[10px] text-slate-600 font-mono">DINAS KESEHATAN KAB. MALANG</p>
            <div className="h-16 flex items-center justify-center">
              <span className="text-[10px] text-slate-400 italic">(Tanda Tangan)</span>
            </div>
            <p className="font-bold text-slate-900 underline">{rfi.menyetujui_nama || 'FAISAL SHODIQ, SKM'}</p>
            <p className="text-[10px] text-slate-600">{rfi.menyetujui_jabatan || 'PPKOM Dinas Kesehatan'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};
