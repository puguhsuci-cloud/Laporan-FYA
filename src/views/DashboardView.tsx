import React, { useState, useMemo } from 'react';
import {
  FileText,
  FileCheck2,
  PackageCheck,
  Calendar,
  Search,
  Eye,
  Plus,
  Trash2,
  Building,
  ArrowRight,
  Layers,
  Upload,
  Tag,
  MessageSquare,
  ShieldCheck,
  Lock,
  Save,
  CheckCircle2,
  X,
  HardHat,
  Building2,
} from 'lucide-react';
import {
  LaporanHarian,
  RequestForWork,
  MaterialApproval,
  UtilizationReport,
  ProjectProfile,
  UnifiedReportItem,
  User,
} from '../types';
import { storage } from '../utils/storage';
import { exportLaporanHarianPdf } from '../utils/exportPdf';
import { exportLaporanHarianDocx } from '../utils/exportDocx';
import { exportRfwPdf } from '../utils/exportRfwPdf';
import { exportRfwDocx } from '../utils/exportRfwDocx';
import { exportMaterialApprovalPdf } from '../utils/exportMaterialApprovalPdf';
import { exportMaterialApprovalDocx } from '../utils/exportMaterialApprovalDocx';
import { exportUtilizationExcel } from '../utils/exportExcel';

