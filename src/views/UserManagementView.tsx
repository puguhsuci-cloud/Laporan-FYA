import React, { useState } from 'react';
import { Users, UserPlus, Shield, ShieldAlert, CheckCircle2, Trash2, Edit3, Key, Eye, EyeOff, Lock, ArrowLeft } from 'lucide-react';
import { User, UserRole, ProjectProfile } from '../types';
import { storage } from '../utils/storage';

interface UserManagementViewProps {
  currentUser: User | null;
  onUserChanged: () => void;
  onNavigateDashboard?: () => void;
}

export const UserManagementView: React.FC<UserManagementViewProps> = ({ currentUser, onUserChanged, onNavigateDashboard }) => {
  const [users, setUsers] = useState<User[]>(storage.getUsers());
  const [projects] = useState<ProjectProfile[]>(storage.getAllProjects());
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('user');
  const [jabatan, setJabatan] = useState('');
  const [instansi, setInstansi] = useState('PT. FAIRA YUMN ATMAJAYA');
  const [allowedProjects, setAllowedProjects] = useState<string[]>([]);

  const [showModalPassword, setShowModalPassword] = useState(false);
  const [visiblePasswordUserId, setVisiblePasswordUserId] = useState<string | null>(null);

  const isSuperuser = currentUser?.role === 'superuser';

  const refreshUsers = () => {
    setUsers(storage.getUsers());
    onUserChanged();
  };

  const handleOpenCreateModal = () => {
    if (!isSuperuser) {
      alert('Akses Ditolak: Hanya Superuser (Admin) yang dapat membuat akun pengguna baru.');
      return;
    }
    const allProj = storage.getAllProjects();
    setEditingUser(null);
    setName('');
    setEmail('');
    setPassword('user123');
    setRole('user');
    setJabatan('Pelaksana Lapangan');
    setInstansi('PT. FAIRA YUMN ATMAJAYA');
    setAllowedProjects(allProj.map((p) => p.id));
    setShowModalPassword(false);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (u: User) => {
    if (!isSuperuser) {
      alert('Akses Ditolak: Hanya Superuser (Admin) yang dapat mengedit hak akses.');
      return;
    }
    const allProj = storage.getAllProjects();
    setEditingUser(u);
    setName(u.name);
    setEmail(u.email);
    let defaultPass = 'user123';
    if (u.role === 'superuser') defaultPass = 'admin123';
    else if (u.role === 'konsultan') defaultPass = 'konsultan123';
    else if (u.role === 'instansi') defaultPass = 'ppk123';

    setPassword(u.password || defaultPass);
    setRole(u.role || 'user');
    setJabatan(u.jabatan || '');
    setInstansi(u.instansi || 'PT. FAIRA YUMN ATMAJAYA');
    setAllowedProjects(u.allowed_projects && u.allowed_projects.length > 0 ? u.allowed_projects : allProj.map((p) => p.id));
    setShowModalPassword(false);
    setIsModalOpen(true);
  };

  const handleSaveUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperuser) {
      alert('Akses Ditolak: Hanya Superuser (Admin) yang dapat menyimpan hak akses pengguna.');
      return;
    }

    if (!name.trim() || !email.trim() || !password.trim()) {
      alert('Mohon lengkapi nama, email/username, dan password pengguna.');
      return;
    }

    if (role !== 'superuser' && allowedProjects.length === 0) {
      alert('Mohon pilih setidaknya 1 proyek yang dapat diakses oleh user ini.');
      return;
    }

    const savedUser: User = {
      id: editingUser ? editingUser.id : `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password: password.trim(),
      role: role,
      jabatan: jabatan.trim(),
      instansi: instansi.trim(),
      allowed_projects: role === 'superuser' ? [] : allowedProjects,
    };

    storage.saveUser(savedUser);
    
    // If updating currently active user, update active session immediately
    if (currentUser && (currentUser.id === savedUser.id || currentUser.email.toLowerCase() === savedUser.email.toLowerCase())) {
      storage.setUser(savedUser);
    }

    setIsModalOpen(false);
    refreshUsers();
    onUserChanged();
  };

  const handleDeleteUser = (id: string, userName: string) => {
    if (!isSuperuser) {
      alert('Akses Ditolak: Hanya Superuser (Admin) yang dapat menghapus akun pengguna.');
      return;
    }

    if (currentUser?.id === id) {
      alert('Anda tidak dapat menghapus akun yang sedang aktif digunakan.');
      return;
    }

    if (confirm(`Apakah Anda yakin ingin menghapus akun user "${userName}"?`)) {
      storage.deleteUser(id);
      refreshUsers();
    }
  };

  const handleSwitchActiveProfile = (u: User) => {
    storage.setUser(u);
    onUserChanged();
    alert(`Berhasil beralih profil aktif ke: ${u.name} (${u.role.toUpperCase()})`);
  };

  const getRoleBadge = (r?: UserRole) => {
    switch (r) {
      case 'superuser':
        return (
          <span className="px-2.5 py-1 rounded bg-purple-500/20 text-purple-300 border border-purple-500/30 font-bold text-xs flex items-center gap-1.5 w-fit">
            <Shield className="w-3.5 h-3.5 text-purple-400" />
            <span>Superuser (Admin Full Akses)</span>
          </span>
        );
      case 'konsultan':
        return (
          <span className="px-2.5 py-1 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30 font-bold text-xs flex items-center gap-1.5 w-fit">
            <Shield className="w-3.5 h-3.5 text-amber-400" />
            <span>Konsultan (Approval Material & Catatan)</span>
          </span>
        );
      case 'instansi':
        return (
          <span className="px-2.5 py-1 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30 font-bold text-xs flex items-center gap-1.5 w-fit">
            <Shield className="w-3.5 h-3.5 text-sky-400" />
            <span>Instansi (PPKOM / Catatan Direksi)</span>
          </span>
        );
      case 'user':
      default:
        return (
          <span className="px-2.5 py-1 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold text-xs flex items-center gap-1.5 w-fit">
            <Users className="w-3.5 h-3.5 text-emerald-400" />
            <span>User (Pelaksana Lapangan / Input Pelaporan)</span>
          </span>
        );
    }
  };

  // If non-superuser accesses this screen directly
  if (!isSuperuser) {
    return (
      <div className="max-w-2xl mx-auto my-12 p-8 bg-[#111827] border border-rose-500/40 rounded-2xl shadow-2xl text-center space-y-4 font-mono">
        <div className="w-16 h-16 rounded-2xl bg-rose-500/10 text-rose-400 border border-rose-500/20 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <h2 className="text-lg font-bold text-rose-400">AKSES DITOLAK: HANYA SUPERUSER (ADMIN)</h2>
        <p className="text-xs text-slate-300 leading-relaxed">
          Hak akses membuat, mengubah, dan menghapus akun pengguna serta mengatur password hanya dimiliki oleh <strong>Superuser (Admin)</strong>.
          Sebagai <strong>User</strong>, Anda hanya memiliki hak akses untuk menginput modul pelaporan (Laporan Harian, RFW, &amp; Material Approval).
        </p>
        <div className="pt-2">
          <button
            onClick={onNavigateDashboard}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-400 text-xs font-bold transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Dashboard Pelaporan</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md">
        <div>
          <div className="flex items-center gap-2 text-purple-400 text-xs font-mono font-bold tracking-wider uppercase mb-1">
            <Shield className="w-4 h-4" />
            <span>MODUL OTORISASI &amp; MANAGEMENT USER</span>
          </div>
          <h1 className="text-xl font-bold text-slate-100 font-mono">
            MANAJEMEN HAK AKSES &amp; PASSWORD (2 ROLE)
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Kelola akun pengguna: <strong>Superuser (Admin Full Akses)</strong> dan <strong>User (Input Pelaporan Saja)</strong>.
          </p>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-md shadow-purple-950 cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          <span>BUAT USER &amp; PASSWORD BARU</span>
        </button>
      </div>

      {/* Role Privilege Reference Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
        <div className="bg-[#111827] p-4 rounded-xl border border-purple-500/30 space-y-2">
          <div className="font-bold text-purple-300 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-purple-400" />
              1. SUPERUSER (ADMIN)
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 font-bold border border-purple-500/30">
              FULL AKSES
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Akses tak terbatas ke seluruh sistem: Profil Proyek &amp; Kop Surat, Report Penggunaan Material, serta hak eksklusif <strong>membuat &amp; mengelola akun User + Password</strong>.
          </p>
        </div>

        <div className="bg-[#111827] p-4 rounded-xl border border-emerald-500/30 space-y-2">
          <div className="font-bold text-emerald-300 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <Users className="w-4 h-4 text-emerald-400" />
              2. USER (PELAPORAN)
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold border border-emerald-500/30">
              INPUT PELAPORAN
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            Hanya memiliki hak akses input &amp; cetak modul pelaporan lapangan: <strong>Laporan Harian</strong>, <strong>Request For Work (RFW)</strong>, dan <strong>Material Approval</strong>.
          </p>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-[#111827] rounded-xl border border-slate-800 overflow-hidden shadow-lg">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/40 font-mono">
          <div className="flex items-center gap-2 text-slate-200 font-bold text-sm">
            <Users className="w-4 h-4 text-purple-400" />
            <span>DAFTAR AKUN &amp; HAK AKSES PENGGUNA</span>
          </div>
          <span className="text-xs text-slate-400">Total: {users.length} Akun Terdaftar</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 text-[11px] uppercase">
              <tr>
                <th className="p-3">Nama Pengguna</th>
                <th className="p-3">Email &amp; Jabatan</th>
                <th className="p-3">Password (Kunci Akses)</th>
                <th className="p-3">Hak Akses (Role)</th>
                <th className="p-3 text-center">Status Sesi</th>
                <th className="p-3 text-right">Aksi Kelola</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {users.map((u) => {
                const isCurrentActive = currentUser?.id === u.id || currentUser?.email.toLowerCase() === u.email.toLowerCase();
                const isPasswordVisible = visiblePasswordUserId === u.id;
                const userPassword = u.password || (u.role === 'superuser' ? 'admin123' : 'user123');

                return (
                  <tr key={u.id} className={`hover:bg-slate-800/40 transition-colors ${isCurrentActive ? 'bg-purple-950/20' : ''}`}>
                    <td className="p-3">
                      <div className="font-bold text-slate-100">{u.name}</div>
                      <div className="text-[10px] text-slate-500">{u.instansi || 'PT. FAIRA YUMN ATMAJAYA'}</div>
                    </td>
                    <td className="p-3">
                      <div className="text-slate-200">{u.email}</div>
                      <div className="text-[10px] text-slate-500">{u.jabatan || '-'}</div>
                    </td>
                    <td className="p-3">
                      <div className="flex items-center gap-1.5">
                        <span className="bg-slate-950 px-2 py-0.5 rounded border border-slate-800 font-mono text-[11px] text-sky-300">
                          {isPasswordVisible ? userPassword : '••••••••'}
                        </span>
                        <button
                          type="button"
                          onClick={() => setVisiblePasswordUserId(isPasswordVisible ? null : (u.id || null))}
                          className="text-slate-500 hover:text-slate-300 p-1 cursor-pointer"
                          title={isPasswordVisible ? 'Sembunyikan password' : 'Lihat password'}
                        >
                          {isPasswordVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                        </button>
                      </div>
                    </td>
                    <td className="p-3">{getRoleBadge(u.role)}</td>
                    <td className="p-3 text-center">
                      {isCurrentActive ? (
                        <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold">
                          ✓ SESI AKTIF
                        </span>
                      ) : (
                        <button
                          onClick={() => handleSwitchActiveProfile(u)}
                          className="px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-sky-400 text-[10px] cursor-pointer"
                        >
                          Ganti Sesi ke Akun Ini
                        </button>
                      )}
                    </td>
                    <td className="p-3 text-right space-x-1">
                      <button
                        onClick={() => handleOpenEditModal(u)}
                        className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white cursor-pointer"
                        title="Edit User & Password"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      {users.length > 1 && (
                        <button
                          onClick={() => handleDeleteUser(u.id || '', u.name)}
                          className="p-1.5 rounded bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 cursor-pointer"
                          title="Hapus User"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal User Form */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-[#111827] border border-slate-800 rounded-xl shadow-2xl w-full max-w-lg p-5 font-mono text-xs space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2 text-purple-400 font-bold">
                <UserPlus className="w-4 h-4" />
                <span>{editingUser ? 'EDIT USER & HAK AKSES' : 'BUAT AKUN PENGGUNA & PASSWORD BARU'}</span>
              </div>
              <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white cursor-pointer">✕</button>
            </div>

            <form onSubmit={handleSaveUser} className="space-y-3">
              <div>
                <label className="block text-slate-400 mb-1 font-bold">Nama Lengkap *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Handrian Putra A."
                  required
                  className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-700 text-slate-200"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">Email (Identifier Akun) *</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. user@fairayumn.co.id"
                  required
                  className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-700 text-slate-200"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">Password Hak Akses *</label>
                <div className="relative">
                  <input
                    type={showModalPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Masukkan password..."
                    required
                    className="w-full pl-3 pr-10 py-2 rounded bg-slate-950 border border-slate-700 text-slate-200"
                  />
                  <button
                    type="button"
                    onClick={() => setShowModalPassword(!showModalPassword)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 p-1 cursor-pointer"
                  >
                    {showModalPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <span className="text-[10px] text-slate-500 mt-0.5 block">
                  Password ini akan digunakan oleh user untuk masuk dan mengakses modul sesuai perannya.
                </span>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">Pilih Tipe Hak Akses (Role) *</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-700 text-slate-200"
                >
                  <option value="superuser">1. Superuser / Admin (Full Akses + Manajemen User &amp; Proyek)</option>
                  <option value="user">2. User (Pelaksana Lapangan / Input Pelaporan Saja)</option>
                  <option value="konsultan">3. Konsultan (Konsultan Pengawas / Approval Material &amp; Catatan Pengawas)</option>
                  <option value="instansi">4. Instansi (PPKOM / Dinas / Catatan Direksi Lapangan)</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">Jabatan / Posisi</label>
                <input
                  type="text"
                  value={jabatan}
                  onChange={(e) => setJabatan(e.target.value)}
                  placeholder="e.g. Pelaksana Lapangan / Site Engineer"
                  className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-700 text-slate-200"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-bold">Perusahaan / Instansi</label>
                <input
                  type="text"
                  value={instansi}
                  onChange={(e) => setInstansi(e.target.value)}
                  placeholder="e.g. PT. FAIRA YUMN ATMAJAYA"
                  className="w-full px-3 py-2 rounded bg-slate-950 border border-slate-700 text-slate-200"
                />
              </div>

              {role !== 'superuser' && (
                <div>
                  <label className="block text-slate-400 mb-2 font-bold">Akses Proyek yang Diizinkan *</label>
                  <div className="space-y-2 max-h-40 overflow-y-auto bg-slate-950 border border-slate-700 rounded p-3">
                    {projects.length === 0 ? (
                      <p className="text-slate-500 italic text-xs">Belum ada proyek yang terdaftar.</p>
                    ) : (
                      projects.map((p) => (
                        <label key={p.id} className="flex items-start gap-2 cursor-pointer group">
                          <input
                            type="checkbox"
                            checked={allowedProjects.includes(p.id)}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setAllowedProjects([...allowedProjects, p.id]);
                              } else {
                                setAllowedProjects(allowedProjects.filter(id => id !== p.id));
                              }
                            }}
                            className="mt-0.5 rounded border-slate-700 bg-slate-800 text-purple-600 focus:ring-purple-500 focus:ring-offset-slate-900"
                          />
                          <span className="text-slate-300 group-hover:text-white transition-colors">{p.nama_proyek}</span>
                        </label>
                      ))
                    )}
                  </div>
                  <span className="text-[10px] text-slate-500 mt-1 block">
                    Pilih proyek mana saja yang dapat dilihat dan diakses oleh user ini. Minimal 1 proyek harus dipilih.
                  </span>
                </div>
              )}

              <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-3 py-1.5 rounded bg-slate-800 text-slate-300 font-bold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-1.5 rounded bg-purple-600 hover:bg-purple-500 text-white font-bold uppercase cursor-pointer"
                >
                  Simpan Hak Akses
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
