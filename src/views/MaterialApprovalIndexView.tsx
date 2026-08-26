import React, { useState } from 'react';
import {
  FileCheck2,
  Plus,
  Search,
  Printer,
  Edit2,
  Trash2,
  CheckCircle2,
  XCircle,
  Clock,
  Download,
  Calendar,
  Building,
  Layers,
  FileText,
  Tag,
  Eye,
  Filter,
  PackageCheck,
} from 'lucide-react';
import { MaterialApproval, ProjectProfile } from '../types';
import { exportMaterialApprovalPdf } from '../utils/exportMaterialApprovalPdf';
import { exportMaterialApprovalDocx } from '../utils/exportMaterialApprovalDocx';

interface MaterialApprovalIndexViewProps {
  approvals: MaterialApproval[];
  projects: ProjectProfile[];
  onDeleteApproval: (id: string) => void;
  navigate: (route: string, id?: string) => void;
}

export const MaterialApprovalIndexView: React.FC<MaterialApprovalIndexViewProps> = ({
  approvals,
  projects,
  onDeleteApproval,
  navigate,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('ALL');
  const [selectedProject, setSelectedProject] = useState<string>('ALL');

  const totalCount = approvals.length;
  const approvedCount = approvals.filter((a) => a.status === 'APPROVED').length;
  const pendingCount = approvals.filter((a) => a.status === 'PENDING').length;
  const rejectedCount = approvals.filter((a) => a.status === 'REJECTED' || a.status === 'REVISION').length;

  const filtered = approvals.filter((item) => {
    const term = searchTerm.toLowerCase().trim();
    const matchesSearch =
      !term ||
      (item.nama_material || '').toLowerCase().includes(term) ||
      (item.nomor_approval || '').toLowerCase().includes(term) ||
      (item.lingkup_pekerjaan || '').toLowerCase().includes(term) ||
      (item.no_mata_pembayaran || '').toLowerCase().includes(term) ||
      (item.spesifikasi_material || '').toLowerCase().includes(term) ||
      (item.nama_proyek || '').toLowerCase().includes(term) ||
      (item.nomor_kontrak || '').toLowerCase().includes(term) ||
      (item.produsen_supplier || '').toLowerCase().includes(term) ||
      (item.merek_type || '').toLowerCase().includes(term);

    const matchesStatus =
      selectedStatus === 'ALL' || item.status === selectedStatus;

    const matchesProject =
      selectedProject === 'ALL' ||
      (item.project_id || 'proj-1') === selectedProject ||
      item.nama_proyek === selectedProject ||
      projects.find((p) => p.id === selectedProject)?.nama_proyek === item.nama_proyek;

    return matchesSearch && matchesStatus && matchesProject;
  });

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#111827] p-4 rounded-xl border border-slate-800 shadow-md">
        <div>
          <h1 className="text-base font-bold text-slate-100 font-mono flex items-center gap-2">
            <PackageCheck className="w-5 h-5 text-sky-400" />
            <span>MATERIAL APPROVAL (PERSETUJUAN MATERIAL)</span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono font-bold">
              PT. FAIRA YUMN ATMAJAYA
            </span>
          </h1>
          <p className="text-xs text-slate-400 mt-0.5">
            Dokumen Persetujuan &amp; Verifikasi Spesifikasi Material Konstruksi 3 Pihak (Kontraktor, Konsultan Pengawas, PPKOM)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate('material-approval.create')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold shadow-lg shadow-sky-950 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>+ AJUKAN MATERIAL BARU</span>
          </button>
        </div>
      </div>

      {/* Stats Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-[#111827] border border-slate-800 p-3.5 rounded-xl shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-slate-400">Total Pengajuan</span>
            <Layers className="w-4 h-4 text-sky-400" />
          </div>
          <p className="text-xl font-bold font-mono text-slate-100 mt-1">{totalCount}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Semua material</p>
        </div>

        <div className="bg-[#111827] border border-slate-800 p-3.5 rounded-xl shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-emerald-400">Disetujui (Approved)</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-xl font-bold font-mono text-emerald-400 mt-1">{approvedCount}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Siap digunakan di site</p>
        </div>

        <div className="bg-[#111827] border border-slate-800 p-3.5 rounded-xl shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-amber-400">Menunggu Review</span>
            <Clock className="w-4 h-4 text-amber-400" />
          </div>
          <p className="text-xl font-bold font-mono text-amber-400 mt-1">{pendingCount}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Proses verifikasi konsultan</p>
        </div>

        <div className="bg-[#111827] border border-slate-800 p-3.5 rounded-xl shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-rose-400">Revisi / Ditolak</span>
            <XCircle className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-xl font-bold font-mono text-rose-400 mt-1">{rejectedCount}</p>
          <p className="text-[10px] text-slate-500 mt-0.5">Perlu perbaikan sampel</p>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-[#111827] p-3 rounded-xl border border-slate-800">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Cari nama material, no. approval, no. kontrak, spesifikasi, supplier..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700/80 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:border-sky-500 outline-none font-mono"
          />
        </div>

        <div className="flex items-center gap-2">
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-slate-900 border border-slate-700/80 rounded-lg px-2.5 py-1.5 text-xs text-slate-200 outline-none font-mono cursor-pointer"
          >
            <option value="ALL">Semua Status</option>
            <option value="APPROVED">APPROVED (Disetujui)</option>
            <option value="PENDING">PENDING (Menunggu)</option>
            <option value="REVISION">REVISION (Revisi)</option>
            <option value="REJECTED">REJECTED (Ditolak)</option>
          </select>

          <div className="text-xs font-mono text-slate-400 whitespace-nowrap hidden md:block">
            Total: <span className="text-sky-400 font-bold">{filtered.length}</span> Dokumen
          </div>
        </div>
      </div>

      {/* Material List Grid */}
      {filtered.length === 0 ? (
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-12 text-center text-slate-400 space-y-3">
          <PackageCheck className="w-12 h-12 mx-auto text-slate-600" />
          <p className="text-sm font-mono">Belum ada data Material Approval yang cocok.</p>
          <button
            onClick={() => navigate('material-approval.create')}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Material Approval Baru</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => {
            const isApproved = item.status === 'APPROVED';
            const isPending = item.status === 'PENDING';
            const isRejected = item.status === 'REJECTED';

            return (
              <div
                key={item.id}
                className="bg-[#111827] rounded-xl border border-slate-800 overflow-hidden shadow-md hover:border-slate-700 transition-all flex flex-col justify-between group"
              >
                {/* Image & Status Banner */}
                <div className="relative bg-slate-950 border-b border-slate-800 h-44 overflow-hidden flex items-center justify-center">
                  {item.foto_material ? (
                    <img
                      src={item.foto_material}
                      alt={item.nama_material}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-slate-600">
                      <PackageCheck className="w-10 h-10 mb-1" />
                      <span className="text-[10px] font-mono">Tidak ada foto</span>
                    </div>
                  )}

                  {/* Status Badge Top-Right */}
                  <div className="absolute top-2 right-2">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[10px] font-bold font-mono uppercase shadow-md ${
                        isApproved
                          ? 'bg-emerald-500 text-white shadow-emerald-950'
                          : isPending
                          ? 'bg-amber-500 text-slate-950 shadow-amber-950'
                          : 'bg-rose-500 text-white shadow-rose-950'
                      }`}
                    >
                      {isApproved && <CheckCircle2 className="w-3 h-3" />}
                      {isPending && <Clock className="w-3 h-3" />}
                      {isRejected && <XCircle className="w-3 h-3" />}
                      <span>{item.status || 'APPROVED'}</span>
                    </span>
                  </div>

                  {/* No. Mata Pembayaran Badge Top-Left */}
                  {item.no_mata_pembayaran && (
                    <div className="absolute top-2 left-2">
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-900/90 text-sky-300 border border-sky-500/40 text-[10px] font-mono font-bold backdrop-blur-xs">
                        <Tag className="w-2.5 h-2.5 text-sky-400" />
                        <span>Mata Pembayaran: {item.no_mata_pembayaran}</span>
                      </span>
                    </div>
                  )}
                </div>

                {/* Content Details */}
                <div className="p-4 space-y-3 flex-1">
                  <div>
                    <div className="text-[10px] text-slate-400 font-mono flex items-center justify-between">
                      <span>No: {item.nomor_approval || '-'}</span>
                      <span>{item.tanggal || '-'}</span>
                    </div>
                    <h3 className="text-sm font-bold text-slate-100 mt-1 line-clamp-1 group-hover:text-sky-300 transition-colors">
                      {item.nama_material || 'Tanpa Nama Material'}
                    </h3>
                    <p className="text-xs text-sky-400 font-mono mt-0.5 line-clamp-1">
                      {item.lingkup_pekerjaan || '-'}
                    </p>
                  </div>

                  {/* Specification Box */}
                  <div className="bg-slate-900/80 p-2.5 rounded-lg border border-slate-800/80 text-[11px] text-slate-300 font-mono space-y-1">
                    <div className="text-slate-400 text-[10px] font-bold uppercase tracking-wider">Spesifikasi:</div>
                    <p className="line-clamp-2 text-slate-200 whitespace-pre-line">
                      {item.spesifikasi_material || '-'}
                    </p>
                  </div>

                  {/* Signers Check */}
                  <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1 border-t border-slate-800/60 font-mono">
                    <span className="truncate">Diajukan: {item.diajukan_kontraktor_nama || 'Kontraktor'}</span>
                    <span className="text-emerald-400 font-bold">✓ 3-Pihak</span>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="p-3 bg-slate-950/70 border-t border-slate-800 flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => navigate('material-approval.show', item.id)}
                      className="flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold transition-all cursor-pointer"
                      title="Lihat Detail & Cetak"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Lihat</span>
                    </button>
                    <button
                      onClick={() => navigate('material-approval.edit', item.id)}
                      className="p-1.5 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-200 transition-all cursor-pointer"
                      title="Edit Pengajuan"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => exportMaterialApprovalPdf(item)}
                      className="flex items-center gap-1 px-2 py-1.5 rounded-md bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 text-[11px] font-mono font-bold cursor-pointer"
                      title="Unduh PDF Resmi"
                    >
                      <Download className="w-3 h-3" />
                      <span>PDF</span>
                    </button>
                    <button
                      onClick={() => exportMaterialApprovalDocx(item)}
                      className="flex items-center gap-1 px-2 py-1.5 rounded-md bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/30 text-[11px] font-mono font-bold cursor-pointer"
                      title="Unduh Word (.docx)"
                    >
                      <FileText className="w-3 h-3" />
                      <span>DOCX</span>
                    </button>
                    <button
                      onClick={() => {
                        if (confirm(`Hapus dokumen Material Approval: ${item.nama_material}?`)) {
                          onDeleteApproval(item.id);
                        }
                      }}
                      className="p-1.5 rounded-md hover:bg-rose-900/30 text-slate-400 hover:text-rose-400 transition-all cursor-pointer"
                      title="Hapus Dokumen"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