interface DashboardViewProps {
  currentUser?: User | null;
  reports: LaporanHarian[];
  rfws?: RequestForWork[];
  baps?: any[];
  approvals?: MaterialApproval[];
  utilizations?: UtilizationReport[];
  projects: ProjectProfile[];
  navigate: (route: string, id?: string) => void;
  onSaveReport?: (report: LaporanHarian) => void;
  onDeleteReport: (id: string) => void;
  onDeleteRfw?: (id: string) => void;
  onDeleteBap?: (id: string) => void;
  onDeleteApproval?: (id: string) => void;
  onDeleteUtilization?: (id: string) => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  currentUser,
  reports,
  rfws = [],
  baps = [],
  approvals = [],
  utilizations = [],
  projects,
  navigate,
  onSaveReport,
  onDeleteReport,
  onDeleteRfw,
  onDeleteBap,
  onDeleteApproval,
  onDeleteUtilization,
}) => {
  const isSuperuser = currentUser?.role === 'superuser';
  const isKonsultan = currentUser?.role === 'konsultan';
  const isInstansi = currentUser?.role === 'instansi';
  const isViewerOnly = isInstansi || isKonsultan;

  const [search, setSearch] = useState('');
  const [jenisLaporan, setJenisLaporan] = useState('all');
  const [page, setPage] = useState(1);
  const itemsPerPage = 10;

  // Supervision Notes Modal State
  const [activeReportForNotes, setActiveReportForNotes] = useState<LaporanHarian | null>(null);
  const [konsultanNote, setKonsultanNote] = useState('');
  const [direksiNote, setDireksiNote] = useState('');
  const [notesSuccessMessage, setNotesSuccessMessage] = useState<string | null>(null);

  const openNotesModal = (reportId: string) => {
    const rep = reports.find((r) => r.id === reportId);
    if (rep) {
      const kNote = rep.usul_saran?.find((u) => u.dari?.toUpperCase().includes('KONSULTAN'))?.uraian || '';
      const dNote = rep.usul_saran?.find((u) => u.dari?.toUpperCase().includes('DIREKSI'))?.uraian || '';
      setKonsultanNote(kNote);
      setDireksiNote(dNote);
      setActiveReportForNotes(rep);
      setNotesSuccessMessage(null);
    }
  };

  const handleSaveNotesModal = () => {
    if (!activeReportForNotes) return;

    const updatedUsulSaran = [
      { dari: 'KONSULTAN PENGAWAS', uraian: konsultanNote.trim() },
      { dari: 'DIREKSI LAPANGAN', uraian: direksiNote.trim() },
    ];

    const updated: LaporanHarian = {
      ...activeReportForNotes,
      usul_saran: updatedUsulSaran,
    };

    if (onSaveReport) {
      onSaveReport(updated);
    } else {
      storage.saveLaporanHarian(updated);
    }

    setNotesSuccessMessage('Catatan supervisi berhasil disimpan ke Laporan Harian!');
    setTimeout(() => {
      setActiveReportForNotes(null);
      setNotesSuccessMessage(null);
    }, 1200);
  };

  // Use combined rfws list
  const activeRfws = rfws.length > 0 ? rfws : (baps as RequestForWork[]);

  // Stats calculation
  const totalReportsCount = reports.length + activeRfws.length + approvals.length;

  // Build unified list
  const unifiedItems: UnifiedReportItem[] = useMemo(() => {
    const list: UnifiedReportItem[] = [];

    reports.forEach((r) => {
      list.push({
        id: r.id,
        type: 'report',
        nama: r.nama_paket || 'Laporan Harian',
        jenis_laporan: 'Laporan Harian',
        jenis_kegiatan: `No. Urut: ${r.no_urut || '001'} | ${r.hari_tanggal}`,
        detail: `Kontrak: ${r.no_kontrak || '-'} | Konsultan: ${r.konsultan_pengawas || '-'}`,
        created_at: r.created_at,
      });
    });

    activeRfws.forEach((b) => {
      list.push({
        id: b.id,
        type: 'rfw',
        nama: b.nomor_rfw || 'RFW',
        jenis_laporan: 'Request For Work',
        jenis_kegiatan: b.jenis_pekerjaan || 'Ijin Mulai Pekerjaan',
        detail: `Lokasi: ${b.lokasi_sta || '-'} | Konsultan: ${b.konsultan_pengawas || '-'}`,
        created_at: b.created_at,
      });
    });

    approvals.forEach((a) => {
      list.push({
        id: a.id,
        type: 'material_approval',
        nama: a.nama_material || 'Material Approval',
        jenis_laporan: 'Material Approval',
        jenis_kegiatan: `Mata Pembayaran: ${a.no_mata_pembayaran || '-'} | Status: ${a.status || 'APPROVED'}`,
        detail: `No: ${a.nomor_approval || '-'} | ${a.lingkup_pekerjaan || '-'}`,
        created_at: a.created_at,
      });
    });

    utilizations.forEach((u) => {
      list.push({
        id: u.id,
        type: 'utilization',
        nama: u.judul || 'Utilization Report',
        jenis_laporan: 'Rekap & Utilisasi',
        jenis_kegiatan: 'Laporan Berkala',
        detail: `${u.periode_mulai || ''} - ${u.periode_selesai || ''}`,
        created_at: u.created_at,
      });
    });

    // Sort descending
    list.sort(
      (a, b) =>
        new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );

    return list;
  }, [reports, activeRfws, approvals, utilizations]);

  // Filtered items
  const filteredItems = useMemo(() => {
    return unifiedItems.filter((item) => {
      if (jenisLaporan !== 'all' && item.type !== jenisLaporan) {
        return false;
      }

      if (search.trim()) {
        const q = search.toLowerCase();
        const matchNama = item.nama.toLowerCase().includes(q);
        const matchDetail = item.detail?.toLowerCase().includes(q);
        const matchJenis = item.jenis_kegiatan?.toLowerCase().includes(q);
        if (!matchNama && !matchDetail && !matchJenis) return false;
      }

      return true;
    });
  }, [unifiedItems, jenisLaporan, search]);

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage) || 1;
  const paginatedItems = filteredItems.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const handleDelete = (item: UnifiedReportItem) => {
    if (confirm(`Apakah Anda yakin ingin menghapus "${item.nama}"?`)) {
      if (item.type === 'report') onDeleteReport(item.id);
      if (item.type === 'rfw' || item.type === 'bap') {
        if (onDeleteRfw) onDeleteRfw(item.id);
        else if (onDeleteBap) onDeleteBap(item.id);
      }
      if (item.type === 'material_approval') {
        if (onDeleteApproval) onDeleteApproval(item.id);
      }
      if (item.type === 'utilization') {
        if (onDeleteUtilization) onDeleteUtilization(item.id);
      }
    }
  };

  const handleDownloadPdf = (item: UnifiedReportItem) => {
    if (item.type === 'report') {
      const rep = reports.find((r) => r.id === item.id);
      if (rep) exportLaporanHarianPdf(rep);
    } else if (item.type === 'rfw' || item.type === 'bap') {
      const rfw = activeRfws.find((r) => r.id === item.id);
      if (rfw) exportRfwPdf(rfw);
    } else if (item.type === 'material_approval') {
      const app = approvals.find((a) => a.id === item.id);
      if (app) exportMaterialApprovalPdf(app);
    }
  };

  const handleDownloadWord = (item: UnifiedReportItem) => {
    if (item.type === 'report') {
      const rep = reports.find((r) => r.id === item.id);
      if (rep) exportLaporanHarianDocx(rep);
    } else if (item.type === 'rfw' || item.type === 'bap') {
      const rfw = activeRfws.find((r) => r.id === item.id);
      if (rfw) exportRfwDocx(rfw);
    } else if (item.type === 'material_approval') {
      const app = approvals.find((a) => a.id === item.id);
      if (app) exportMaterialApprovalDocx(app);
    }
  };

  const handleDownloadExcel = (id: string) => {
    const util = utilizations.find((u) => u.id === id);
    if (util) exportUtilizationExcel(util);
  };

  return (
    <div className="space-y-6 font-mono">
      {/* Top Banner Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#111827] text-slate-100 p-5 rounded-xl border border-slate-800 shadow-md">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 animate-pulse"></span>
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-100">
              PT. FAIRA YUMN ATMAJAYA // DASHBOARD OPERASIONAL
            </h2>
            {currentUser?.role === 'superuser' && (
              <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 text-[10px] font-bold">
                SUPERUSER (FULL AKSES)
              </span>
            )}
            {currentUser?.role === 'konsultan' && (
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                KONSULTAN PENGAWAS
              </span>
            )}
            {currentUser?.role === 'instansi' && (
              <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30 text-[10px] font-bold">
                INSTANSI (PPK / DIREKSI)
              </span>
            )}
            {currentUser?.role === 'user' && (
              <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-bold">
                USER (PELAKSANA LAPANGAN)
              </span>
            )}
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            {isViewerOnly
              ? 'Panel Monitoring: Pemantauan Arsip Kegiatan, Verifikasi Laporan, dan Unduh Berkas PDF/Word Proyek.'
              : isSuperuser
              ? 'Akses Penuh: Master Profil, Manajemen User & Hak Akses, Report Usage Material, dan Modul Pelaporan.'
              : 'Hak Akses Input Modul: Pembuatan Laporan Harian (2 Halaman A4), Request For Work (RFW), dan Material Approval.'}
          </p>
        </div>

        {!isViewerOnly && (
          <div className="flex flex-wrap items-center gap-2">
            {isSuperuser && (
              <button
                onClick={() => navigate('projects.index')}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 text-xs font-bold transition-all cursor-pointer"
              >
                <Building className="w-3.5 h-3.5" />
                <span>Master Profil &amp; Kop</span>
              </button>
            )}
            <button
              onClick={() => navigate('rfw.create')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-all cursor-pointer"
            >
              <FileCheck2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>+ Buat RFW</span>
            </button>
            <button
              onClick={() => navigate('material-approval.create')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600/20 hover:bg-amber-600/30 text-amber-300 border border-amber-500/30 text-xs font-bold transition-all cursor-pointer"
            >
              <PackageCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>+ Ajukan Material</span>
            </button>
            <button
              onClick={() => navigate('laporan-harian.create')}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold uppercase shadow-sm transition-all cursor-pointer shadow-sky-950"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Buat Laporan Harian</span>
            </button>
          </div>
        )}
      </div>

      {/* Role-Specific Interactive Notice Banner */}
      {isKonsultan && (
        <div className="bg-gradient-to-r from-amber-950/40 via-amber-900/20 to-slate-900 border border-amber-500/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-md">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400 shrink-0 border border-amber-500/30">
              <HardHat className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-amber-300 uppercase tracking-wide flex items-center gap-2">
                <span>PANEL SUPERVISI KONSULTAN PENGAWAS</span>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded border border-amber-500/30">
                  CV. ROYAL CONSULTANT
                </span>
              </div>
              <p className="text-slate-300 text-[11px] mt-1 leading-relaxed">
                Anda memiliki hak interaktif untuk mengisi dan menyimpan catatan teknis pada kolom{' '}
                <span className="text-amber-300 font-bold bg-amber-950/80 px-1.5 py-0.5 rounded border border-amber-500/30">
                  "DARI: KONSULTAN PENGAWAS"
                </span>
                . Kolom Direksi Lapangan bersifat read-only.
              </p>
            </div>
          </div>
        </div>
      )}

      {isInstansi && (
        <div className="bg-gradient-to-r from-sky-950/40 via-sky-900/20 to-slate-900 border border-sky-500/40 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs shadow-md">
          <div className="flex items-start gap-3">
            <div className="p-2 rounded-lg bg-sky-500/20 text-sky-400 shrink-0 border border-sky-500/30">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="font-bold text-sky-300 uppercase tracking-wide flex items-center gap-2">
                <span>PANEL MONITORING &amp; DISPOSISI DIREKSI LAPANGAN (PPK)</span>
                <span className="text-[10px] bg-sky-500/20 text-sky-300 px-2 py-0.5 rounded border border-sky-500/30">
                  DINAS KESEHATAN KAB. MALANG
                </span>
              </div>
              <p className="text-slate-300 text-[11px] mt-1 leading-relaxed">
                Anda memiliki hak interaktif untuk mengisi dan menyimpan catatan evaluasi pada kolom{' '}
                <span className="text-sky-300 font-bold bg-sky-950/80 px-1.5 py-0.5 rounded border border-sky-500/30">
                  "DARI: DIREKSI LAPANGAN"
                </span>
                . Kolom Konsultan Pengawas bersifat read-only.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* KPI Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {/* Card 1: Profil Proyek */}
        <div
          onClick={() => {
            if (isSuperuser) navigate('projects.index');
          }}
          className={`bg-[#111827] p-4 rounded-xl border border-slate-800 flex items-center justify-between transition-all ${
            isSuperuser ? 'hover:border-sky-500/50 cursor-pointer' : 'cursor-default'
          }`}
        >
          <div>
            <div className="text-2xl font-black text-sky-400 font-mono">
              {projects.length}
            </div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              {isSuperuser ? 'Master Proyek' : 'Proyek Ditugaskan'}
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center">
            <Building className="w-5 h-5" />
          </div>
        </div>

        {/* Card 2: Laporan Harian */}
        <div
          onClick={() => {
            if (isViewerOnly) {
              setJenisLaporan('report');
              setPage(1);
            } else {
              navigate('laporan-harian.riwayat');
            }
          }}
          className="bg-[#111827] p-4 rounded-xl border border-slate-800 hover:border-emerald-500/50 flex items-center justify-between cursor-pointer transition-all"
        >
          <div>
            <div className="text-2xl font-black text-emerald-400 font-mono">
              {reports.length}
            </div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Laporan Harian
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
        </div>

        {/* Card 3: RFW */}
        <div
          onClick={() => {
            if (isViewerOnly) {
              setJenisLaporan('rfw');
              setPage(1);
            } else {
              navigate('rfw.index');
            }
          }}
          className="bg-[#111827] p-4 rounded-xl border border-slate-800 hover:border-emerald-500/50 flex items-center justify-between cursor-pointer transition-all"
        >
          <div>
            <div className="text-2xl font-black text-emerald-400 font-mono">
              {activeRfws.length}
            </div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Request For Work
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
            <FileCheck2 className="w-5 h-5" />
          </div>
        </div>

        {/* Card 4: Material Approvals */}
        <div
          onClick={() => {
            if (isViewerOnly) {
              setJenisLaporan('material_approval');
              setPage(1);
            } else {
              navigate('material-approval.index');
            }
          }}
          className="bg-[#111827] p-4 rounded-xl border border-slate-800 hover:border-amber-500/50 flex items-center justify-between cursor-pointer transition-all"
        >
          <div>
            <div className="text-2xl font-black text-amber-400 font-mono">
              {approvals.length}
            </div>
            <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">
              Material Approval
            </div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-400 border border-amber-500/20 flex items-center justify-center">
            <PackageCheck className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Featured Project Profile Card */}
      {projects.length > 0 && (
        <div className="bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-400 uppercase tracking-wider">
              <Building className="w-4 h-4" />
              <span>PROFIL PROYEK UTAMA AKTIF</span>
            </div>
            {!isViewerOnly && (
              <button
                onClick={() => navigate('projects.index')}
                className="text-[11px] text-sky-400 hover:text-sky-300 flex items-center gap-1 cursor-pointer"
              >
                <span>Kelola Semua ({projects.length})</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            )}
          </div>

          {(() => {
            const defaultProj = projects.find((p) => p.is_default) || projects[0];
            return (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="md:col-span-2 space-y-1">
                  <div className="text-sm font-bold text-slate-100">
                    {defaultProj.nama_proyek}
                  </div>
                  <div className="text-[11px] text-slate-400">
                    No. Kontrak: <strong className="text-slate-200">{defaultProj.no_kontrak}</strong>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Konsultan Pengawas: <strong className="text-slate-200">{defaultProj.konsultan_pengawas}</strong>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    Penyedia Jasa: <strong className="text-sky-400">{defaultProj.penyedia_jasa}</strong>
                  </div>
                </div>
                <div className="p-3 bg-slate-900/80 rounded-lg border border-slate-800 space-y-2 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-slate-400 block">NILAI KONTRAK</span>
                    <span className="text-sm font-bold text-emerald-400">
                      {defaultProj.nilai_kontrak}
                    </span>
                  </div>
                  {!isViewerOnly ? (
                    <div className="flex gap-2">
                      <button
                        onClick={() => navigate('laporan-harian.create')}
                        className="flex-1 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-white text-[11px] font-bold text-center cursor-pointer transition-all shadow"
                      >
                        + Laporan Harian
                      </button>
                      <button
                        onClick={() => navigate('material-approval.create')}
                        className="flex-1 py-1.5 rounded bg-amber-600 hover:bg-amber-500 text-white text-[11px] font-bold text-center cursor-pointer transition-all shadow"
                      >
                        + Material
                      </button>
                    </div>
                  ) : (
                    <div className="text-[10px] text-slate-500 font-mono">
                      Status Proyek: Aktif Berjalan
                    </div>
                  )}
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Main Table Card */}
      <div className="bg-[#111827] rounded-xl border border-slate-800 overflow-hidden shadow-md">
        <div className="p-4 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 bg-slate-950/50">
          <div>
            <h3 className="font-bold text-slate-200 text-xs font-mono uppercase tracking-wider">
              RIWAYAT AKTIVITAS &amp; DOKUMEN LAPORAN
            </h3>
            <p className="text-[11px] text-slate-400 font-mono">
              Database arsip terpadu PT. FAIRA YUMN ATMAJAYA
            </p>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="p-3 bg-slate-950/60 border-b border-slate-800 flex flex-wrap items-center gap-2.5">
          <div className="flex-1 min-w-[200px] relative">
            <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
              placeholder="Cari nama kegiatan, nomor kontrak, no urut, material..."
              className="w-full pl-8 pr-3 py-1.5 bg-slate-900 border border-slate-700/80 rounded-lg text-xs font-mono text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            />
          </div>

          <div className="min-w-[150px]">
            <select
              value={jenisLaporan}
              onChange={(e) => {
                setJenisLaporan(e.target.value);
                setPage(1);
              }}
              className="w-full px-2.5 py-1.5 bg-slate-900 border border-slate-700/80 rounded-lg text-xs font-mono text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500"
            >
              <option value="all">Semua Jenis Dokumen</option>
              <option value="report">Laporan Harian</option>
              <option value="rfw">Request For Work (RFW)</option>
              <option value="material_approval">Material Approval</option>
            </select>
          </div>
        </div>

        {/* Table */}
        {paginatedItems.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950/80 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider border-b border-slate-800">
                  <th className="py-2.5 px-3 w-12 text-center">NO</th>
                  <th className="py-2.5 px-4">NAMA / NOMOR DOKUMEN</th>
                  <th className="py-2.5 px-4">JENIS DOKUMEN</th>
                  <th className="py-2.5 px-4 text-center">STATUS AJUAN</th>
                  <th className="py-2.5 px-4">DETAIL / KONTRAK</th>
                  <th className="py-2.5 px-4 text-center w-36">AKSI</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 text-xs text-slate-300 font-mono">
                {paginatedItems.map((item, idx) => {
                  // Determine status badge
                  let statusBadge = (
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-bold">
                      Menunggu Tanda Tangan
                    </span>
                  );

                  if (item.type === 'material_approval') {
                    if (item.jenis_kegiatan?.includes('APPROVED') || item.nama?.includes('APPROVED')) {
                      statusBadge = (
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                          ✓ APPROVED
                        </span>
                      );
                    } else if (item.jenis_kegiatan?.includes('REJECTED')) {
                      statusBadge = (
                        <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-400 border border-rose-500/30 text-[10px] font-bold">
                          REJECTED
                        </span>
                      );
                    }
                  } else if (item.type === 'report') {
                    statusBadge = (
                      <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                        ✓ TERVERIFIKASI
                      </span>
                    );
                  } else if (item.type === 'rfw') {
                    statusBadge = (
                      <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30 text-[10px] font-bold">
                        Menunggu Tanda Tangan 3 Pihak
                      </span>
                    );
                  }

                  return (
                    <tr
                      key={`${item.type}-${item.id}`}
                      className="hover:bg-slate-800/40 transition-colors"
                    >
                      <td className="py-2.5 px-3 text-center font-bold text-slate-500 font-mono">
                        {(page - 1) * itemsPerPage + idx + 1}
                      </td>
                      <td className="py-2.5 px-4">
                        <div className="font-semibold text-slate-100 text-xs">
                          {item.nama}
                        </div>
                        {item.jenis_kegiatan && (
                          <div className="text-[10px] text-sky-400 font-mono">
                            {item.jenis_kegiatan}
                          </div>
                        )}
                      </td>
                      <td className="py-2.5 px-4">
                        {item.type === 'report' && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-sky-500/10 text-sky-400 border border-sky-500/30">
                            Laporan Harian
                          </span>
                        )}
                        {(item.type === 'rfw' || item.type === 'bap') && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                            Request For Work
                          </span>
                        )}
                        {item.type === 'material_approval' && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/30">
                            Material Approval
                          </span>
                        )}
                        {item.type === 'utilization' && (
                          <span className="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-500/10 text-purple-400 border border-purple-500/30">
                            Utilisasi
                          </span>
                        )}
                      </td>
                      <td className="py-2.5 px-4 text-center">
                        {statusBadge}
                      </td>
                      <td className="py-2.5 px-4 text-slate-400 max-w-xs truncate text-[11px]">
                        {item.detail || '-'}
                      </td>
                      <td className="py-2.5 px-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          {item.type === 'report' && (
                            <button
                              onClick={() => openNotesModal(item.id)}
                              className={`p-1.5 rounded border text-[10px] font-mono font-bold flex items-center gap-1 transition-colors cursor-pointer ${
                                isKonsultan
                                  ? 'bg-amber-500/20 border-amber-500/40 text-amber-300 hover:bg-amber-500/30'
                                  : isInstansi
                                  ? 'bg-sky-500/20 border-sky-500/40 text-sky-300 hover:bg-sky-500/30'
                                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                              }`}
                              title="Beri Catatan & Instruksi Supervisi"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span className="hidden xl:inline">Catatan</span>
                            </button>
                          )}

                          <button
                            onClick={() => {
                              if (item.type === 'report') navigate('laporan-harian.show', item.id);
                              if (item.type === 'rfw' || item.type === 'bap') navigate('rfw.show', item.id);
                              if (item.type === 'material_approval') navigate('material-approval.show', item.id);
                              if (item.type === 'utilization') navigate('utilization.show', item.id);
                            }}
                            className="p-1.5 rounded border border-slate-700 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-sky-400 transition-colors cursor-pointer"
                            title="Lihat Detail / Preview"
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>

                          {(item.type === 'report' || item.type === 'rfw' || item.type === 'bap' || item.type === 'material_approval') && (
                            <>
                              <button
                                onClick={() => handleDownloadPdf(item)}
                                className="p-1.5 rounded border border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 text-[10px] font-bold transition-colors cursor-pointer"
                                title="Download PDF"
                              >
                                PDF
                              </button>
                              <button
                                onClick={() => handleDownloadWord(item)}
                                className="p-1.5 rounded border border-sky-500/30 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 font-mono font-bold text-[10px] w-7 h-7 flex items-center justify-center transition-colors cursor-pointer"
                                title="Download Word (.docx)"
                              >
                                W
                              </button>
                            </>
                          )}

                          {!isViewerOnly && (
                            <button
                              onClick={() => handleDelete(item)}
                              className="p-1.5 rounded border border-slate-700 bg-slate-900 hover:bg-rose-500/20 hover:border-rose-500/40 text-slate-500 hover:text-rose-400 transition-colors cursor-pointer"
                              title="Hapus"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-12 px-4">
            <div className="w-10 h-10 rounded-lg bg-slate-800 text-slate-500 flex items-center justify-center mx-auto mb-2 font-mono">
              <FileText className="w-5 h-5" />
            </div>
            <h4 className="text-xs font-mono font-bold text-slate-300 uppercase">
              BELUM ADA REKAMAN LAPORAN
            </h4>
            <p className="text-[11px] text-slate-500 mt-0.5 max-w-sm mx-auto font-mono">
              Mulai dengan membuat Profil Proyek, Laporan Harian, atau Material Approval.
            </p>
          </div>
        )}
      </div>

      {/* Interactive Supervisory Notes Modal (for Konsultan & Instansi & Superuser) */}
      {activeReportForNotes && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#111827] border border-slate-700 rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-200">
            {/* Modal Header */}
            <div className="bg-slate-900 border-b border-slate-800 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div
                  className={`p-2 rounded-lg ${
                    isKonsultan
                      ? 'bg-amber-500/20 text-amber-400'
                      : isInstansi
                      ? 'bg-sky-500/20 text-sky-400'
                      : 'bg-purple-500/20 text-purple-400'
                  }`}
                >
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-100 font-mono flex items-center gap-2">
                    <span>PANEL CATATAN &amp; INSTRUKSI SUPERVISI</span>
                    {isKonsultan && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        KONSULTAN PENGAWAS
                      </span>
                    )}
                    {isInstansi && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
                        DIREKSI LAPANGAN (PPK)
                      </span>
                    )}
                  </h3>
                  <p className="text-[11px] text-slate-400 font-mono">
                    Laporan Harian #{activeReportForNotes.no_urut || '001'} ({activeReportForNotes.hari_tanggal}) | Paket: {activeReportForNotes.nama_paket}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveReportForNotes(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 space-y-4 max-h-[75vh] overflow-y-auto">
              {notesSuccessMessage && (
                <div className="p-3 rounded-lg bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-mono flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{notesSuccessMessage}</span>
                </div>
              )}

              {/* Section 1: DARI: KONSULTAN PENGAWAS */}
              <div
                className={`p-4 rounded-xl border transition-all ${
                  isKonsultan || isSuperuser
                    ? 'bg-slate-900 border-amber-500/50 shadow-sm'
                    : 'bg-slate-950/70 border-slate-800/80 opacity-65'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-200 font-mono flex items-center gap-2">
                    <span className="text-amber-400">●</span>
                    <span>DARI: KONSULTAN PENGAWAS</span>
                  </label>
                  {isKonsultan || isSuperuser ? (
                    <span className="text-[10px] text-amber-300 px-2 py-0.5 rounded bg-amber-500/20 border border-amber-500/30 font-bold">
                      Akses Edit Aktif
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400 px-2 py-0.5 rounded bg-slate-800 border border-slate-700 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Hanya Baca (Read-Only)
                    </span>
                  )}
                </div>
                <textarea
                  rows={4}
                  disabled={!(isKonsultan || isSuperuser)}
                  value={konsultanNote}
                  onChange={(e) => setKonsultanNote(e.target.value)}
                  placeholder={
                    isKonsultan || isSuperuser
                      ? 'Tuliskan catatan teknis pengawasan, instruksi mutu, atau arahan konsultan pengawas...'
                      : 'Tidak ada catatan dari Konsultan Pengawas.'
                  }
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-slate-950 text-slate-200 text-xs font-mono focus:outline-none transition-all ${
                    isKonsultan || isSuperuser
                      ? 'border border-slate-700 focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30'
                      : 'border border-slate-800/80 cursor-not-allowed text-slate-400'
                  }`}
                />
                <div className="text-[10px] text-slate-500 font-mono mt-1">
                  Penandatangan: {activeReportForNotes.signers?.diperiksa_instansi || 'CV. ROYAL CONSULTANT'} ({activeReportForNotes.signers?.diperiksa_nama || 'Dedi Murdianto'})
                </div>
              </div>

              {/* Section 2: DARI: DIREKSI LAPANGAN */}
              <div
                className={`p-4 rounded-xl border transition-all ${
                  isInstansi || isSuperuser
                    ? 'bg-slate-900 border-sky-500/50 shadow-sm'
                    : 'bg-slate-950/70 border-slate-800/80 opacity-65'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs font-bold text-slate-200 font-mono flex items-center gap-2">
                    <span className="text-sky-400">●</span>
                    <span>DARI: DIREKSI LAPANGAN</span>
                  </label>
                  {isInstansi || isSuperuser ? (
                    <span className="text-[10px] text-sky-300 px-2 py-0.5 rounded bg-sky-500/20 border border-sky-500/30 font-bold">
                      Akses Edit Aktif
                    </span>
                  ) : (
                    <span className="text-[10px] text-slate-400 px-2 py-0.5 rounded bg-slate-800 border border-slate-700 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Hanya Baca (Read-Only)
                    </span>
                  )}
                </div>
                <textarea
                  rows={4}
                  disabled={!(isInstansi || isSuperuser)}
                  value={direksiNote}
                  onChange={(e) => setDireksiNote(e.target.value)}
                  placeholder={
                    isInstansi || isSuperuser
                      ? 'Tuliskan catatan evaluasi direksi, persetujuan lapangan, atau disposisi dinas...'
                      : 'Tidak ada catatan dari Direksi Lapangan.'
                  }
                  className={`w-full px-3.5 py-2.5 rounded-lg bg-slate-950 text-slate-200 text-xs font-mono focus:outline-none transition-all ${
                    isInstansi || isSuperuser
                      ? 'border border-slate-700 focus:border-sky-500 focus:ring-1 focus:ring-sky-500/30'
                      : 'border border-slate-800/80 cursor-not-allowed text-slate-400'
                  }`}
                />
                <div className="text-[10px] text-slate-500 font-mono mt-1">
                  Penandatangan: {activeReportForNotes.signers?.menyetujui_instansi || 'DINAS KESEHATAN KAB. MALANG'} ({activeReportForNotes.signers?.menyetujui_nama || 'Faisal Shodiq, SKM'})
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="bg-slate-900 border-t border-slate-800 p-4 flex items-center justify-between">
              <button
                onClick={() => setActiveReportForNotes(null)}
                className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono transition-colors cursor-pointer"
              >
                Batal / Tutup
              </button>
              {(isKonsultan || isInstansi || isSuperuser) && (
                <button
                  onClick={handleSaveNotesModal}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-mono font-bold shadow-lg shadow-amber-950 transition-all cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>SIMPAN CATATAN KE LAPORAN</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

