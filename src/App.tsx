import React, { useState, useEffect, useCallback, useRef } from 'react';
import { storage } from './utils/storage';
import {
  User,
  ProjectProfile,
  LaporanHarian,
  RequestForWork,
  MaterialApproval,
  RequestForInformation,
  UtilizationReport,
} from './types';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { LoginView } from './views/LoginView';
import { DashboardView } from './views/DashboardView';
import { LaporanMingguanIndexView } from "./views/LaporanMingguanIndexView";
import { LaporanMingguanCreateView } from "./views/LaporanMingguanCreateView";
import { LaporanMingguanShowView } from "./views/LaporanMingguanShowView";
import { ProjectProfileView } from './views/ProjectProfileView';
import { LaporanHarianCreateView } from './views/LaporanHarianCreateView';
import { LaporanHarianRiwayatView } from './views/LaporanHarianRiwayatView';
import { LaporanHarianShowView } from './views/LaporanHarianShowView';
import { RfwCreateView } from './views/RfwCreateView';
import { RfwIndexView } from './views/RfwIndexView';
import { RfwShowView } from './views/RfwShowView';
import { RfiIndexView } from './views/RfiIndexView';
import { RfiCreateView } from './views/RfiCreateView';
import { RfiShowView } from './views/RfiShowView';
import { MaterialApprovalIndexView } from './views/MaterialApprovalIndexView';
import { MaterialApprovalCreateView } from './views/MaterialApprovalCreateView';
import { MaterialApprovalShowView } from './views/MaterialApprovalShowView';
import { UtilizationCreateView } from './views/UtilizationCreateView';
import { UtilizationIndexView } from './views/UtilizationIndexView';
import { UtilizationShowView } from './views/UtilizationShowView';
import { UserManagementView } from './views/UserManagementView';
import { MaterialUsageReportView } from './views/MaterialUsageReportView';

import { setupFirebaseSync } from './lib/firebaseSync';

