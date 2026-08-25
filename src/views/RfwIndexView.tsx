import React, { useState } from 'react';
import {
  FileText,
  Plus,
  Search,
  Printer,
  Edit2,
  Trash2,
  CheckCircle2,
  Download,
  Calendar,
  Building,
  Layers,
  Sparkles,
} from 'lucide-react';
import { RequestForWork } from '../types';
import { exportRfwPdf } from '../utils/exportRfwPdf';
import { exportRfwDocx } from '../utils/exportRfwDocx';

interface RfwIndexViewProps {
  rfws: RequestForWork[];
  onDeleteRfw: (id: string) => void;
  navigate: (route: string, id?: string) => void;
}

export const RfwIndexView: React.FC<RfwIndexViewProps> = ({
  rfws,
  onDeleteRfw,
  navigate,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredRfws = rfws.filter((r) => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;
    return (
      (r.no_request || '').toLowerCase().includes(term) ||
      (r.nama_kontrak || '').toLowerCase().includes(term) ||
      (r.no_kontrak || '').toLowerCase().includes(term) ||
      (r.lokasi_item_pekerjaan || '').toLowerCase().includes(term) ||
      (r.lokasi_pekerjaan || '').toLowerCase().includes(term) ||
      (r.kontraktor_pelaksana || '').toLowerCase().includes(term) ||
      (r.tgl_request || '').toLowerCase().includes(term) ||
      (r.items_pekerjaan || []).some((it) =>
        (it.item_pekerjaan || '').toLowerCase().includes(term)
      )
    );
  });

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#111827] p-4 rounded-xl border border-slate-800 shadow-md">
        <div>
          <h1 className="text-base font-bold text-slate-100 font-mono flex items-center gap-2">
            <FileText className="w-5 h-5 text-sky-400" />
            <span>REQUEST FOR WORK (RFW)</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono">
              PT. FAIRA YUMN ATMAJAYA
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Dokumen Permohonan Pengajuan Memulai Pekerjaan Konstruksi (Sebelum Pekerjaan Dilaksanakan)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('rfw.create')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold shadow-lg shadow-sky-950 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>BUAT RFW BARU</span>
          </button>
        </div>
      </div>

      {/* Search & Filter */}
      <div className="flex items-center justify-between gap-3 bg-[#111827] p-3 rounded-xl border border-slate-800">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari no. request, judul/no. kontrak, lokasi, item pekerjaan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:border-sky-500 outline-none font-mono"
          />
        </div>
        <div className="text-xs font-mono text-slate-400">
          Total: <span className="text-sky-400 font-bold">{filteredRfws.length}</span> Dokumen RFW
        </div>
      </div>

      {/* List Grid */}
      {filteredRfws.length === 0 ? (
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-12 text-center text-slate-400 space-y-3">
          <FileText className="w-12 h-12 mx-auto text-slate-600" />
          <p className="text-sm font-mono">Belum ada dokumen Request For Work.</p>
          <button
            onClick={() => navigate('rfw.create')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Dokumen RFW Pertama</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3">
          {filteredRfws.map((rfw) => (
            <div
              key={rfw.id}
              className="bg-[#111827] border border-slate-800 hover:border-slate-700 rounded-xl p-4 transition-all shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4 group"
            >
              <div className="space-y-1.5 flex-1 cursor-pointer" onClick={() => navigate('rfw.show', rfw.id)}>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold text-sky-400 font-mono bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                    {rfw.no_request}
                  </span>
                  <span className="text-xs text-slate-400 flex items-center gap-1 font-mono">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>Req: {rfw.tgl_request}</span>
                  </span>
                  <span className="text-xs text-emerald-400 font-mono font-bold flex items-center gap-1 bg-emerald-500/10 px-2 py-0.5 rounded">
                    <span>Mulai: {rfw.tgl_mulai_item}</span>
                  </span>
                </div>

                <h3 className="text-sm font-bold text-slate-100 group-hover:text-sky-300 transition-colors">
                  {rfw.nama_kontrak}
                </h3>

                <div className="flex flex-wrap items-center gap-y-1 gap-x-4 text-xs text-slate-400">
                  <span>
                    Lokasi: <span className="text-slate-300">{rfw.lokasi_item_pekerjaan || rfw.lokasi_pekerjaan}</span>
                  </span>
                  <span>
                    Item: <span className="text-sky-300 font-mono font-semibold">{rfw.items_pekerjaan?.length || 0} item</span>
                  </span>
                  <span>
                    Tenaga: <span className="text-emerald-300 font-mono font-semibold">{rfw.tenaga_kerja?.length || 0} staf</span>
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                <button
                  onClick={() => navigate('rfw.show', rfw.id)}
                  className="px-3 py-1.5 rounded-lg bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/30 text-xs font-mono font-bold transition-all cursor-pointer"
                  title="Buka Dokumen Resmi"
                >
                  Buka Form RFW
                </button>

                <button
                  onClick={() => exportRfwPdf(rfw)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-rose-400 hover:text-rose-300 border border-slate-700 text-xs font-mono transition-all cursor-pointer"
                  title="Download PDF"
                >
                  <Download className="w-4 h-4" />
                </button>

                <button
                  onClick={() => navigate('rfw.edit', rfw.id)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-mono transition-all cursor-pointer"
                  title="Edit Dokumen"
                >
                  <Edit2 className="w-4 h-4" />
                </button>

                <button
                  onClick={() => {
                    if (confirm(`Hapus dokumen Request For Work "${rfw.no_request}"?`)) {
                      onDeleteRfw(rfw.id);
                    }
                  }}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/40 text-slate-500 hover:text-rose-400 border border-slate-700 text-xs font-mono transition-all cursor-pointer"
                  title="Hapus"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
