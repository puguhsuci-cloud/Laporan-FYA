import React, { useState } from 'react';
import {
  Activity,
  Search,
  Plus,
  Eye,
  Trash2,
  Calendar,
  Layers,
} from 'lucide-react';
import { UtilizationReport } from '../types';
import { exportUtilizationExcel } from '../utils/exportExcel';

interface UtilizationIndexViewProps {
  utilizations: UtilizationReport[];
  navigate: (route: string, id?: string) => void;
  onDeleteUtilization: (id: string) => void;
}

export const UtilizationIndexView: React.FC<UtilizationIndexViewProps> = ({
  utilizations,
  navigate,
  onDeleteUtilization,
}) => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const itemsPerPage = 8;

  const filtered = utilizations.filter((u) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      u.judul.toLowerCase().includes(q) ||
      u.sections.some((s) => s.nama_section.toLowerCase().includes(q))
    );
  });

  const totalPages = Math.ceil(filtered.length / itemsPerPage) || 1;
  const paginated = filtered.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const handleDelete = (report: UtilizationReport) => {
    if (confirm(`Hapus laporan utilisasi "${report.judul}"?`)) {
      onDeleteUtilization(report.id);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111827] p-4 rounded-xl border border-slate-800 shadow-md">
        <div>
          <h2 className="text-sm font-mono font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
            <Activity className="w-4 h-4 text-amber-400" />
            <span>RIWAYAT UTILIZATION REPORT</span>
          </h2>
          <p className="text-[11px] text-slate-400 font-mono mt-0.5">
            Daftar laporan performa utilisasi trafik bandwidth bulanan
          </p>
        </div>
        <button
          onClick={() => navigate('utilization.create')}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-mono font-bold uppercase shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>+ BUAT REPORT BARU</span>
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
              placeholder="Cari judul laporan atau section..."
              className="w-full pl-8 pr-3 py-1.5 bg-slate-900 border border-slate-700/80 rounded-lg text-xs font-mono text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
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
                  <th className="py-2.5 px-4">JUDUL LAPORAN</th>
                  <th className="py-2.5 px-4">PERIODE</th>
                  <th className="py-2.5 px-4">SECTION / GRAPH</th>
                  <th className="py-2.5 px-4">TIMESTAMP</th>
                  <th className="py-2.5 px-4 text-center w-32">ACTIONS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs text-slate-300 font-mono">
                {paginated.map((report, idx) => (
                  <tr
                    key={report.id}
                    className="hover:bg-slate-800/40 transition-colors"
                  >
                    <td className="py-2.5 px-3 text-center font-bold text-slate-500">
                      {(page - 1) * itemsPerPage + idx + 1}
                    </td>
                    <td className="py-2.5 px-4">
                      <div className="font-bold text-slate-200 text-xs">
                        {report.judul}
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-slate-300 text-[11px]">
                      {new Date(report.periode_mulai).toLocaleDateString(
                        'id-ID',
                        {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        }
                      )}{' '}
                      -{' '}
                      {new Date(report.periode_selesai).toLocaleDateString(
                        'id-ID',
                        {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        }
                      )}
                    </td>
                    <td className="py-2.5 px-4 text-slate-400">
                      <div className="flex items-center gap-1.5">
                        <Layers className="w-3.5 h-3.5 text-amber-400/80" />
                        <span className="text-[11px]">{report.sections.length} Section</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-slate-400 text-[11px]">
                      <div>
                        {new Date(report.created_at).toLocaleDateString(
                          'id-ID',
                          {
                            day: 'numeric',
                            month: 'short',
                            year: 'numeric',
                          }
                        )}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        {new Date(report.created_at).toLocaleTimeString(
                          'id-ID',
                          {
                            hour: '2-digit',
                            minute: '2-digit',
                          }
                        )}{' '}
                        WIB
                      </div>
                    </td>
                    <td className="py-2.5 px-4 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() =>
                            navigate('utilization.show', report.id)
                          }
                          className="p-1.5 rounded border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-amber-400 transition-colors"
                          title="Preview Utilization"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => exportUtilizationExcel(report)}
                          className="p-1.5 rounded border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 font-mono font-bold text-[10px] w-7 h-7 flex items-center justify-center transition-colors"
                          title="Download Excel (.xlsx)"
                        >
                          E
                        </button>
                        <button
                          onClick={() => handleDelete(report)}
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
              <Activity className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-mono font-bold text-slate-300 uppercase">
              NO UTILIZATION REPORTS FOUND
            </h4>
            <p className="text-[11px] text-slate-500 mt-0.5 font-mono">
              Klik tombol + Buat Report Baru untuk menambahkan laporan utilisasi trafik.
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
                    ? 'bg-amber-600 text-white shadow-xs'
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