export function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(() =>
    storage.getUser()
  );
  const [currentRoute, setCurrentRoute] = useState<string>('dashboard');
  const [activeId, setActiveId] = useState<string | undefined>(undefined);
  const [isOpenMobile, setIsOpenMobile] = useState<boolean>(false);

  // States
  const [projects, setProjects] = useState<ProjectProfile[]>(() =>
    storage.getProjects()
  );
  const [reports, setReports] = useState<LaporanHarian[]>(() =>
    storage.getLaporanHarian()
  );
  const [rfws, setRfws] = useState<RequestForWork[]>(() => storage.getRfws());
  const [rfis, setRfis] = useState<RequestForInformation[]>(() => storage.getRfis());
  const [approvals, setApprovals] = useState<MaterialApproval[]>(() =>
    storage.getMaterialApprovals()
  );
  const [utilizations, setUtilizations] = useState<UtilizationReport[]>(() =>
    storage.getUtilizations()
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const refreshData = () => {
    setProjects(storage.getProjects());
    setReports(storage.getLaporanHarian());
    setRfws(storage.getRfws());
    setRfis(storage.getRfis());
    setApprovals(storage.getMaterialApprovals());
    setUtilizations(storage.getUtilizations());
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleLoginSuccess = (user: User) => {
    storage.setUser(user);
    setCurrentUser(user);
    refreshData();
    setCurrentRoute('dashboard');
    showToast(`Selamat datang kembali, ${user.name}!`);
  };

  const handleLogout = () => {
    if (confirm('Apakah Anda yakin ingin keluar dari sistem?')) {
      storage.setUser(null);
      setCurrentUser(null);
      refreshData();
      setCurrentRoute('login');
      showToast('Anda telah berhasil keluar.');
    }
  };

  // Auto-logout after 15 minutes of inactivity
  const inactivityTimerRef = useRef<NodeJS.Timeout | null>(null);

  const resetInactivityTimer = useCallback(() => {
    if (inactivityTimerRef.current) {
      clearTimeout(inactivityTimerRef.current);
    }
    // Set for 15 minutes = 15 * 60 * 1000 = 900000 ms
    inactivityTimerRef.current = setTimeout(() => {
      if (currentUser) {
        storage.setUser(null);
        setCurrentUser(null);
        refreshData();
        setCurrentRoute('login');
        showToast('Sesi Anda telah berakhir karena tidak ada aktivitas (Auto-Logout).');
      }
    }, 900000);
  }, [currentUser]);

  useEffect(() => {
    setupFirebaseSync(refreshData);
  }, []);

  useEffect(() => {
    if (!currentUser) return; // Don't track if not logged in

    const events = ['mousemove', 'keydown', 'wheel', 'touchstart', 'click'];
    
    const handleActivity = () => {
      resetInactivityTimer();
    };

    events.forEach((event) => {
      window.addEventListener(event, handleActivity);
    });

    // Start timer initially
    resetInactivityTimer();

    return () => {
      events.forEach((event) => {
        window.removeEventListener(event, handleActivity);
      });
      if (inactivityTimerRef.current) {
        clearTimeout(inactivityTimerRef.current);
      }
    };
  }, [currentUser, resetInactivityTimer]);

  const navigate = (route: string, id?: string) => {
    // Route guard for role instansi & konsultan (Dashboard & Document View only, creation/edit blocked)
    if (currentUser?.role === 'instansi' || currentUser?.role === 'konsultan') {
      const allowedRoutes = [
        'dashboard',
        'laporan-harian.show',
        'reports.show',
        'rfw.show',
        'material-approval.show',
        'bap.show',
      ];
      if (!allowedRoutes.includes(route)) {
        showToast('Akses Terbatas: Role Anda hanya memiliki hak monitoring dokumen dan pengisian catatan supervisi.');
        setCurrentRoute('dashboard');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }

    // Route guard for non-superusers accessing Master & User Management
    if (
      currentUser?.role !== 'superuser' &&
      (route === 'projects.index' || route === 'users.index' || route === 'reports.material-usage')
    ) {
      showToast('Akses Terbatas: Hanya Superuser (Admin) yang dapat mengakses modul ini.');
      setCurrentRoute('dashboard');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setCurrentRoute(route);
    setActiveId(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Projects Handlers
  const handleSaveProject = (proj: ProjectProfile) => {
    storage.saveProject(proj);
    setProjects(storage.getProjects());
    showToast('Profil Proyek berhasil disimpan!');
  };

  const handleDeleteProject = (id: string) => {
    storage.deleteProject(id);
    setProjects(storage.getProjects());
    showToast('Profil Proyek berhasil dihapus.');
  };

  const handleSetDefaultProject = (id: string) => {
    storage.setDefaultProject(id);
    setProjects(storage.getProjects());
    showToast('Proyek default berhasil diatur!');
  };

  // Laporan Harian Handlers
  const handleSaveReport = (newReport: LaporanHarian) => {
    storage.saveLaporanHarian(newReport);
    setReports(storage.getLaporanHarian());
    showToast('Laporan Harian berhasil disimpan!');
  };

  const handleDeleteReport = (id: string) => {
    storage.deleteLaporanHarian(id);
    setReports(storage.getLaporanHarian());
    showToast('Laporan Harian berhasil dihapus.');
    if (
      (currentRoute === 'laporan-harian.show' || currentRoute === 'reports.show') &&
      activeId === id
    ) {
      navigate('laporan-harian.riwayat');
    }
  };

  // Request For Work (RFW) Handlers
  const handleSaveRfw = (newRfw: RequestForWork) => {
    storage.saveRfw(newRfw);
    setRfws(storage.getRfws());
    showToast('Request For Work (RFW) berhasil disimpan!');
  };

  const handleDeleteRfw = (id: string) => {
    storage.deleteRfw(id);
    setRfws(storage.getRfws());
    showToast('Request For Work (RFW) berhasil dihapus.');
    if ((currentRoute === 'rfw.show' || currentRoute === 'bap.show') && activeId === id) {
      navigate('rfw.index');
    }
  };

  // Request For Information (RFI) Handlers
  const handleSaveRfi = (newRfi: RequestForInformation) => {
    storage.saveRfi(newRfi);
    setRfis(storage.getRfis());
    showToast('Permintaan Informasi (RFI) berhasil disimpan!');
  };

  const handleDeleteRfi = (id: string) => {
    storage.deleteRfi(id);
    setRfis(storage.getRfis());
    showToast('Dokumen RFI berhasil dihapus.');
    if (currentRoute === 'rfi.show' && activeId === id) {
      navigate('rfi.index');
    }
  };

  // Material Approval Handlers
  const handleSaveApproval = (newApproval: MaterialApproval) => {
    storage.saveMaterialApproval(newApproval);
    setApprovals(storage.getMaterialApprovals());
    showToast('Material Approval berhasil disimpan!');
  };

  const handleDeleteApproval = (id: string) => {
    storage.deleteMaterialApproval(id);
    setApprovals(storage.getMaterialApprovals());
    showToast('Material Approval berhasil dihapus.');
    if (
      (currentRoute === 'material-approval.show' || currentRoute === 'utilization.show') &&
      activeId === id
    ) {
      navigate('material-approval.index');
    }
  };

  // Utilization Handlers
  const handleSaveUtilization = (newUtil: UtilizationReport) => {
    storage.saveUtilization(newUtil);
    setUtilizations(storage.getUtilizations());
    showToast('Utilization Report berhasil disimpan!');
  };

  const handleDeleteUtilization = (id: string) => {
    storage.deleteUtilization(id);
    setUtilizations(storage.getUtilizations());
    showToast('Utilization Report berhasil dihapus.');
    if (currentRoute === 'utilization.show' && activeId === id) {
      navigate('material-approval.index');
    }
  };

  // If not logged in, show Login view
  if (!currentUser) {
    return <LoginView onLoginSuccess={handleLoginSuccess} />;
  }

  // Determine Title based on current route
  let pageTitle = 'Dashboard Utama';
  if (currentRoute === 'projects.index') pageTitle = 'Master Profil Proyek & Kop Surat';
  else if (currentRoute === "laporan-mingguan.index") pageTitle = "Laporan Mingguan (A4)";
  else if (currentRoute === "laporan-mingguan.create") pageTitle = "Buat Laporan Mingguan Baru";
  else if (currentRoute === "laporan-mingguan.show") pageTitle = "Preview Cetak Laporan Mingguan";
  else if (currentRoute === 'laporan-harian.create' || currentRoute === 'reports.create')
    pageTitle = 'Buat Laporan Harian Baru';
  else if (currentRoute === 'laporan-harian.edit') pageTitle = 'Edit Laporan Harian';
  else if (currentRoute === 'laporan-harian.riwayat' || currentRoute === 'reports.riwayat')
    pageTitle = 'Riwayat Laporan Harian';
  else if (currentRoute === 'laporan-harian.show' || currentRoute === 'reports.show')
    pageTitle = 'Detail & Cetak Laporan Harian';
  else if (currentRoute === 'rfw.create' || currentRoute === 'bap.create') pageTitle = 'Buat Request For Work (RFW)';
  else if (currentRoute === 'rfw.edit') pageTitle = 'Edit Request For Work (RFW)';
  else if (currentRoute === 'rfw.index' || currentRoute === 'bap.index') pageTitle = 'Riwayat Request For Work (RFW)';
  else if (currentRoute === 'rfw.show' || currentRoute === 'bap.show') pageTitle = 'Detail Request For Work (RFW)';
  else if (currentRoute === 'rfi.create') pageTitle = 'Buat Permintaan Informasi (RFI)';
  else if (currentRoute === 'rfi.index') pageTitle = 'Daftar Permintaan Informasi (RFI)';
  else if (currentRoute === 'rfi.show') pageTitle = 'Detail Permintaan Informasi (RFI)';
  else if (currentRoute === 'material-approval.create' || currentRoute === 'utilization.create')
    pageTitle = 'Ajukan Material Approval (Persetujuan Material)';
  else if (currentRoute === 'material-approval.edit')
    pageTitle = 'Edit Material Approval';
  else if (currentRoute === 'material-approval.index' || currentRoute === 'utilization.index')
    pageTitle = 'Daftar Material Approval (Persetujuan Material)';
  else if (currentRoute === 'material-approval.show' || currentRoute === 'utilization.show')
    pageTitle = 'Detail Persetujuan Material Approval';
  else if (currentRoute === 'users.index')
    pageTitle = 'Manajemen User & Hak Akses Akun';
  else if (currentRoute === 'reports.material-usage')
    pageTitle = 'Report Penggunaan Material Harian (Superuser)';

  const selectedReport = reports.find((r) => r.id === activeId) || reports[0];
  const selectedRfw = rfws.find((r) => r.id === activeId) || rfws[0];
  const selectedRfi = rfis.find((r) => r.id === activeId) || rfis[0];
  const selectedApproval = approvals.find((a) => a.id === activeId) || approvals[0];
  const selectedUtil = utilizations.find((u) => u.id === activeId) || utilizations[0];

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-200 flex flex-col font-sans antialiased selection:bg-sky-500/30 selection:text-sky-200">
      {/* Toast notification */}
      {toastMessage && (
        <div className="fixed bottom-12 right-5 z-50 bg-slate-900/95 backdrop-blur-md text-slate-100 px-3.5 py-2.5 rounded-lg shadow-xl text-xs font-mono font-semibold flex items-center gap-2 border border-sky-500/40 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
          <span>{toastMessage}</span>
        </div>
      )}

      <div className="flex-1 flex min-h-screen">
        {/* Sidebar */}
        <Sidebar
          currentRoute={currentRoute}
          navigate={navigate}
          currentUser={currentUser}
          onLogout={handleLogout}
          isOpenMobile={isOpenMobile}
          setIsOpenMobile={setIsOpenMobile}
        />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 lg:pl-64">
          <Header
            title={pageTitle}
            onOpenMobileNav={() => setIsOpenMobile(true)}
          />

          <main className="flex-1 p-3.5 sm:p-6 max-w-7xl w-full mx-auto pb-16">
            {currentRoute === 'dashboard' && (
              <DashboardView
                currentUser={currentUser}
                reports={reports}
                rfws={rfws}
                approvals={approvals}
                utilizations={utilizations}
                projects={projects}
                navigate={navigate}
                onSaveReport={handleSaveReport}
                onDeleteReport={handleDeleteReport}
                onDeleteRfw={handleDeleteRfw}
                onDeleteApproval={handleDeleteApproval}
                onDeleteUtilization={handleDeleteUtilization}
              />
            )}

            {currentRoute === 'projects.index' && (
              <ProjectProfileView
                projects={storage.getAllProjects()}
                onSaveProject={handleSaveProject}
                onDeleteProject={handleDeleteProject}
                navigate={navigate}
              />
            )}

            {(currentRoute === 'laporan-harian.create' || currentRoute === 'reports.create') && (
              <LaporanHarianCreateView
                projects={projects}
                defaultProjectId={activeId}
                onSaveReport={handleSaveReport}
                navigate={navigate}
              />
            )}

            {currentRoute === 'laporan-harian.edit' && selectedReport && (
              <LaporanHarianCreateView
                projects={projects}
                editingReport={selectedReport}
                onSaveReport={handleSaveReport}
                navigate={navigate}
              />
            )}

            {(currentRoute === 'laporan-harian.riwayat' || currentRoute === 'reports.riwayat') && (
              <LaporanHarianRiwayatView
                reports={reports}
                projects={projects}
                onDeleteReport={handleDeleteReport}
                navigate={navigate}
              />
            )}

            {currentRoute === "laporan-mingguan.index" && (
              <LaporanMingguanIndexView
                navigate={navigate}
                currentUser={currentUser}
              />
            )}
            {currentRoute === "laporan-mingguan.create" && (
              <LaporanMingguanCreateView
                navigate={navigate}
              />
            )}
            {currentRoute === "laporan-mingguan.show" && (
              <LaporanMingguanShowView
                id={activeId || ""}
                navigate={navigate}
              />
            )}

            {(currentRoute === 'laporan-harian.show' || currentRoute === 'reports.show') &&
              selectedReport && (
                <LaporanHarianShowView
                  report={selectedReport}
                  navigate={navigate}
                />
              )}

            {(currentRoute === 'rfw.create' || currentRoute === 'bap.create') && (
              <RfwCreateView
                projects={projects}
                defaultProjectId={activeId}
                onSaveRfw={handleSaveRfw}
                navigate={navigate}
              />
            )}

            {currentRoute === 'rfw.edit' && selectedRfw && (
              <RfwCreateView
                projects={projects}
                editingRfw={selectedRfw}
                onSaveRfw={handleSaveRfw}
                navigate={navigate}
              />
            )}

            {(currentRoute === 'rfw.index' || currentRoute === 'bap.index') && (
              <RfwIndexView
                rfws={rfws}
                projects={projects}
                navigate={navigate}
                onDeleteRfw={handleDeleteRfw}
              />
            )}

            {(currentRoute === 'rfw.show' || currentRoute === 'bap.show') && selectedRfw && (
              <RfwShowView
                rfw={selectedRfw}
                navigate={navigate}
                onDeleteRfw={handleDeleteRfw}
              />
            )}

            {currentRoute === 'rfi.create' && (
              <RfiCreateView
                projects={projects}
                initialRfi={activeId ? selectedRfi : undefined}
                onSaveRfi={handleSaveRfi}
                navigate={navigate}
              />
            )}

            {currentRoute === 'rfi.index' && (
              <RfiIndexView
                rfis={rfis}
                onDeleteRfi={handleDeleteRfi}
                navigate={navigate}
              />
            )}

            {currentRoute === 'rfi.show' && selectedRfi && (
              <RfiShowView
                rfi={selectedRfi}
                navigate={navigate}
              />
            )}

            {(currentRoute === 'material-approval.create' || currentRoute === 'utilization.create') && (
              <MaterialApprovalCreateView
                projects={projects}
                onSaveApproval={handleSaveApproval}
                navigate={navigate}
              />
            )}

            {currentRoute === 'material-approval.edit' && selectedApproval && (
              <MaterialApprovalCreateView
                projects={projects}
                existingApproval={selectedApproval}
                onSaveApproval={handleSaveApproval}
                navigate={navigate}
              />
            )}

            {(currentRoute === 'material-approval.index' || currentRoute === 'utilization.index') && (
              <MaterialApprovalIndexView
                approvals={approvals}
                projects={projects}
                onDeleteApproval={handleDeleteApproval}
                navigate={navigate}
              />
            )}

            {(currentRoute === 'material-approval.show' || currentRoute === 'utilization.show') &&
              selectedApproval && (
                <MaterialApprovalShowView
                  approval={selectedApproval}
                  onUpdateApproval={handleSaveApproval}
                  navigate={navigate}
                />
              )}

            {currentRoute === 'users.index' && (
              <UserManagementView
                currentUser={currentUser}
                onUserChanged={() => {
                  setCurrentUser(storage.getUser());
                  refreshData();
                }}
                onNavigateDashboard={() => navigate('dashboard')}
              />
            )}

            {currentRoute === 'reports.material-usage' && (
              <MaterialUsageReportView
                currentUser={currentUser}
                projects={projects}
              />
            )}
          </main>

          {/* High Density System Status Bar */}
          <footer className="fixed bottom-0 left-0 lg:left-64 right-0 h-8 bg-slate-950/90 backdrop-blur-md border-t border-slate-800/80 px-4 flex items-center justify-between text-[10px] font-mono text-slate-400 z-20">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <span className="text-slate-300">PT. FAIRA YUMN ATMAJAYA</span>
              </div>
              <span className="hidden sm:inline text-slate-600">|</span>
              <span className="hidden sm:inline">
                PROYEK: <strong className="text-sky-400">{projects.length}</strong>
              </span>
              <span className="hidden sm:inline text-slate-600">|</span>
              <span className="hidden sm:inline">
                LAPORAN HARIAN: <strong className="text-emerald-400">{reports.length}</strong>
              </span>
              <span className="hidden md:inline text-slate-600">|</span>
              <span className="hidden md:inline">
                STATUS: <strong className="text-emerald-400">READY // HIGH DENSITY</strong>
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-slate-500 hidden sm:inline">QUALITY, SAFETY, RELIABILITY</span>
              <span className="text-sky-400 font-bold">v2.0</span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

export default App;
