import React, { useState } from 'react';
import {
  FileCheck2,
  Search,
  Plus,
  Eye,
  Trash2,
  Calendar,
  Building,
} from 'lucide-react';
import { BapDocument } from '../types';
import { exportBapDocx } from '../utils/exportDocx';

interface BapIndexViewProps {
  baps: BapDocument[];
  navigate: (route: string, id?: string) => void;
  onDeleteBap: (id: string) => void;
}

export const BapIndexView: React.FC<BapIndexViewProps> = ({
  baps,
  navigate,
  onDeleteBap,
}) => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const itemsPerPage = 8;

  const filtered = baps.filter((b) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      b.nomor_bap.toLowerCase().includes(q) ||
      b.nomor_surat_permohonan.toLowerCase().includes(q) ||
      b.nama_pekerjaan?.toLowerCase().includes(q)
    );
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginated = filtered.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const handleDelete = (bap: BapDocument) => {
    if (confirm(`Hapus BAP Nomor "${bap.nomor_bap}"?`)) {
      onDeleteBap(bap.id);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111827] p-4 rounded-xl border border-slate-800 shadow-md">
        <div>
          <h2 className="text-sm font-mono font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-sky-400" />
            <span>RIWAYAT BERITA ACARA PEMERIKSAAN (BAP)</span>
          </h2>
          <p className="text-[11px] text-slate-400 font-mono mt-0.5">
            Daftar seluruh dokumen BAP resmi pekerjaan Managed Service &amp; Instalasi
          </p>
        </div>
        <button
          onClick={() => navigate('bap.create')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold uppercase shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>+ BUAT BAP BARU</span>
        </button>
      </div>

      {/* Table Card */}
      <div className="bg-[#111827] rounded-xl border border-slate-800 shadow-md overflow-hidden">
        {/* Search */}
        <div className="p-3 bg-slate-950/60 border-b border-slate-800 flex items-center gap-2.5">
          <div className="flex-1 max-w-md relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Cari nomor BAP atau surat permohonan..."
              className="w-full pl-8 pr-3 py-1.5 bg-slate-900 border border-slate-700/80 rounded-lg text-xs font-mono text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500"
            />
          </div>
        </div>

        {/* Table Content */}
        {paginated.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/80 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                  <th className="py-2.5 px-3 w-12 text-center">NO</th>
                  <th className="py-2.5 px-4">NOMOR BAP</th>
                  <th className="py-2.5 px-4">TANGGAL BAP</th>
                  <th className="py-2.5 px-4">NO. SURAT PERMOHONAN</th>
                  <th className="py-2.5 px-4">TIMESTAMP</th>
                  <th className="py-2.5 px-4 text-center w-32">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs text-slate-300 font-mono">
                {paginated.map((bap, idx) => (
                  <tr
                    key={bap.id}
                    className="hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-2.5 px-3 text-center font-bold text-slate-500">
                      {(page - 1) * itemsPerPage + idx + 1}
                    </td>
                    <td className="py-2.5 px-4">
                      <div className="font-bold text-sky-400 text-xs font-mono">
                        {bap.nomor_bap}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate max-w-xs font-sans">
                        {bap.nama_pekerjaan}
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-slate-300 text-[11px]">
                      {new Date(bap.tanggal_bap).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                      })}
                    </td>
                    <td className="py-2.5 px-4 text-slate-400 font-mono text-[11px]">
                      {bap.nomor_surat_permohonan}
                    </td>
                    <td className="py-2.5 px-4 text-slate-400 text-[11px]">
                      <div>
                        {new Date(bap.created_at).toLocaleDateString('id-ID', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {new Date(bap.created_at).toLocaleTimeString('id-ID', {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}{' '}
                        WIB
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => navigate('bap.show', bap.id)}
                          className="p-1.5 rounded border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-sky-400 transition-colors"
                          title="Preview BAP"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => exportBapDocx(bap)}
                          className="p-1.5 rounded border border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 font-mono font-bold text-[10px] w-7 h-7 flex items-center justify-center transition-colors"
                          title="Download Word (.docx)"
                        >
                          W
                        </button>
                        <button
                          onClick={() => handleDelete(bap)}
                          className="p-1.5 rounded border border-slate-700 bg-slate-900 hover:bg-rose-500/20 hover:border-rose-500/40 text-slate-500 hover:text-rose-400 transition-colors"
                          title="Hapus"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 px-4">
            <div className="w-10 h-10 rounded-lg bg-slate-800 text-slate-500 flex items-center justify-center mx-auto mb-2">
              <FileCheck2 className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-mono font-bold text-slate-300 uppercase">
              NO BAP ENTRIES FOUND
            </h4>
            <p className="text-[11px] text-slate-500 mt-0.5 font-mono">
              Klik tombol + Buat BAP Baru untuk menambahkan Berita Acara Pemeriksaan.
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="p-3 border-t border-slate-800 flex items-center justify-center gap-1.5 bg-slate-950/40">
            <button
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              className="px-2.5 py-1 rounded border border-slate-700 text-[11px] font-mono text-slate-400 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-800"
            >
              PREV
            </button>
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                onClick={() => setPage(num)}
                className={`w-7 h-7 rounded text-[11px] font-mono font-bold transition-all ${
                  page === num
                    ? 'bg-sky-600 text-white shadow-xs'
                    : 'text-slate-400 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                {num}
              </button>
            ))}
            <button
              disabled={page === totalPages}
              onClick={() => setPage((p) => Math.min(p + 1, totalPages))}
              className="px-2.5 py-1 rounded border border-slate-700 text-[11px] font-mono text-slate-400 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-slate-800"
            >
              NEXT
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
