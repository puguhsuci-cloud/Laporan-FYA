import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Search,
  Building,
  Calendar,
  Eye,
  Edit2,
  Trash2,
  Download,
  Filter,
  FileSpreadsheet,
} from 'lucide-react';
import { LaporanHarian, ProjectProfile } from '../types';
import { exportLaporanHarianPdf } from '../utils/exportPdf';
import { exportLaporanHarianDocx } from '../utils/exportDocx';

interface LaporanHarianRiwayatViewProps {
  reports: LaporanHarian[];
  projects: ProjectProfile[];
  onDeleteReport: (id: string) => void;
  navigate: (route: string, id?: string) => void;
}

export const LaporanHarianRiwayatView: React.FC<LaporanHarianRiwayatViewProps> = ({
  reports,
  projects,
  onDeleteReport,
  navigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProjectFilter, setSelectedProjectFilter] = useState('ALL');

  const filteredReports = reports.filter((r) => {
    const term = searchQuery.toLowerCase().trim();
    const matchSearch =
      !term ||
      (r.nama_paket || '').toLowerCase().includes(term) ||
      (r.no_kontrak || '').toLowerCase().includes(term) ||
      (r.no_urut || '').toLowerCase().includes(term) ||
      (r.hari_tanggal || '').toLowerCase().includes(term) ||
      (r.konsultan_pengawas || '').toLowerCase().includes(term) ||
      (r.penyedia_jasa || '').toLowerCase().includes(term) ||
      (r.pekerjaan &&
        r.pekerjaan.some((p) =>
          (p.jenis_pekerjaan || '').toLowerCase().includes(term) ||
          (p.lokasi || '').toLowerCase().includes(term)
        ));

    const matchProject =
      selectedProjectFilter === 'ALL' ||
      (r.project_id || 'proj-1') === selectedProjectFilter ||
      r.nama_paket === selectedProjectFilter ||
      projects.find((p) => p.id === selectedProjectFilter)?.nama_proyek === r.nama_paket;

    return matchSearch && matchProject;
  });

  return (
    <div className="space-y-6 font-mono">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md">
        <div>
          <div className="flex items-center gap-2 text-sky-400 text-xs font-bold tracking-wider uppercase mb-1">
            <FileText className="w-4 h-4" />
            <span>SISTEM DOKUMENTASI &amp; PELAPORAN // PT. FAIRA YUMN ATMAJAYA</span>
          </div>
          <h1 className="text-xl font-bold text-slate-100">
            RIWAYAT LAPORAN HARIAN
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Daftar lengkap arsip Laporan Harian lapangan dengan layout standar 2 halaman A4 &amp; 3 kolom tanda tangan.
          </p>
        </div>

        <button
          id="btn-buat-laporan-harian"
          onClick={() => navigate('laporan-harian.create')}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md shadow-sky-950 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>BUAT LAPORAN HARIAN BARU</span>
        </button>
      </div>

      {/* Filter & Search Bar */}
      <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 bg-[#111827] p-4 rounded-xl border border-slate-800">
        <div className="sm:col-span-8 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari berdasarkan judul/nama paket, no. kontrak, no. urut, tanggal, konsultan..."
            className="w-full pl-9 pr-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
          />
        </div>

        <div className="sm:col-span-4 flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-500 shrink-0" />
          <select
            value={selectedProjectFilter}
            onChange={(e) => setSelectedProjectFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
          >
            <option value="ALL">Semua Paket Proyek ({projects.length})</option>
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nama_proyek}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Table Container */}
      <div className="bg-[#111827] rounded-xl border border-slate-800 overflow-hidden shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 text-[11px]">
              <tr>
                <th className="p-3 w-16 text-center">NO. URUT</th>
                <th className="p-3">NAMA PAKET &amp; NO. KONTRAK</th>
                <th className="p-3 w-44">HARI, TANGGAL</th>
                <th className="p-3 w-32 text-center">PEKERJAAN</th>
                <th className="p-3 w-28 text-center">FOTO</th>
                <th className="p-3 w-40 text-center">AKSI</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {filteredReports.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500">
                    Tidak ada data Laporan Harian yang ditemukan.
                  </td>
                </tr>
              ) : (
                filteredReports.map((r) => (
                  <tr key={r.id} className="hover:bg-slate-900/40 transition-colors">
                    <td className="p-3 text-center">
                      <span className="px-2 py-1 rounded bg-sky-500/20 text-sky-300 font-bold font-mono text-xs">
                        #{r.no_urut || '001'}
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="font-bold text-slate-100 text-xs">
                        {r.nama_paket}
                      </div>
                      <div className="text-[10px] text-slate-400">
                        Kontrak: {r.no_kontrak}
                      </div>
                      <div className="text-[10px] text-sky-400 mt-0.5">
                        Konsultan: {r.konsultan_pengawas}
                      </div>
                    </td>
                    <td className="p-3 text-slate-300 text-xs">
                      {r.hari_tanggal}
                    </td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-mono text-[11px]">
                        {r.pekerjaan?.length || 0} Item
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 font-mono text-[11px] font-bold">
                        {r.photos?.length || 0} / 6
                      </span>
                    </td>
                    <td className="p-3 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => navigate('laporan-harian.show', r.id)}
                          className="p-1.5 rounded-lg bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 transition-colors cursor-pointer"
                          title="Lihat & Cetak Laporan"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => navigate('laporan-harian.edit', r.id)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
                          title="Edit Laporan"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => exportLaporanHarianPdf(r)}
                          className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 transition-colors cursor-pointer"
                          title="Download PDF"
                        >
                          <Download className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm(`Hapus Laporan Harian No. ${r.no_urut}?`)) {
                              onDeleteReport(r.id);
                            }
                          }}
                          className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors cursor-pointer"
                          title="Hapus Laporan"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
