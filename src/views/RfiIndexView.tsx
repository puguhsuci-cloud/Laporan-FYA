import React, { useState } from 'react';
import {
  HelpCircle,
  Plus,
  Search,
  Printer,
  Edit2,
  Trash2,
  CheckCircle2,
  Clock,
  MessageSquare,
  Building,
  FileText,
  AlertCircle,
  Sparkles,
  Filter,
} from 'lucide-react';
import { RequestForInformation, RfiStatus } from '../types';

interface RfiIndexViewProps {
  rfis: RequestForInformation[];
  onDeleteRfi: (id: string) => void;
  navigate: (route: string, id?: string) => void;
}

export const RfiIndexView: React.FC<RfiIndexViewProps> = ({
  rfis,
  onDeleteRfi,
  navigate,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filteredRfis = rfis.filter((r) => {
    const term = searchTerm.toLowerCase().trim();
    const matchSearch =
      !term ||
      (r.nomor_rfi || '').toLowerCase().includes(term) ||
      (r.judul_permasalahan || '').toLowerCase().includes(term) ||
      (r.nama_proyek || '').toLowerCase().includes(term) ||
      (r.no_kontrak || '').toLowerCase().includes(term) ||
      (r.lokasi_pekerjaan || '').toLowerCase().includes(term) ||
      (r.nomor_gambar_referensi || '').toLowerCase().includes(term) ||
      (r.uraian_permasalahan || '').toLowerCase().includes(term);

    const matchStatus = statusFilter === 'ALL' || r.status === statusFilter;

    return matchSearch && matchStatus;
  });

  const getStatusBadge = (status: RfiStatus) => {
    switch (status) {
      case 'DIAJUKAN':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
            <Clock className="w-3 h-3 animate-pulse text-amber-400" />
            <span>DIAJUKAN</span>
          </span>
        );
      case 'DIPERIKSA':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-sky-500/20 text-sky-300 border border-sky-500/30">
            <Search className="w-3 h-3 text-sky-400" />
            <span>DIPERIKSA KONSULTAN</span>
          </span>
        );
      case 'DIJAWAB':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>DIJAWAB / SOLUSI OK</span>
          </span>
        );
      case 'DISETUJUI':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-purple-500/20 text-purple-300 border border-purple-500/30">
            <Sparkles className="w-3 h-3 text-purple-400" />
            <span>DISETUJUI PPK</span>
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold bg-slate-700 text-slate-300">
            <span>{status}</span>
          </span>
        );
    }
  };

  const totalDiajukan = rfis.filter((r) => r.status === 'DIAJUKAN').length;
  const totalDiperiksa = rfis.filter((r) => r.status === 'DIPERIKSA').length;
  const totalDijawab = rfis.filter((r) => r.status === 'DIJAWAB' || r.status === 'DISETUJUI').length;

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#111827] p-4 rounded-xl border border-slate-800 shadow-md">
        <div>
          <h1 className="text-base font-bold text-slate-100 font-mono flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-amber-400" />
            <span>PERMINTAAN INFORMASI (RFI)</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-mono">
              REQUEST FOR INFORMATION
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Form Klarifikasi Teknis Lapangan (Gambar Kurang Jelas / Bentrokan Desain / Permintaan Solusi)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('rfi.create')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-mono font-bold shadow-lg shadow-amber-950 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ BUAT RFI BARU</span>
          </button>
        </div>
      </div>

      {/* Summary Stat Badges */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        <div className="bg-slate-900/80 p-3 rounded-xl border border-slate-800 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono text-slate-400">Total RFI Terdaftar</p>
            <p className="text-lg font-bold font-mono text-slate-100">{rfis.length} Dokumentasi</p>
          </div>
          <FileText className="w-7 h-7 text-slate-600" />
        </div>

        <div className="bg-amber-950/20 p-3 rounded-xl border border-amber-500/30 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono text-amber-400">Belum Dijawab (Diajukan)</p>
            <p className="text-lg font-bold font-mono text-amber-300">{totalDiajukan} RFI</p>
          </div>
          <Clock className="w-7 h-7 text-amber-400/50" />
        </div>

        <div className="bg-sky-950/20 p-3 rounded-xl border border-sky-500/30 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono text-sky-400">Dalam Pemeriksaan</p>
            <p className="text-lg font-bold font-mono text-sky-300">{totalDiperiksa} RFI</p>
          </div>
          <Search className="w-7 h-7 text-sky-400/50" />
        </div>

        <div className="bg-emerald-950/20 p-3 rounded-xl border border-emerald-500/30 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-mono text-emerald-400">Dijawab & Solusi Selesai</p>
            <p className="text-lg font-bold font-mono text-emerald-300">{totalDijawab} RFI</p>
          </div>
          <CheckCircle2 className="w-7 h-7 text-emerald-400/50" />
        </div>
      </div>

      {/* Search & Filter Controls */}
      <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-center gap-3 justify-between">
        <div className="relative w-full sm:w-96">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari no. RFI, judul masalah, gambar referensi, lokasi..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-950 border border-slate-700 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:border-amber-500 outline-none font-mono"
          />
        </div>

        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-xs text-slate-400 font-mono">Status:</span>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none focus:border-amber-500 font-mono"
          >
            <option value="ALL">Semua Status</option>
            <option value="DIAJUKAN">DIAJUKAN</option>
            <option value="DIPERIKSA">DIPERIKSA</option>
            <option value="DIJAWAB">DIJAWAB</option>
            <option value="DISETUJUI">DISETUJUI</option>
          </select>
        </div>
      </div>

      {/* RFI Items List / Table */}
      {filteredRfis.length === 0 ? (
        <div className="bg-slate-900/60 rounded-xl border border-slate-800 p-8 text-center space-y-3">
          <AlertCircle className="w-10 h-10 text-slate-500 mx-auto" />
          <p className="text-sm font-semibold text-slate-300">Belum Ada Dokumen Permintaan Informasi (RFI)</p>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            Klik tombol "+ BUAT RFI BARU" di atas jika terdapat kendala gambar kerja atau perbedaan elevasi/desain di lokasi pekerjaan.
          </p>
          <button
            onClick={() => navigate('rfi.create')}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-amber-600 text-white text-xs font-mono font-bold hover:bg-amber-500 transition-all"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Buat RFI Sekarang</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredRfis.map((rfi) => (
            <div
              key={rfi.id}
              className="bg-slate-900/90 rounded-xl border border-slate-800 hover:border-slate-700 transition-all p-4 space-y-3"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-mono text-xs font-bold text-amber-400 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-500/30">
                      {rfi.nomor_rfi}
                    </span>
                    {getStatusBadge(rfi.status)}
                    <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                      <Clock className="w-3 h-3 text-slate-500" />
                      Tgl Pengajuan: {rfi.tanggal_pengajuan}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>{rfi.judul_permasalahan}</span>
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => navigate('rfi.show', rfi.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/30 text-xs font-mono font-semibold transition-all cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    <span>Lihat & Cetak</span>
                  </button>
                  <button
                    onClick={() => navigate('rfi.create', rfi.id)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 text-xs font-mono font-semibold transition-all cursor-pointer"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                    <span>Edit / Tanggapi</span>
                  </button>
                  <button
                    onClick={() => {
                      if (confirm(`Hapus dokumen RFI ${rfi.nomor_rfi}?`)) {
                        onDeleteRfi(rfi.id);
                      }
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition-all cursor-pointer"
                    title="Hapus RFI"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* RFI Content Summary */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs bg-slate-950/60 p-3 rounded-lg border border-slate-800/80">
                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Proyek & Lokasi Pekerjaan</p>
                  <p className="font-semibold text-slate-200 mt-0.5 flex items-center gap-1 truncate">
                    <Building className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                    <span>{rfi.nama_proyek}</span>
                  </p>
                  <p className="text-slate-400 text-[11px] mt-0.5">📍 {rfi.lokasi_pekerjaan}</p>
                </div>

                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Gambar & Spesifikasi Referensi</p>
                  <p className="font-mono text-amber-300 mt-0.5 font-semibold">
                    📄 {rfi.nomor_gambar_referensi || '-'}
                  </p>
                  <p className="text-slate-400 text-[11px] mt-0.5 truncate">
                    {rfi.spesifikasi_referensi || '-'}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] font-mono text-slate-500 uppercase">Status Tanggapan Konsultan</p>
                  {rfi.tanggapan_konsultan ? (
                    <div className="mt-0.5 space-y-0.5">
                      <p className="text-emerald-300 text-[11px] line-clamp-2">
                        💬 "{rfi.tanggapan_konsultan}"
                      </p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        Dampak Biaya: <span className="text-slate-200">{rfi.dampak_biaya || 'TIDAK ADA'}</span> | Waktu: <span className="text-slate-200">{rfi.dampak_waktu || 'TIDAK ADA'}</span>
                      </p>
                    </div>
                  ) : (
                    <p className="text-amber-400/80 italic text-[11px] mt-0.5">
                      ⏳ Menunggu jawaban instruksi dari Konsultan Pengawas...
                    </p>
                  )}
                </div>
              </div>

              {/* Uraian Singkat */}
              <div className="text-xs text-slate-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800/60 space-y-1">
                <p className="text-[10px] font-mono text-slate-400 uppercase font-bold">Uraian Permasalahan:</p>
                <p className="text-slate-300 line-clamp-2">{rfi.uraian_permasalahan}</p>
                {rfi.usulan_solusi_kontraktor && (
                  <p className="text-sky-300 text-[11px] pt-1 border-t border-slate-800/80">
                    💡 <span className="font-semibold">Usulan Solusi Kontraktor:</span> {rfi.usulan_solusi_kontraktor}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
