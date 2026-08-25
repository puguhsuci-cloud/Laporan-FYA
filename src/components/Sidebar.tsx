import React, { useState } from 'react';
import {
  LayoutDashboard,
  Building,
  FileSpreadsheet,
  FileText,
  FileCheck2,
  PackageCheck,
  ChevronDown,
  ChevronRight,
  LogOut,
  PlusCircle,
  History,
  Menu,
  X,
  Layers,
  HelpCircle,
} from 'lucide-react';
import { User } from '../types';

interface SidebarProps {
  currentRoute: string;
  navigate: (route: string, id?: string) => void;
  currentUser: User | null;
  onLogout: () => void;
  isOpenMobile: boolean;
  setIsOpenMobile: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentRoute,
  navigate,
  currentUser,
  onLogout,
  isOpenMobile,
  setIsOpenMobile,
}) => {
  const isViewerOnly = currentUser?.role === 'instansi' || currentUser?.role === 'konsultan';
  const [laporanHarianOpen, setLaporanHarianOpen] = useState(
    currentRoute.startsWith('laporan-harian') || currentRoute.startsWith('reports')
  );
  const [rfwOpen, setRfwOpen] = useState(currentRoute.startsWith('rfw') || currentRoute.startsWith('bap'));
  const [rfiOpen, setRfiOpen] = useState(currentRoute.startsWith('rfi'));
  const [matAppOpen, setMatAppOpen] = useState(
    currentRoute.startsWith('material-approval') || currentRoute.startsWith('utilization')
  );

  const handleNav = (route: string, id?: string) => {
    navigate(route, id);
    setIsOpenMobile(false);
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setIsOpenMobile(false)}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 w-64 bg-[#0B0F19] text-slate-200 z-50 flex flex-col transition-transform duration-300 ease-in-out border-r border-slate-800/90 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        {/* Header Branding */}
        <div className="p-4 border-b border-slate-800/90 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="Logo PT. FAIRA YUMN ATMAJAYA"
              className="w-10 h-10 object-contain rounded-lg shrink-0 bg-white/10 p-0.5 border border-sky-500/30"
              onError={(e) => {
                // If image fails, fallback to container
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="overflow-hidden">
              <div className="font-bold text-xs tracking-wider text-slate-100 uppercase font-mono flex items-center gap-1.5 truncate">
                <span>FAIRA YUMN ATMAJAYA</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0"></span>
              </div>
              <div className="text-[9px] text-sky-400 font-mono tracking-tight truncate">
                PT. FAIRA YUMN ATMAJAYA
              </div>
            </div>
          </div>
          <button
            onClick={() => setIsOpenMobile(false)}
            className="lg:hidden text-slate-400 hover:text-white p-1 rounded-md hover:bg-slate-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* User Badge / Node Status */}
        {currentUser && (
          <div className="px-4 py-2.5 bg-slate-900/60 border-b border-slate-800/80 flex items-center justify-between">
            <div className="truncate pr-2">
              <p className="text-xs font-semibold text-slate-200 truncate font-mono">
                {currentUser.name}
              </p>
              <p className="text-[10px] text-slate-400 truncate font-mono">
                {currentUser.email}
              </p>
            </div>
            {currentUser.role === 'superuser' && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-purple-500/20 text-purple-300 border border-purple-500/30">
                ADMIN
              </span>
            )}
            {currentUser.role === 'konsultan' && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30">
                KONSULTAN
              </span>
            )}
            {currentUser.role === 'instansi' && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-sky-500/20 text-sky-300 border border-sky-500/30">
                INSTANSI
              </span>
            )}
            {currentUser.role === 'user' && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] font-mono font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                USER
              </span>
            )}
          </div>
        )}

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1 scrollbar-thin">
          <div className="px-2.5 py-1 text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest">
            {isViewerOnly
              ? 'PANEL // DASHBOARD'
              : currentUser?.role === 'superuser'
              ? 'NAV // UTAMA & MASTER'
              : 'NAV // UTAMA'}
          </div>

          <button
            id="nav-dashboard"
            onClick={() => handleNav('dashboard')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
              currentRoute === 'dashboard'
                ? 'bg-sky-600 text-white font-semibold shadow-xs shadow-sky-900/50'
                : 'text-slate-300 hover:bg-slate-800/60 hover:text-slate-100'
            }`}
          >
            <LayoutDashboard className="w-3.5 h-3.5 text-sky-400" />
            <span>Dashboard Panel</span>
          </button>

          {!isViewerOnly && (
            <>
              {/* Master Profil Proyek (Superuser Only) */}
              {currentUser?.role === 'superuser' && (
                <button
                  id="nav-projects"
                  onClick={() => handleNav('projects.index')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    currentRoute.startsWith('projects')
                      ? 'bg-sky-600 text-white font-semibold shadow-xs shadow-sky-900/50'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Building className="w-3.5 h-3.5 text-sky-400" />
                    <span>Profil Proyek</span>
                  </div>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-sky-500/20 text-sky-300 font-mono">
                    Master
                  </span>
                </button>
              )}

              {/* User Management & Akun (Superuser Only) */}
              {currentUser?.role === 'superuser' && (
                <button
                  id="nav-users"
                  onClick={() => handleNav('users.index')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    currentRoute.startsWith('users')
                      ? 'bg-purple-600 text-white font-semibold shadow-xs shadow-purple-900/50'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Layers className="w-3.5 h-3.5 text-purple-400" />
                    <span>Manajemen User</span>
                  </div>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 font-mono">
                    Hak Akses
                  </span>
                </button>
              )}

              {/* Report Usage Material (Superuser Only) */}
              {currentUser?.role === 'superuser' && (
                <button
                  id="nav-material-report"
                  onClick={() => handleNav('reports.material-usage')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                    currentRoute === 'reports.material-usage'
                      ? 'bg-emerald-600 text-white font-semibold shadow-xs shadow-emerald-900/50'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <PackageCheck className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Report Usage Material</span>
                  </div>
                  <span className="text-[9px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 font-mono">
                    Superuser
                  </span>
                </button>
              )}

              <div className="pt-3 px-2.5 py-1 text-[9px] font-mono font-bold text-slate-500 uppercase tracking-widest">
                {currentUser?.role === 'superuser' ? 'MODUL // PELAPORAN' : 'MODUL // INPUT PELAPORAN'}
              </div>

              {/* Group 1: Laporan Harian (Renamed from Report Kegiatan) */}
              <div className="space-y-0.5">
                <button
                  id="nav-group-laporan-harian"
                  onClick={() => setLaporanHarianOpen(!laporanHarianOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800/60 hover:text-slate-100 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <FileText className="w-3.5 h-3.5 text-sky-400" />
                    <span className="font-semibold">Laporan Harian</span>
                  </div>
                  {laporanHarianOpen ? (
                    <ChevronDown className="w-3 h-3 text-slate-500" />
                  ) : (
                    <ChevronRight className="w-3 h-3 text-slate-500" />
                  )}
                </button>

                {laporanHarianOpen && (
                  <div className="pl-4 space-y-0.5 border-l border-slate-800 ml-4 py-0.5">
                    <button
                      id="nav-laporan-harian-create"
                      onClick={() => handleNav('laporan-harian.create')}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                        currentRoute === 'laporan-harian.create'
                          ? 'bg-sky-600/20 text-sky-300 font-semibold border border-sky-500/30'
                          : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      <PlusCircle className="w-3 h-3 text-sky-400" />
                      <span>+ Buat Laporan Harian</span>
                    </button>
                    <button
                      id="nav-laporan-harian-riwayat"
                      onClick={() => handleNav('laporan-harian.riwayat')}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                        currentRoute === 'laporan-harian.riwayat' || currentRoute.startsWith('laporan-harian.show')
                          ? 'bg-sky-600/20 text-sky-300 font-semibold border border-sky-500/30'
                          : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      <History className="w-3 h-3 text-slate-400" />
                      <span>Riwayat Laporan</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Group 1B: Laporan Mingguan */}
              <div className="space-y-0.5">
                <button
                  id="nav-group-laporan-mingguan"
                  onClick={() => handleNav("laporan-mingguan.index")}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${currentRoute.startsWith("laporan-mingguan") ? "bg-sky-600 text-white font-semibold shadow-xs shadow-sky-900/50" : "text-slate-300 hover:bg-slate-800/60 hover:text-slate-100"}`}
                >
                  <div className="flex items-center gap-2.5">
                    <FileSpreadsheet className="w-3.5 h-3.5 text-sky-400" />
                    <span className="font-semibold">Laporan Mingguan</span>
                  </div>
                </button>
              </div>

              {/* Group 2: Request For Work (RFW) */}
              <div className="space-y-0.5">
                <button
                  id="nav-group-rfw"
                  onClick={() => setRfwOpen(!rfwOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800/60 hover:text-slate-100 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <FileCheck2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="font-semibold">Request For Work</span>
                  </div>
                  {rfwOpen ? (
                    <ChevronDown className="w-3 h-3 text-slate-500" />
                  ) : (
                    <ChevronRight className="w-3 h-3 text-slate-500" />
                  )}
                </button>

                {rfwOpen && (
                  <div className="pl-4 space-y-0.5 border-l border-slate-800 ml-4 py-0.5">
                    <button
                      id="nav-rfw-create"
                      onClick={() => handleNav('rfw.create')}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                        currentRoute === 'rfw.create'
                          ? 'bg-sky-600/20 text-sky-300 font-semibold border border-sky-500/30'
                          : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      <PlusCircle className="w-3 h-3 text-emerald-400" />
                      <span>+ Buat RFW Baru</span>
                    </button>
                    <button
                      id="nav-rfw-index"
                      onClick={() => handleNav('rfw.index')}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                        currentRoute === 'rfw.index' || currentRoute.startsWith('rfw.show')
                          ? 'bg-sky-600/20 text-sky-300 font-semibold border border-sky-500/30'
                          : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      <History className="w-3 h-3 text-slate-400" />
                      <span>Riwayat RFW</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Group 2B: Permintaan Informasi (RFI) */}
              <div className="space-y-0.5">
                <button
                  id="nav-group-rfi"
                  onClick={() => setRfiOpen(!rfiOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800/60 hover:text-slate-100 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-semibold">Request For Info (RFI)</span>
                  </div>
                  {rfiOpen ? (
                    <ChevronDown className="w-3 h-3 text-slate-500" />
                  ) : (
                    <ChevronRight className="w-3 h-3 text-slate-500" />
                  )}
                </button>

                {rfiOpen && (
                  <div className="pl-4 space-y-0.5 border-l border-slate-800 ml-4 py-0.5">
                    <button
                      id="nav-rfi-create"
                      onClick={() => handleNav('rfi.create')}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                        currentRoute === 'rfi.create'
                          ? 'bg-amber-600/20 text-amber-300 font-semibold border border-amber-500/30'
                          : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      <PlusCircle className="w-3 h-3 text-amber-400" />
                      <span>+ Buat RFI Baru</span>
                    </button>
                    <button
                      id="nav-rfi-index"
                      onClick={() => handleNav('rfi.index')}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                        currentRoute === 'rfi.index' || currentRoute.startsWith('rfi.show')
                          ? 'bg-amber-600/20 text-amber-300 font-semibold border border-amber-500/30'
                          : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      <History className="w-3 h-3 text-slate-400" />
                      <span>Daftar RFI</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Group 3: Material Approval (Persetujuan Material) */}
              <div className="space-y-0.5">
                <button
                  id="nav-group-material-approval"
                  onClick={() => setMatAppOpen(!matAppOpen)}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-slate-300 hover:bg-slate-800/60 hover:text-slate-100 transition-all cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <PackageCheck className="w-3.5 h-3.5 text-amber-400" />
                    <span className="font-semibold">Material Approval</span>
                  </div>
                  {matAppOpen ? (
                    <ChevronDown className="w-3 h-3 text-slate-500" />
                  ) : (
                    <ChevronRight className="w-3 h-3 text-slate-500" />
                  )}
                </button>

                {matAppOpen && (
                  <div className="pl-4 space-y-0.5 border-l border-slate-800 ml-4 py-0.5">
                    <button
                      id="nav-material-approval-create"
                      onClick={() => handleNav('material-approval.create')}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                        currentRoute === 'material-approval.create'
                          ? 'bg-sky-600/20 text-sky-300 font-semibold border border-sky-500/30'
                          : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      <PlusCircle className="w-3 h-3 text-amber-400" />
                      <span>+ Ajukan Material</span>
                    </button>
                    <button
                      id="nav-material-approval-index"
                      onClick={() => handleNav('material-approval.index')}
                      className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-[11px] font-medium transition-all cursor-pointer ${
                        currentRoute === 'material-approval.index' || currentRoute.startsWith('material-approval.show')
                          ? 'bg-sky-600/20 text-sky-300 font-semibold border border-sky-500/30'
                          : 'text-slate-400 hover:bg-slate-800/40 hover:text-slate-200'
                      }`}
                    >
                      <History className="w-3 h-3 text-slate-400" />
                      <span>Daftar Persetujuan</span>
                    </button>
                  </div>
                )}
              </div>
            </>
          )}
        </nav>

        {/* Footer Actions & System Stats */}
        <div className="p-3 border-t border-slate-800/90 space-y-2 bg-slate-950/50">
          <button
            id="btn-logout"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-mono font-semibold text-rose-400 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/20 transition-all cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>KELUAR / LOGOUT</span>
          </button>

          <div className="text-center pt-1 text-[9px] text-slate-500 font-mono tracking-tight flex items-center justify-between px-1">
            <span className="truncate">PT. FAIRA YUMN ATMAJAYA</span>
            <span className="text-sky-400 shrink-0">v2.0</span>
          </div>
        </div>
      </aside>
    </>
  );
};
