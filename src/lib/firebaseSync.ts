import { collection, onSnapshot, doc, setDoc, deleteDoc, getDocs } from 'firebase/firestore';
import { db } from './firebase';
import { storage } from '../utils/storage';
import { 
  User, ProjectProfile, CompanySettings, LaporanHarian, RequestForWork,
  RequestForInformation, MaterialApproval, UtilizationReport, LaporanMingguan
} from '../types';

let isSyncing = false;

export function setupFirebaseSync(refreshData: () => void) {
  if (isSyncing) return;
  isSyncing = true;

  // 1. Monkey-patch storage write methods to also write to Firebase
  const originalSaveUser = storage.saveUser.bind(storage);
  storage.saveUser = (user: User) => {
    originalSaveUser(user);
    setDoc(doc(db, 'users', user.id), user).catch(console.error);
  };
  const originalDeleteUser = storage.deleteUser.bind(storage);
  storage.deleteUser = (id: string) => {
    originalDeleteUser(id);
    deleteDoc(doc(db, 'users', id)).catch(console.error);
  };

  const originalSaveCompanySettings = storage.saveCompanySettings.bind(storage);
  storage.saveCompanySettings = (settings: CompanySettings) => {
    originalSaveCompanySettings(settings);
    setDoc(doc(db, 'company_settings', 'main'), settings).catch(console.error);
  };
  const originalSetCompanySettings = storage.setCompanySettings.bind(storage);
  storage.setCompanySettings = (settings: CompanySettings) => {
    originalSetCompanySettings(settings);
    setDoc(doc(db, 'company_settings', 'main'), settings).catch(console.error);
  };

  const originalSaveProject = storage.saveProject.bind(storage);
  storage.saveProject = (project: ProjectProfile) => {
    originalSaveProject(project);
    setDoc(doc(db, 'projects', project.id), project).catch(console.error);
  };
  const originalDeleteProject = storage.deleteProject.bind(storage);
  storage.deleteProject = (id: string) => {
    originalDeleteProject(id);
    deleteDoc(doc(db, 'projects', id)).catch(console.error);
  };

  const originalSaveLaporanHarian = storage.saveLaporanHarian.bind(storage);
  storage.saveLaporanHarian = (report: LaporanHarian) => {
    originalSaveLaporanHarian(report);
    setDoc(doc(db, 'laporan_harian', report.id), report).catch(console.error);
  };
  const originalDeleteLaporanHarian = storage.deleteLaporanHarian.bind(storage);
  storage.deleteLaporanHarian = (id: string) => {
    originalDeleteLaporanHarian(id);
    deleteDoc(doc(db, 'laporan_harian', id)).catch(console.error);
  };

  const originalSaveRfw = storage.saveRfw.bind(storage);
  storage.saveRfw = (rfw: RequestForWork) => {
    originalSaveRfw(rfw);
    setDoc(doc(db, 'rfw', rfw.id), rfw).catch(console.error);
  };
  const originalDeleteRfw = storage.deleteRfw.bind(storage);
  storage.deleteRfw = (id: string) => {
    originalDeleteRfw(id);
    deleteDoc(doc(db, 'rfw', id)).catch(console.error);
  };

  const originalSaveRfi = storage.saveRfi.bind(storage);
  storage.saveRfi = (rfi: RequestForInformation) => {
    originalSaveRfi(rfi);
    setDoc(doc(db, 'rfi', rfi.id), rfi).catch(console.error);
  };
  const originalDeleteRfi = storage.deleteRfi.bind(storage);
  storage.deleteRfi = (id: string) => {
    originalDeleteRfi(id);
    deleteDoc(doc(db, 'rfi', id)).catch(console.error);
  };

  const originalSaveMaterialApproval = storage.saveMaterialApproval.bind(storage);
  storage.saveMaterialApproval = (approval: MaterialApproval) => {
    originalSaveMaterialApproval(approval);
    setDoc(doc(db, 'material_approvals', approval.id), approval).catch(console.error);
  };
  const originalDeleteMaterialApproval = storage.deleteMaterialApproval.bind(storage);
  storage.deleteMaterialApproval = (id: string) => {
    originalDeleteMaterialApproval(id);
    deleteDoc(doc(db, 'material_approvals', id)).catch(console.error);
  };

  const originalSaveUtilization = storage.saveUtilization.bind(storage);
  storage.saveUtilization = (util: UtilizationReport) => {
    originalSaveUtilization(util);
    setDoc(doc(db, 'utilizations', util.id), util).catch(console.error);
  };
  const originalDeleteUtilization = storage.deleteUtilization.bind(storage);
  storage.deleteUtilization = (id: string) => {
    originalDeleteUtilization(id);
    deleteDoc(doc(db, 'utilizations', id)).catch(console.error);
  };

  const originalSaveLaporanMingguan = storage.saveLaporanMingguan.bind(storage);
  storage.saveLaporanMingguan = (report: LaporanMingguan) => {
    originalSaveLaporanMingguan(report);
    setDoc(doc(db, 'laporan_mingguan', report.id), report).catch(console.error);
  };
  const originalDeleteLaporanMingguan = storage.deleteLaporanMingguan.bind(storage);
  storage.deleteLaporanMingguan = (id: string) => {
    originalDeleteLaporanMingguan(id);
    deleteDoc(doc(db, 'laporan_mingguan', id)).catch(console.error);
  };

  const collections = [
    { name: 'users', setter: storage.setUsers, getter: storage.getUsers },
    { name: 'projects', setter: storage.setProjects, getter: storage.getAllProjects },
    { name: 'laporan_harian', setter: storage.setLaporanHarian, getter: storage.getAllLaporanHarian },
    { name: 'laporan_mingguan', setter: storage.setLaporanMingguan, getter: storage.getAllLaporanMingguan },
    { name: 'rfw', setter: storage.setRfws, getter: storage.getAllRfws },
    { name: 'rfi', setter: storage.setRfis, getter: storage.getAllRfis },
    { name: 'material_approvals', setter: storage.setMaterialApprovals, getter: storage.getAllMaterialApprovals },
    { name: 'utilizations', setter: storage.setUtilizations, getter: storage.getAllUtilizations }
  ];

  collections.forEach(col => {
    onSnapshot(collection(db, col.name), (snapshot) => {
      const items: any[] = [];
      snapshot.forEach(doc => items.push(doc.data()));
      
      if (items.length > 0 || snapshot.docChanges().length > 0) {
        col.setter.call(storage, items);
        refreshData();
      } else {
        // Migration: If firestore is empty, and local is NOT empty, push local to firestore!
        const localItems = col.getter.call(storage);
        if (localItems && localItems.length > 0) {
          localItems.forEach((item: any) => {
            if(item.id) setDoc(doc(db, col.name, item.id), item).catch(console.error);
          });
        }
      }
    });
  });

  onSnapshot(doc(db, 'company_settings', 'main'), (docSnap) => {
    if (docSnap.exists()) {
      storage.setCompanySettings(docSnap.data() as any);
      refreshData();
    } else {
      const localSettings = storage.getCompanySettings();
      if (localSettings) {
        setDoc(doc(db, 'company_settings', 'main'), localSettings).catch(console.error);
      }
    }
  });
}
