import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Mail, AlertCircle, KeyRound } from 'lucide-react';
import { User } from '../types';
import { storage } from '../utils/storage';
import { initialUsers } from '../data/seedData';

interface LoginViewProps {
  onLoginSuccess: (user: User) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanInput = email.trim().toLowerCase();
    const cleanPassword = password.trim();

    if (!cleanInput || !cleanPassword) {
      setError('Mohon masukkan Email/Username dan Password.');
      return;
    }

    // Always fetch freshest users list from storage
    const currentUsers = storage.getUsers();

    // 1. Match by exact email or username prefix (e.g. 'suciarmadi' or 'suciarmadi@fairayumn.co.id')
    let matchedUser = currentUsers.find(
      (u) =>
        u.email?.trim().toLowerCase() === cleanInput ||
        u.email?.trim().toLowerCase().split('@')[0] === cleanInput
    );

    // 2. Match by user's full name or ID
    if (!matchedUser) {
      matchedUser = currentUsers.find(
        (u) =>
          u.name?.trim().toLowerCase() === cleanInput ||
          (u.id && u.id.trim().toLowerCase() === cleanInput)
      );
    }

    // 3. Fallback: check initialUsers directly if localStorage was out-of-sync
    if (!matchedUser) {
      matchedUser = initialUsers.find(
        (u) =>
          u.email?.trim().toLowerCase() === cleanInput ||
          u.email?.trim().toLowerCase().split('@')[0] === cleanInput ||
          u.name?.trim().toLowerCase() === cleanInput
      );
      if (matchedUser) {
        storage.saveUser(matchedUser);
      }
    }

    if (!matchedUser) {
      setError(
        `Akun "${email}" tidak ditemukan. Pastikan email atau username telah terdaftar.`
      );
      return;
    }

    const expectedUserPassword = (matchedUser.password || '').trim();
    let defaultRolePassword = 'user123';
    if (matchedUser.role === 'superuser') defaultRolePassword = 'admin123';
    else if (matchedUser.role === 'konsultan') defaultRolePassword = 'konsultan123';
    else if (matchedUser.role === 'instansi') defaultRolePassword = 'ppk123';

    // Password validation: match saved user password, or fallback role password
    const isPasswordValid =
      (expectedUserPassword && cleanPassword === expectedUserPassword) ||
      cleanPassword === defaultRolePassword;

    if (isPasswordValid) {
      setError(null);
      storage.setUser(matchedUser);
      onLoginSuccess(matchedUser);
    } else {
      setError('Password yang Anda masukkan salah. Silakan periksa kembali password Anda.');
    }
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-200 flex items-center justify-center p-4 selection:bg-sky-500/30 selection:text-sky-200">
      <div className="w-full max-w-md">
        <div className="bg-[#111827]/90 border border-slate-800 rounded-xl shadow-2xl p-6 sm:p-8 space-y-6">
          {/* Brand Header */}
          <div className="text-center">
            <img
              src="/logo.jpg"
              alt="Logo PT. FAIRA YUMN ATMAJAYA"
              className="w-20 h-20 object-contain mx-auto mb-3 rounded-2xl shadow-xl shadow-sky-950/80 bg-white/5 p-1.5 border border-sky-500/20"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono text-sky-400 uppercase tracking-widest mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>SISTEM DOKUMENTASI &amp; PELAPORAN PROYEK</span>
            </div>
            <h1 className="text-lg font-bold text-slate-100 font-mono tracking-tight uppercase">
              PT. FAIRA YUMN ATMAJAYA
            </h1>
            <p className="text-xs text-slate-400 mt-1 font-mono">
              Silakan masukkan kredensial akun Anda untuk masuk ke sistem.
            </p>
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4 pt-2 border-t border-slate-800">
            {/* Error Message */}
            {error && (
              <div className="flex items-start gap-2.5 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-mono">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label
                htmlFor="email"
                className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1.5"
              >
                EMAIL / USERNAME
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="email"
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  autoFocus
                  className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-slate-700 bg-slate-950/70 text-xs text-slate-200 font-mono placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500 transition-all"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label
                  htmlFor="password"
                  className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider"
                >
                  PASSWORD
                </label>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full pl-9 pr-10 py-2.5 rounded-lg border border-slate-700 bg-slate-950/70 text-xs text-slate-200 font-mono placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 p-1 cursor-pointer"
                  title={showPassword ? 'Sembunyikan password' : 'Lihat password'}
                >
                  {showPassword ? (
                    <EyeOff className="w-3.5 h-3.5" />
                  ) : (
                    <Eye className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <button
              type="submit"
              id="btn-login-submit"
              className="w-full py-2.5 px-4 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-md shadow-sky-950 transition-all cursor-pointer flex items-center justify-center gap-2 mt-2"
            >
              <KeyRound className="w-3.5 h-3.5" />
              <span>MASUK KE SISTEM</span>
            </button>
          </form>
        </div>

        <div className="text-center mt-4 text-[10px] text-slate-500 font-mono">
          © {new Date().getFullYear()} PT. FAIRA YUMN ATMAJAYA // SISTEM INFORMASI MANAJEMEN PROYEK
        </div>
      </div>
    </div>
  );
};
