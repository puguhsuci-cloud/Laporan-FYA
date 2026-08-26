import {
  ProjectProfile,
  LaporanHarian,
  RequestForWork,
  MaterialApproval,
  RequestForInformation,
  UtilizationReport,
  CompanySettings,
  User,
  UserRole,
} from '../types';
import {
  initialProjects,
  initialLaporanHarian,
  initialRfws,
  initialMaterialApprovals,
  initialRfis,
  initialUtilizations,
  initialCompanySettings,
  initialUsers,
} from '../data/seedData';

const PROJECTS_KEY = 'faira_projects_v2';
const LAPORAN_HARIAN_KEY = 'faira_laporan_harian_v2';
const RFWS_KEY = 'faira_rfw_v2';
const RFIS_KEY = 'faira_rfis_v2';
const BAPS_KEY = 'faira_baps_v2'; // backward compatibility
const MATERIAL_APPROVALS_KEY = 'faira_material_approvals_v2';
const UTILIZATIONS_KEY = 'faira_utilizations_v2';
const USER_KEY = 'faira_user_v2';
const USERS_LIST_KEY = 'faira_users_list_v2';
const COMPANY_SETTINGS_KEY = 'faira_company_settings_v2';

export const storage = {
  _filterByAllowedProjects<T extends { project_id?: string; nama_paket?: string; nama_proyek?: string; nama_kontrak?: string }>(items: T[]): T[] {
    const currentUser = this.getUser();
    if (currentUser && currentUser.role !== 'superuser') {
      const allowed = Array.isArray(currentUser.allowed_projects) && currentUser.allowed_projects.length > 0
        ? currentUser.allowed_projects
        : ['proj-1'];
      
      const allProjects = this.getAllProjects();
      const allowedNames = allProjects
        .filter((p) => allowed.includes(p.id))
        .map((p) => (p.nama_proyek || '').toLowerCase().trim());

      return items.filter((item) => {
        const pid = item.project_id || 'proj-1';
        if (allowed.includes(pid)) return true;
        
        const title = (item.nama_paket || item.nama_proyek || item.nama_kontrak || '').toLowerCase().trim();
        if (title && allowedNames.some((an) => an && (title.includes(an) || an.includes(title)))) {
          return true;
        }
        return false;
      });
    }
    return items;
  },

  // Auth & User Management
  getUser(): User | null {
    const raw = localStorage.getItem(USER_KEY);
    if (!raw) {
      return null;
    }
    try {
      const u: User = JSON.parse(raw);
      if (u) {
        // Sync with real-time users list from storage so any permission/allowed_projects updates take effect immediately
        const allUsers = this.getUsers();
        const freshUser = allUsers.find(
          (user) => user.id === u.id || user.email.toLowerCase() === u.email.toLowerCase()
        );
        const active = freshUser || u;
        const validRoles: UserRole[] = ['superuser', 'user', 'konsultan', 'instansi'];
        active.role = validRoles.includes(active.role) ? active.role : 'user';
        if (!active.password) {
          if (active.role === 'superuser') active.password = 'admin123';
          else if (active.role === 'konsultan') active.password = 'konsultan123';
          else if (active.role === 'instansi') active.password = 'ppk123';
          else active.password = 'user123';
        }
        return active;
      }
      return u;
    } catch {
      return null;
    }
  },

  setUser(user: User | null): void {
    if (user) {
      const validRoles: UserRole[] = ['superuser', 'user', 'konsultan', 'instansi'];
      user.role = validRoles.includes(user.role) ? user.role : 'user';
      if (!user.password) {
        if (user.role === 'superuser') user.password = 'admin123';
        else if (user.role === 'konsultan') user.password = 'konsultan123';
        else if (user.role === 'instansi') user.password = 'ppk123';
        else user.password = 'user123';
      }
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  },

  getUsers(): User[] {
    const raw = localStorage.getItem(USERS_LIST_KEY);
    if (!raw) {
      this.setUsers(initialUsers);
      return initialUsers;
    }
    try {
      const parsed: User[] = JSON.parse(raw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        this.setUsers(initialUsers);
        return initialUsers;
      }
      const validRoles: UserRole[] = ['superuser', 'user', 'konsultan', 'instansi'];
      const sanitized: User[] = parsed.map((u) => {
        const normalizedRole: UserRole = validRoles.includes(u.role) ? u.role : 'user';
        let defaultPass = 'user123';
        if (normalizedRole === 'superuser') defaultPass = 'admin123';
        else if (normalizedRole === 'konsultan') defaultPass = 'konsultan123';
        else if (normalizedRole === 'instansi') defaultPass = 'ppk123';

        return {
          ...u,
          role: normalizedRole,
          password: u.password !== undefined && u.password !== null && u.password !== '' ? u.password : defaultPass,
        };
      });

      // If there are seed users not yet in storage or needing sync, update them
      let hasNewSeed = false;
      initialUsers.forEach((seed) => {
        const existingIdx = sanitized.findIndex(
          (u) => u.email.trim().toLowerCase() === seed.email.trim().toLowerCase() || u.id === seed.id
        );
        if (existingIdx === -1) {
          sanitized.push(seed);
          hasNewSeed = true;
        } else if (seed.password && seed.password !== 'user123' && seed.password !== 'admin123' && seed.password !== 'konsultan123' && seed.password !== 'ppk123') {
          // Sync specific custom password if defined
          if (sanitized[existingIdx].password !== seed.password) {
            sanitized[existingIdx].password = seed.password;
            hasNewSeed = true;
          }
        }
      });
      if (hasNewSeed) {
        this.setUsers(sanitized);
      }

      return sanitized;
    } catch {
      this.setUsers(initialUsers);
      return initialUsers;
    }
  },

  setUsers(users: User[]): void {
    localStorage.setItem(USERS_LIST_KEY, JSON.stringify(users));
  },

  saveUser(user: User): void {
    const users = this.getUsers();
    if (!user.id) {
      user.id = `usr-${Date.now()}`;
    }
    const validRoles: UserRole[] = ['superuser', 'user', 'konsultan', 'instansi'];
    user.role = validRoles.includes(user.role) ? user.role : 'user';
    if (!user.password || user.password.trim() === '') {
      if (user.role === 'superuser') user.password = 'admin123';
      else if (user.role === 'konsultan') user.password = 'konsultan123';
      else if (user.role === 'instansi') user.password = 'ppk123';
      else user.password = 'user123';
    }
    user.email = user.email.trim();

    const idx = users.findIndex((u) => u.id === user.id);
    if (idx >= 0) {
      users[idx] = user;
    } else {
      const emailIdx = users.findIndex((u) => u.email.toLowerCase() === user.email.toLowerCase());
      if (emailIdx >= 0) {
        users[emailIdx] = user;
      } else {
        users.push(user);
      }
    }
    this.setUsers(users);

    // If updating currently logged in user, refresh active session
    const current = this.getUser();
    if (current && (current.id === user.id || current.email.toLowerCase() === user.email.toLowerCase())) {
      this.setUser(user);
    }
  },

  deleteUser(id: string): void {
    const users = this.getUsers().filter((u) => u.id !== id);
    if (users.length === 0) {
      this.setUsers(initialUsers);
    } else {
      this.setUsers(users);
    }
  },

  // Company Settings & Kop Surat
  getCompanySettings(): CompanySettings {
    const raw = localStorage.getItem(COMPANY_SETTINGS_KEY);
    if (!raw) {
      this.setCompanySettings(initialCompanySettings);
      return initialCompanySettings;
    }
    try {
      const parsed = JSON.parse(raw);
      return { ...initialCompanySettings, ...parsed };
    } catch {
      return initialCompanySettings;
    }
  },

  setCompanySettings(settings: CompanySettings): void {
    localStorage.setItem(COMPANY_SETTINGS_KEY, JSON.stringify(settings));
  },

  saveCompanySettings(settings: CompanySettings): void {
    this.setCompanySettings(settings);
  },

  setKopSuratImage(imageDataUrl: string | null): void {
    const current = this.getCompanySettings();
    current.kop_surat_image = imageDataUrl;
    this.setCompanySettings(current);
  },

  // Project Profiles (Master Data)
  getAllProjects(): ProjectProfile[] {
    const raw = localStorage.getItem(PROJECTS_KEY);
    if (!raw) {
      this.setProjects(initialProjects);
      return initialProjects;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return initialProjects;
    }
  },

  getProjects(): ProjectProfile[] {
    const allProjects = this.getAllProjects();
    const currentUser = this.getUser();
    
    if (currentUser && currentUser.role !== 'superuser') {
      const allowed = Array.isArray(currentUser.allowed_projects) && currentUser.allowed_projects.length > 0
        ? currentUser.allowed_projects
        : ['proj-1'];
      
      const filtered = allProjects.filter((p) => allowed.includes(p.id));
      return filtered.length > 0 ? filtered : (allProjects.length > 0 ? [allProjects[0]] : []);
    }

    return allProjects;
  },

  setProjects(projects: ProjectProfile[]): void {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  },

  getProjectById(id: string): ProjectProfile | undefined {
    return this.getAllProjects().find((p) => p.id === id); // Use getAllProjects for safety when fetching by ID
  },

  getDefaultProject(): ProjectProfile {
    const projects = this.getProjects(); // Use filtered
    const def = projects.find((p) => p.is_default);
    return def || projects[0] || this.getAllProjects()[0];
  },

  setDefaultProject(id: string): void {
    const projects = this.getAllProjects();
    projects.forEach((p) => {
      p.is_default = p.id === id;
    });
    this.setProjects(projects);
  },

  saveProject(project: ProjectProfile): void {
    const projects = this.getAllProjects();
    const existingIndex = projects.findIndex((p) => p.id === project.id);
    
    // If marked as default, unset others
    if (project.is_default) {
      projects.forEach((p) => {
        if (p.id !== project.id) p.is_default = false;
      });
    }

    if (existingIndex >= 0) {
      projects[existingIndex] = project;
    } else {
      projects.unshift(project);
    }
    this.setProjects(projects);
  },

  deleteProject(id: string): void {
    let projects = this.getAllProjects().filter((p) => p.id !== id);
    if (projects.length > 0 && !projects.some(p => p.is_default)) {
      projects[0].is_default = true;
    }
    this.setProjects(projects);
  },

  // Laporan Harian
  getAllLaporanHarian(): LaporanHarian[] {
    const raw = localStorage.getItem(LAPORAN_HARIAN_KEY);
    if (!raw) {
      this.setLaporanHarian(initialLaporanHarian);
      return initialLaporanHarian;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return initialLaporanHarian;
    }
  },

  getLaporanHarian(): LaporanHarian[] {
    const items = this.getAllLaporanHarian();
    return this._filterByAllowedProjects(items);
  },

  setLaporanHarian(reports: LaporanHarian[]): void {
    localStorage.setItem(LAPORAN_HARIAN_KEY, JSON.stringify(reports));
  },

  getLaporanHarianById(id: string): LaporanHarian | undefined {
    return this.getAllLaporanHarian().find((r) => r.id === id);
  },

  saveLaporanHarian(report: LaporanHarian): void {
    const reports = this.getAllLaporanHarian();
    const existingIndex = reports.findIndex((r) => r.id === report.id);
    if (existingIndex >= 0) {
      reports[existingIndex] = report;
    } else {
      reports.unshift(report);
    }
    this.setLaporanHarian(reports);
  },

  deleteLaporanHarian(id: string): void {
    const reports = this.getAllLaporanHarian().filter((r) => r.id !== id);
    this.setLaporanHarian(reports);
  },

  // Backward compatibility alias methods
  getReports(): LaporanHarian[] {
    return this.getLaporanHarian();
  },
  saveReport(report: LaporanHarian): void {
    this.saveLaporanHarian(report);
  },
  deleteReport(id: string): void {
    this.deleteLaporanHarian(id);
  },
  getReportById(id: string): LaporanHarian | undefined {
    return this.getLaporanHarianById(id);
  },

  // ==========================================
  // REQUEST FOR WORK (RFW)
  // (Replacing BAP with Request For Work)
  // ==========================================
  getAllRfws(): RequestForWork[] {
    const raw = localStorage.getItem(RFWS_KEY);
    if (!raw) {
      this.setRfws(initialRfws);
      return initialRfws;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return initialRfws;
    }
  },

  getRfws(): RequestForWork[] {
    const items = this.getAllRfws();
    return this._filterByAllowedProjects(items);
  },

  setRfws(rfws: RequestForWork[]): void {
    localStorage.setItem(RFWS_KEY, JSON.stringify(rfws));
  },

  getRfwById(id: string): RequestForWork | undefined {
    return this.getAllRfws().find((r) => r.id === id);
  },

  saveRfw(rfw: RequestForWork): void {
    const rfws = this.getAllRfws();
    const existingIndex = rfws.findIndex((r) => r.id === rfw.id);
    if (existingIndex >= 0) {
      rfws[existingIndex] = rfw;
    } else {
      rfws.unshift(rfw);
    }
    this.setRfws(rfws);
  },

  deleteRfw(id: string): void {
    const rfws = this.getAllRfws().filter((r) => r.id !== id);
    this.setRfws(rfws);
  },

  // ==========================================
  // REQUEST FOR INFORMATION (RFI)
  // ==========================================
  getAllRfis(): RequestForInformation[] {
    const raw = localStorage.getItem(RFIS_KEY);
    if (!raw) {
      this.setRfis(initialRfis);
      return initialRfis;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return initialRfis;
    }
  },

  getRfis(): RequestForInformation[] {
    const items = this.getAllRfis();
    return this._filterByAllowedProjects(items);
  },

  setRfis(rfis: RequestForInformation[]): void {
    localStorage.setItem(RFIS_KEY, JSON.stringify(rfis));
  },

  getRfiById(id: string): RequestForInformation | undefined {
    return this.getAllRfis().find((r) => r.id === id);
  },

  saveRfi(rfi: RequestForInformation): void {
    const list = this.getAllRfis();
    const existingIndex = list.findIndex((r) => r.id === rfi.id);
    if (existingIndex >= 0) {
      list[existingIndex] = rfi;
    } else {
      list.unshift(rfi);
    }
    this.setRfis(list);
  },

  deleteRfi(id: string): void {
    const list = this.getAllRfis().filter((r) => r.id !== id);
    this.setRfis(list);
  },

  // Backward-compatibility BAP aliases to keep any legacy code functioning smoothly
  getBaps(): RequestForWork[] {
    return this.getRfws();
  },
  setBaps(baps: any[]): void {
    this.setRfws(baps);
  },
  getBapById(id: string): RequestForWork | undefined {
    return this.getRfwById(id);
  },
  saveBap(bap: any): void {
    this.saveRfw(bap);
  },
  deleteBap(id: string): void {
    this.deleteRfw(id);
  },

  // ==========================================
  // MATERIAL APPROVAL (PERSETUJUAN MATERIAL)
  // ==========================================
  getAllMaterialApprovals(): MaterialApproval[] {
    const raw = localStorage.getItem(MATERIAL_APPROVALS_KEY);
    if (!raw) {
      this.setMaterialApprovals(initialMaterialApprovals);
      return initialMaterialApprovals;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return initialMaterialApprovals;
    }
  },

  getMaterialApprovals(): MaterialApproval[] {
    const items = this.getAllMaterialApprovals();
    return this._filterByAllowedProjects(items);
  },

  setMaterialApprovals(approvals: MaterialApproval[]): void {
    localStorage.setItem(MATERIAL_APPROVALS_KEY, JSON.stringify(approvals));
  },

  getMaterialApprovalById(id: string): MaterialApproval | undefined {
    return this.getAllMaterialApprovals().find((m) => m.id === id);
  },

  saveMaterialApproval(approval: MaterialApproval): void {
    const list = this.getAllMaterialApprovals();
    const existingIndex = list.findIndex((m) => m.id === approval.id);
    if (existingIndex >= 0) {
      list[existingIndex] = approval;
    } else {
      list.unshift(approval);
    }
    this.setMaterialApprovals(list);
  },

  deleteMaterialApproval(id: string): void {
    const list = this.getAllMaterialApprovals().filter((m) => m.id !== id);
    this.setMaterialApprovals(list);
  },

  // Utilization Reports (maintained for backward compatibility)
  getAllUtilizations(): UtilizationReport[] {
    const raw = localStorage.getItem(UTILIZATIONS_KEY);
    if (!raw) {
      this.setUtilizations(initialUtilizations);
      return initialUtilizations;
    }
    try {
      return JSON.parse(raw);
    } catch {
      return initialUtilizations;
    }
  },

  getUtilizations(): UtilizationReport[] {
    const items = this.getAllUtilizations();
    return this._filterByAllowedProjects(items);
  },

  setUtilizations(utils: UtilizationReport[]): void {
    localStorage.setItem(UTILIZATIONS_KEY, JSON.stringify(utils));
  },

  getUtilizationById(id: string): UtilizationReport | undefined {
    return this.getAllUtilizations().find((u) => u.id === id);
  },

  saveUtilization(util: UtilizationReport): void {
    const utils = this.getAllUtilizations();
    const existingIndex = utils.findIndex((u) => u.id === util.id);
    if (existingIndex >= 0) {
      utils[existingIndex] = util;
    } else {
      utils.unshift(util);
    }
    this.setUtilizations(utils);
  },

  deleteUtilization(id: string): void {
    const utils = this.getAllUtilizations().filter((u) => u.id !== id);
    this.setUtilizations(utils);
  },

  // Reset to seed data
  resetAll(): void {
    this.setCompanySettings(initialCompanySettings);
    this.setProjects(initialProjects);
    this.setLaporanHarian(initialLaporanHarian);
    this.setRfws(initialRfws);
    this.setRfis(initialRfis);
    this.setMaterialApprovals(initialMaterialApprovals);
    this.setUtilizations(initialUtilizations);
  },

  // --- Laporan Mingguan ---
  getAllLaporanMingguan(): import('../types').LaporanMingguan[] {
    const raw = localStorage.getItem('faira_laporan_mingguan');
    if (!raw) return [];
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  },

  getLaporanMingguan(): import('../types').LaporanMingguan[] {
    const items = this.getAllLaporanMingguan();
    return this._filterByAllowedProjects(items);
  },

  getLaporanMingguanById(id: string): import('../types').LaporanMingguan | undefined {
    return this.getAllLaporanMingguan().find((r) => r.id === id);
  },

  saveLaporanMingguan(report: import('../types').LaporanMingguan) {
    const reports = this.getAllLaporanMingguan();
    const existingIdx = reports.findIndex((r) => r.id === report.id);
    if (existingIdx >= 0) {
      reports[existingIdx] = report;
    } else {
      reports.unshift(report);
    }
    localStorage.setItem('faira_laporan_mingguan', JSON.stringify(reports));
  },

  deleteLaporanMingguan(id: string) {
    const reports = this.getAllLaporanMingguan().filter((r) => r.id !== id);
    localStorage.setItem('faira_laporan_mingguan', JSON.stringify(reports));
  }
};
