import React, { useState } from 'react';
import {
  Building,
  Plus,
  Edit2,
  Trash2,
  CheckCircle2,
  FileSpreadsheet,
  FilePlus,
  Briefcase,
  Calendar,
  DollarSign,
  UserCheck,
  Shield,
  Layers,
  Upload,
  Image as ImageIcon,
  MapPin,
  Phone,
  Mail,
} from 'lucide-react';
import { ProjectProfile } from '../types';
import { storage } from '../utils/storage';
import { KopSuratUploaderModal } from '../components/KopSuratUploaderModal';

interface ProjectProfileViewProps {
  projects: ProjectProfile[];
  onSaveProject: (project: ProjectProfile) => void;
  onDeleteProject: (id: string) => void;
  navigate: (route: string, id?: string) => void;
}

export const ProjectProfileView: React.FC<ProjectProfileViewProps> = ({
  projects,
  onSaveProject,
  onDeleteProject,
  navigate,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<ProjectProfile | null>(null);
  const [isKopModalOpen, setIsKopModalOpen] = useState(false);
  const [companySettings, setCompanySettings] = useState(storage.getCompanySettings());
  const [isEditingCompany, setIsEditingCompany] = useState(false);
  const [companyAlamat, setCompanyAlamat] = useState(companySettings.alamat);
  const [companyTelepon, setCompanyTelepon] = useState(companySettings.telepon);
  const [companyEmail, setCompanyEmail] = useState(companySettings.email);

  // Form State
  const [namaProyek, setNamaProyek] = useState('');
  const [noKontrak, setNoKontrak] = useState('');
  const [tanggalKontrak, setTanggalKontrak] = useState('');
  const [nilaiKontrak, setNilaiKontrak] = useState('');
  const [konsultanPengawas, setKonsultanPengawas] = useState('');
  const [penyediaJasa, setPenyediaJasa] = useState('PT. FAIRA YUMN ATMAJAYA');
  const [pengawasTeknis, setPengawasTeknis] = useState('DINAS KESEHATAN KAB. MALANG');
  const [lokasiProyek, setLokasiProyek] = useState('');
  const [waktuPelaksanaan, setWaktuPelaksanaan] = useState('150 Hari Kalender');
  const [isDefault, setIsDefault] = useState(false);

  // SPMK & Konsultan Contract fields
  const [noSpmk, setNoSpmk] = useState('');
  const [tanggalSpmk, setTanggalSpmk] = useState('');
  const [noKontrakKonsultan, setNoKontrakKonsultan] = useState('');
  const [tanggalKontrakKonsultan, setTanggalKontrakKonsultan] = useState('');
  const [noSpmkKonsultan, setNoSpmkKonsultan] = useState('');
  const [tanggalSpmkKonsultan, setTanggalSpmkKonsultan] = useState('');

  // Pejabat & Direktur
  const [pejabatPembuatKomitmen, setPejabatPembuatKomitmen] = useState('');
  const [ppkNip, setPpkNip] = useState('');
  const [direkturPenyedia, setDirekturPenyedia] = useState('');
  const [direkturKonsultan, setDirekturKonsultan] = useState('');

  // Signers
  const [menyetujuiJabatan, setMenyetujuiJabatan] = useState('Pengawas / Tim Teknis');
  const [menyetujuiInstansi, setMenyetujuiInstansi] = useState('DINAS KESEHATAN KAB. MALANG');
  const [menyetujuiNama, setMenyetujuiNama] = useState('Faisal Shodiq, SKM');
  const [menyetujuiNip, setMenyetujuiNip] = useState('NIP 198104302010011020');

  const [diperiksaJabatan, setDiperiksaJabatan] = useState('Konsultan Pengawas');
  const [diperiksaInstansi, setDiperiksaInstansi] = useState('CV. ROYAL CONSULTANT');
  const [diperiksaNama, setDiperiksaNama] = useState('Dedi Murdianto');
  const [diperiksaSubjabatan, setDiperiksaSubjabatan] = useState('Inspector');

  const [diajukanJabatan, setDiajukanJabatan] = useState('Penyedia');
  const [diajukanInstansi, setDiajukanInstansi] = useState('PT. FAIRA YUMN ATMAJAYA');
  const [diajukanNama, setDiajukanNama] = useState('Handrian Putra A.');
  const [diajukanSubjabatan, setDiajukanSubjabatan] = useState('Pelaksana Lapangan');

  // Laporan Harian Specific Signers
  const [lhMenyetujuiJabatan, setLhMenyetujuiJabatan] = useState('Pengawas / Tim Teknis');
  const [lhMenyetujuiInstansi, setLhMenyetujuiInstansi] = useState('DINAS KESEHATAN KAB. MALANG');
  const [lhMenyetujuiNama, setLhMenyetujuiNama] = useState('Faisal Shodiq, SKM');
  const [lhMenyetujuiNip, setLhMenyetujuiNip] = useState('NIP 198104302010011020');

  const [lhDiperiksaJabatan, setLhDiperiksaJabatan] = useState('Konsultan Pengawas');
  const [lhDiperiksaInstansi, setLhDiperiksaInstansi] = useState('CV. ROYAL CONSULTANT');
  const [lhDiperiksaNama, setLhDiperiksaNama] = useState('Dedi Murdianto');
  const [lhDiperiksaSubjabatan, setLhDiperiksaSubjabatan] = useState('Inspector');

  const [lhDiajukanJabatan, setLhDiajukanJabatan] = useState('Penyedia');
  const [lhDiajukanInstansi, setLhDiajukanInstansi] = useState('PT. FAIRA YUMN ATMAJAYA');
  const [lhDiajukanNama, setLhDiajukanNama] = useState('Handrian Putra A.');
  const [lhDiajukanSubjabatan, setLhDiajukanSubjabatan] = useState('Pelaksana Lapangan');

  const openCreateModal = () => {
    setEditingProject(null);
    setNamaProyek('');
    setNoKontrak('');
    setTanggalKontrak('');
    setNilaiKontrak('');
    setKonsultanPengawas('');
    setPenyediaJasa('PT. FAIRA YUMN ATMAJAYA');
    setPengawasTeknis('DINAS KESEHATAN KAB. MALANG');
    setLokasiProyek('');
    setWaktuPelaksanaan('150 Hari Kalender');
    setIsDefault(projects.length === 0);

    setNoSpmk('');
    setTanggalSpmk('');
    setNoKontrakKonsultan('');
    setTanggalKontrakKonsultan('');
    setNoSpmkKonsultan('');
    setTanggalSpmkKonsultan('');

    setPejabatPembuatKomitmen('Faisal Shodiq, SKM');
    setPpkNip('198104302010011020');
    setDirekturPenyedia('PUGUH SUCIYONO');
    setDirekturKonsultan('ANDRA DERI WIRASTO, S.T.');

    setMenyetujuiJabatan('Pengawas / Tim Teknis');
    setMenyetujuiInstansi('DINAS KESEHATAN KAB. MALANG');
    setMenyetujuiNama('Faisal Shodiq, SKM');
    setMenyetujuiNip('NIP 198104302010011020');

    setDiperiksaJabatan('Konsultan Pengawas');
    setDiperiksaInstansi('CV. ROYAL CONSULTANT');
    setDiperiksaNama('Dedi Murdianto');
    setDiperiksaSubjabatan('Inspector');

    setDiajukanJabatan('Penyedia');
    setDiajukanInstansi('PT. FAIRA YUMN ATMAJAYA');
    setDiajukanNama('Handrian Putra A.');
    setDiajukanSubjabatan('Pelaksana Lapangan');

    setLhMenyetujuiJabatan('Pengawas / Tim Teknis');
    setLhMenyetujuiInstansi('DINAS KESEHATAN KAB. MALANG');
    setLhMenyetujuiNama('Faisal Shodiq, SKM');
    setLhMenyetujuiNip('NIP 198104302010011020');
    setLhDiperiksaJabatan('Konsultan Pengawas');
    setLhDiperiksaInstansi('CV. ROYAL CONSULTANT');
    setLhDiperiksaNama('Dedi Murdianto');
    setLhDiperiksaSubjabatan('Inspector');
    setLhDiajukanJabatan('Penyedia');
    setLhDiajukanInstansi('PT. FAIRA YUMN ATMAJAYA');
    setLhDiajukanNama('Handrian Putra A.');
    setLhDiajukanSubjabatan('Pelaksana Lapangan');

    setIsModalOpen(true);
  };

  const openEditModal = (p: ProjectProfile) => {
    setEditingProject(p);
    setNamaProyek(p.nama_proyek);
    setNoKontrak(p.no_kontrak);
    setTanggalKontrak(p.tanggal_kontrak);
    setNilaiKontrak(p.nilai_kontrak);
    setKonsultanPengawas(p.konsultan_pengawas);
    setPenyediaJasa(p.penyedia_jasa || 'PT. FAIRA YUMN ATMAJAYA');
    setPengawasTeknis(p.pengawas_teknis || 'DINAS KESEHATAN KAB. MALANG');
    setLokasiProyek(p.lokasi_proyek || '');
    setWaktuPelaksanaan(p.waktu_pelaksanaan || '150 Hari Kalender');
    setIsDefault(!!p.is_default);

    setNoSpmk(p.no_spmk || '');
    setTanggalSpmk(p.tanggal_spmk || '');
    setNoKontrakKonsultan(p.no_kontrak_konsultan || '');
    setTanggalKontrakKonsultan(p.tanggal_kontrak_konsultan || '');
    setNoSpmkKonsultan(p.no_spmk_konsultan || '');
    setTanggalSpmkKonsultan(p.tanggal_spmk_konsultan || '');

    setPejabatPembuatKomitmen(p.pejabat_pembuat_komitmen || '');
    setPpkNip(p.ppk_nip || '');
    setDirekturPenyedia(p.direktur_penyedia || '');
    setDirekturKonsultan(p.direktur_konsultan || '');

    const s = p.signers || {
      menyetujui_jabatan: 'Pengawas / Tim Teknis',
      menyetujui_instansi: 'DINAS KESEHATAN KAB. MALANG',
      menyetujui_nama: 'Faisal Shodiq, SKM',
      menyetujui_nip: 'NIP 198104302010011020',
      diperiksa_jabatan: 'Konsultan Pengawas',
      diperiksa_instansi: 'CV. ROYAL CONSULTANT',
      diperiksa_nama: 'Dedi Murdianto',
      diperiksa_subjabatan: 'Inspector',
      diajukan_jabatan: 'Penyedia',
      diajukan_instansi: 'PT. FAIRA YUMN ATMAJAYA',
      diajukan_nama: 'Handrian Putra A.',
      diajukan_subjabatan: 'Pelaksana Lapangan',
    };

    setMenyetujuiJabatan(s.menyetujui_jabatan);
    setMenyetujuiInstansi(s.menyetujui_instansi);
    setMenyetujuiNama(s.menyetujui_nama);
    setMenyetujuiNip(s.menyetujui_nip);

    setDiperiksaJabatan(s.diperiksa_jabatan);
    setDiperiksaInstansi(s.diperiksa_instansi);
    setDiperiksaNama(s.diperiksa_nama);
    setDiperiksaSubjabatan(s.diperiksa_subjabatan);

    setDiajukanJabatan(s.diajukan_jabatan);
    setDiajukanInstansi(s.diajukan_instansi);
    setDiajukanNama(s.diajukan_nama);
    setDiajukanSubjabatan(s.diajukan_subjabatan);

    const lhs = p.laporan_harian_signers || s;
    setLhMenyetujuiJabatan(lhs.menyetujui_jabatan);
    setLhMenyetujuiInstansi(lhs.menyetujui_instansi);
    setLhMenyetujuiNama(lhs.menyetujui_nama);
    setLhMenyetujuiNip(lhs.menyetujui_nip);
    setLhDiperiksaJabatan(lhs.diperiksa_jabatan);
    setLhDiperiksaInstansi(lhs.diperiksa_instansi);
    setLhDiperiksaNama(lhs.diperiksa_nama);
    setLhDiperiksaSubjabatan(lhs.diperiksa_subjabatan);
    setLhDiajukanJabatan(lhs.diajukan_jabatan);
    setLhDiajukanInstansi(lhs.diajukan_instansi);
    setLhDiajukanNama(lhs.diajukan_nama);
    setLhDiajukanSubjabatan(lhs.diajukan_subjabatan);

    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!namaProyek || !noKontrak) {
      alert('Mohon lengkapi Nama Proyek dan No. Kontrak.');
      return;
    }

    const saved: ProjectProfile = {
      id: editingProject ? editingProject.id : `proj-${Date.now()}`,
      nama_proyek: namaProyek,
      no_kontrak: noKontrak,
      tanggal_kontrak: tanggalKontrak,
      nilai_kontrak: nilaiKontrak,
      konsultan_pengawas: konsultanPengawas,
      penyedia_jasa: penyediaJasa,
      pengawas_teknis: pengawasTeknis,
      lokasi_proyek: lokasiProyek,
      waktu_pelaksanaan: waktuPelaksanaan,
      is_default: isDefault,

      no_spmk: noSpmk,
      tanggal_spmk: tanggalSpmk,
      no_kontrak_konsultan: noKontrakKonsultan,
      tanggal_kontrak_konsultan: tanggalKontrakKonsultan,
      no_spmk_konsultan: noSpmkKonsultan,
      tanggal_spmk_konsultan: tanggalSpmkKonsultan,

      pejabat_pembuat_komitmen: pejabatPembuatKomitmen,
      ppk_nip: ppkNip,
      direktur_penyedia: direkturPenyedia,
      direktur_konsultan: direkturKonsultan,

      signers: {
        menyetujui_jabatan: menyetujuiJabatan,
        menyetujui_instansi: menyetujuiInstansi,
        menyetujui_nama: menyetujuiNama,
        menyetujui_nip: menyetujuiNip,
        diperiksa_jabatan: diperiksaJabatan,
        diperiksa_instansi: diperiksaInstansi,
        diperiksa_nama: diperiksaNama,
        diperiksa_subjabatan: diperiksaSubjabatan,
        diajukan_jabatan: diajukanJabatan,
        diajukan_instansi: diajukanInstansi,
        diajukan_nama: diajukanNama,
        diajukan_subjabatan: diajukanSubjabatan,
      },
      laporan_harian_signers: {
        menyetujui_jabatan: lhMenyetujuiJabatan,
        menyetujui_instansi: lhMenyetujuiInstansi,
        menyetujui_nama: lhMenyetujuiNama,
        menyetujui_nip: lhMenyetujuiNip,
        diperiksa_jabatan: lhDiperiksaJabatan,
        diperiksa_instansi: lhDiperiksaInstansi,
        diperiksa_nama: lhDiperiksaNama,
        diperiksa_subjabatan: lhDiperiksaSubjabatan,
        diajukan_jabatan: lhDiajukanJabatan,
        diajukan_instansi: lhDiajukanInstansi,
        diajukan_nama: lhDiajukanNama,
        diajukan_subjabatan: lhDiajukanSubjabatan,
      },
      created_at: editingProject ? editingProject.created_at : new Date().toISOString(),
    };

    onSaveProject(saved);
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-6">
      {/* Header View */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md">
        <div>
          <div className="flex items-center gap-2 text-sky-400 text-xs font-mono font-bold tracking-wider uppercase mb-1">
            <Building className="w-4 h-4" />
            <span>MASTER DATA PROYEK // REFRENSI LAPORAN &amp; RFW</span>
          </div>
          <h1 className="text-xl font-bold text-slate-100 font-mono">
            PROFIL PROYEK &amp; KOP SURAT
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Kelola master data paket pekerjaan, nomor kontrak, konsultan pengawas, kop surat JPG, dan alamat footer PT. FAIRA YUMN ATMAJAYA.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsKopModalOpen(true)}
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 border border-sky-500/30 text-xs font-mono font-bold uppercase tracking-wider transition-all cursor-pointer"
          >
            <Upload className="w-4 h-4 text-sky-400" />
            <span>UPLOAD KOP SURAT JPG</span>
          </button>

          <button
            id="btn-tambah-profil-proyek"
            onClick={openCreateModal}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-md shadow-sky-950 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>TAMBAH PROFIL PROYEK</span>
          </button>
        </div>
      </div>

      {/* Kop Surat & Company Identity Card */}
      <div className="bg-[#111827] rounded-xl border border-slate-800 p-5 space-y-3">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30">
              <ImageIcon className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-100 font-mono">
                KOP SURAT &amp; FOOTER ALAMAT PT. FAIRA YUMN ATMAJAYA
              </h2>
              <p className="text-xs text-slate-400">
                Kop surat gambar dan footer otomatis dicetak pada Laporan Harian &amp; Request For Work (RFW)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsKopModalOpen(true)}
              className="px-3 py-1.5 rounded-lg bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/30 text-xs font-mono font-bold transition-all cursor-pointer flex items-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{companySettings.kop_surat_image ? 'Ganti File Kop JPG' : 'Upload File Kop JPG'}</span>
            </button>
          </div>
        </div>

        {/* Live Preview of Header Kop Surat */}
        <div className="p-4 bg-white rounded-xl border border-slate-300">
          <div className="text-[10px] text-slate-400 font-mono mb-2 flex justify-between">
            <span>PREVIEW HEADER KOP SURAT (DOKUMEN CETAK):</span>
            <span className="text-sky-600 font-bold">
              {companySettings.kop_surat_image ? '✓ Kustom Image JPG Aktif' : 'Default Proposional Logo Vector'}
            </span>
          </div>
          {companySettings.kop_surat_image ? (
            <div className="w-full flex justify-center py-2 border-b-2 border-sky-600">
              <img
                src={companySettings.kop_surat_image}
                alt="Kop Surat PT. FAIRA YUMN ATMAJAYA"
                className="w-full max-h-24 object-contain mx-auto"
              />
            </div>
          ) : (
            <div className="border-b-2 border-sky-600 pb-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src="/logo.jpg"
                  alt="Logo PT. FAIRA YUMN ATMAJAYA"
                  className="w-12 h-12 object-contain rounded-xl shadow-xs border border-sky-200 bg-white p-0.5 shrink-0"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />
                <div>
                  <h3 className="text-base font-black font-sans text-sky-700 tracking-tight uppercase leading-none mb-0.5">
                    {companySettings.nama_perusahaan}
                  </h3>
                  <p className="text-[10px] font-bold text-slate-700 uppercase">
                    GENERAL CONTRACTOR, SUPPLIER &amp; ENGINEERING
                  </p>
                  <p className="text-[9px] text-slate-500 italic">
                    {companySettings.alamat} | Telp: {companySettings.telepon}
                  </p>
                </div>
              </div>
              <span className="text-[9px] text-slate-400 font-mono">Format Kop Resmi</span>
            </div>
          )}
        </div>

        {/* Footer Address Info */}
        <div className="bg-slate-900/60 rounded-xl p-4 border border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-300 font-bold font-mono">
              FOOTER ALAMAT PERUSAHAAN (PADA SETIAP DOKUMEN CETAK):
            </span>
            {!isEditingCompany ? (
              <button
                onClick={() => setIsEditingCompany(true)}
                className="text-sky-400 hover:text-sky-300 font-mono text-xs flex items-center gap-1 cursor-pointer"
              >
                <Edit2 className="w-3 h-3" />
                <span>Edit Alamat Footer</span>
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsEditingCompany(false)}
                  className="text-slate-400 hover:text-slate-200 text-xs font-mono"
                >
                  Batal
                </button>
                <button
                  onClick={() => {
                    const updated = {
                      ...companySettings,
                      alamat: companyAlamat,
                      telepon: companyTelepon,
                      email: companyEmail,
                    };
                    storage.saveCompanySettings(updated);
                    setCompanySettings(updated);
                    setIsEditingCompany(false);
                  }}
                  className="px-2.5 py-0.5 rounded bg-sky-600 text-white font-mono text-xs font-bold"
                >
                  Simpan
                </button>
              </div>
            )}
          </div>

          {!isEditingCompany ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-slate-300 pt-1 font-mono">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-slate-500 block">KANTOR &amp; WORKSHOP:</span>
                  <span>{companySettings.alamat}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-slate-500 block">TELEPON:</span>
                  <span>{companySettings.telepon}</span>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-[10px] text-slate-500 block">EMAIL:</span>
                  <span>{companySettings.email}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs pt-1">
              <div>
                <label className="block text-[10px] text-slate-400 mb-1">Alamat Kantor/Workshop</label>
                <input
                  type="text"
                  value={companyAlamat}
                  onChange={(e) => setCompanyAlamat(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1 text-xs text-slate-200 outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 mb-1">Telepon</label>
                <input
                  type="text"
                  value={companyTelepon}
                  onChange={(e) => setCompanyTelepon(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1 text-xs text-slate-200 outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 mb-1">Email</label>
                <input
                  type="text"
                  value={companyEmail}
                  onChange={(e) => setCompanyEmail(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded px-2.5 py-1 text-xs text-slate-200 outline-none"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div
            key={p.id}
            className={`bg-[#111827] rounded-xl border p-5 space-y-4 transition-all ${
              p.is_default
                ? 'border-sky-500/50 ring-1 ring-sky-500/30'
                : 'border-slate-800 hover:border-slate-700'
            }`}
          >
            {/* Project Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono text-[10px] font-bold">
                    PAKET PEKERJAAN
                  </span>
                  {p.is_default && (
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      DEFAULT
                    </span>
                  )}
                </div>
                <h3 className="text-base font-bold text-slate-100 font-mono leading-tight">
                  {p.nama_proyek}
                </h3>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={() => openEditModal(p)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
                  title="Edit Profil Proyek"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                </button>
                {projects.length > 1 && (
                  <button
                    onClick={() => {
                      if (confirm(`Hapus profil proyek "${p.nama_proyek}"?`)) {
                        onDeleteProject(p.id);
                      }
                    }}
                    className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 transition-colors cursor-pointer"
                    title="Hapus Profil Proyek"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Project Details Grid */}
            <div className="grid grid-cols-2 gap-3 bg-slate-900/60 p-3 rounded-lg border border-slate-800/80 text-xs font-mono">
              <div>
                <span className="text-slate-500 block text-[10px]">NO. KONTRAK</span>
                <span className="font-bold text-slate-200 break-all">{p.no_kontrak || '-'}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">TANGGAL KONTRAK</span>
                <span className="font-bold text-slate-200">{p.tanggal_kontrak || '-'}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">NILAI KONTRAK</span>
                <span className="font-bold text-emerald-400">{p.nilai_kontrak || '-'}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">KONSULTAN PENGAWAS</span>
                <span className="font-bold text-slate-200">{p.konsultan_pengawas || '-'}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">PENYEDIA JASA</span>
                <span className="font-bold text-sky-400">{p.penyedia_jasa || 'PT. FAIRA YUMN ATMAJAYA'}</span>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px]">PEMILIK / TEKNIS</span>
                <span className="font-bold text-slate-200">{p.pengawas_teknis || '-'}</span>
              </div>
            </div>

            {/* Signers Preview */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                TIM PENANDATANGAN DOKUMEN:
              </span>
              <div className="grid grid-cols-3 gap-2 text-[11px] font-mono">
                <div className="p-2 rounded bg-slate-900/40 border border-slate-800/60">
                  <span className="text-slate-500 block text-[9px]">MENYETUJUI</span>
                  <span className="font-bold text-slate-200 block truncate">
                    {p.signers?.menyetujui_nama || '-'}
                  </span>
                  <span className="text-slate-400 text-[9px] block truncate">
                    {p.signers?.menyetujui_jabatan}
                  </span>
                </div>
                <div className="p-2 rounded bg-slate-900/40 border border-slate-800/60">
                  <span className="text-slate-500 block text-[9px]">DIPERIKSA</span>
                  <span className="font-bold text-slate-200 block truncate">
                    {p.signers?.diperiksa_nama || '-'}
                  </span>
                  <span className="text-slate-400 text-[9px] block truncate">
                    {p.signers?.diperiksa_jabatan}
                  </span>
                </div>
                <div className="p-2 rounded bg-slate-900/40 border border-slate-800/60">
                  <span className="text-slate-500 block text-[9px]">DIAJUKAN</span>
                  <span className="font-bold text-slate-200 block truncate">
                    {p.signers?.diajukan_nama || '-'}
                  </span>
                  <span className="text-slate-400 text-[9px] block truncate">
                    {p.signers?.diajukan_jabatan}
                  </span>
                </div>
              </div>
            </div>

            {/* Card Action */}
            <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
              <button
                onClick={() => {
                  onSaveProject({ ...p, is_default: true });
                }}
                disabled={p.is_default}
                className={`text-[11px] font-mono font-bold transition-colors ${
                  p.is_default
                    ? 'text-emerald-400 cursor-default'
                    : 'text-slate-400 hover:text-white cursor-pointer'
                }`}
              >
                {p.is_default ? '✓ Proyek Default' : 'Jadikan Default'}
              </button>

              <button
                onClick={() => {
                  navigate('laporan-harian.create', p.id);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/30 text-xs font-mono font-bold transition-all cursor-pointer"
              >
                <FilePlus className="w-3.5 h-3.5" />
                <span>BUAT LAPORAN HARIAN</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-[#111827] border border-slate-800 rounded-xl shadow-2xl w-full max-w-3xl max-h-[90vh] flex flex-col my-auto overflow-hidden">
            {/* Modal Header */}
            <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-900/50">
              <div className="flex items-center gap-2">
                <Building className="w-5 h-5 text-sky-400" />
                <h2 className="text-base font-bold text-slate-100 font-mono">
                  {editingProject ? 'EDIT PROFIL PROYEK' : 'TAMBAH PROFIL PROYEK BARU'}
                </h2>
              </div>
              <button
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-200 text-sm font-mono p-1"
              >
                ✕
              </button>
            </div>

            {/* Modal Body Form */}
            <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-6 flex-1 text-xs font-mono">
              {/* Section 1: Main Project Data */}
              <div className="space-y-4">
                <div className="text-sky-400 font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5 border-b border-slate-800 pb-1.5">
                  <Briefcase className="w-3.5 h-3.5" />
                  <span>1. INFORMASI UTAMA PROYEK</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-slate-400 mb-1 font-bold">
                      NAMA PROYEK / PAKET PEKERJAAN *
                    </label>
                    <input
                      type="text"
                      value={namaProyek}
                      onChange={(e) => setNamaProyek(e.target.value)}
                      placeholder="e.g. PENGEMBANGAN PUSKESMAS KARANGPLOSO"
                      required
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-bold">
                      NO. KONTRAK *
                    </label>
                    <input
                      type="text"
                      value={noKontrak}
                      onChange={(e) => setNoKontrak(e.target.value)}
                      placeholder="e.g. 000.3.2/ 267 /TD/35.07.302/2026"
                      required
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-bold">
                      TANGGAL KONTRAK *
                    </label>
                    <input
                      type="text"
                      value={tanggalKontrak}
                      onChange={(e) => setTanggalKontrak(e.target.value)}
                      placeholder="e.g. 20 Juli 2026"
                      required
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-bold">
                      NILAI KONTRAK *
                    </label>
                    <input
                      type="text"
                      value={nilaiKontrak}
                      onChange={(e) => setNilaiKontrak(e.target.value)}
                      placeholder="e.g. Rp. 1.586.170.079,-"
                      required
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-bold">
                      KONSULTAN PENGAWAS *
                    </label>
                    <input
                      type="text"
                      value={konsultanPengawas}
                      onChange={(e) => setKonsultanPengawas(e.target.value)}
                      placeholder="e.g. CV. ROYAL CONSULTANT"
                      required
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-bold">
                      PENYEDIA JASA (KONTRAKTOR)
                    </label>
                    <input
                      type="text"
                      value={penyediaJasa}
                      onChange={(e) => setPenyediaJasa(e.target.value)}
                      placeholder="PT. FAIRA YUMN ATMAJAYA"
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-bold">
                      PEMILIK PEKERJAAN / TIM TEKNIS
                    </label>
                    <input
                      type="text"
                      value={pengawasTeknis}
                      onChange={(e) => setPengawasTeknis(e.target.value)}
                      placeholder="e.g. DINAS KESEHATAN KAB. MALANG"
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-bold">
                      LOKASI PROYEK
                    </label>
                    <input
                      type="text"
                      value={lokasiProyek}
                      onChange={(e) => setLokasiProyek(e.target.value)}
                      placeholder="e.g. Karangploso, Kab. Malang"
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-400 mb-1 font-bold">
                      WAKTU PELAKSANAAN
                    </label>
                    <input
                      type="text"
                      value={waktuPelaksanaan}
                      onChange={(e) => setWaktuPelaksanaan(e.target.value)}
                      placeholder="e.g. 150 Hari Kalender"
                      className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                {/* Section 1B: SPMK & Kontrak Konsultan */}
                <div className="pt-2">
                  <div className="text-amber-400 font-bold uppercase tracking-wider text-[11px] mb-3 border-b border-slate-800 pb-1">
                    DETAIL SPMK & KONTRAK KONSULTAN SUPERVISI
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-400 mb-1 font-bold">NO. SPMK PEKERJAAN</label>
                      <input
                        type="text"
                        value={noSpmk}
                        onChange={(e) => setNoSpmk(e.target.value)}
                        placeholder="e.g. 000.3.2/ 267 /SPMK/35.07.302/2026"
                        className="w-full px-3 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1 font-bold">TANGGAL SPMK</label>
                      <input
                        type="text"
                        value={tanggalSpmk}
                        onChange={(e) => setTanggalSpmk(e.target.value)}
                        placeholder="e.g. 21 Juli 2026"
                        className="w-full px-3 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1 font-bold">NO. KONTRAK KONSULTAN</label>
                      <input
                        type="text"
                        value={noKontrakKonsultan}
                        onChange={(e) => setNoKontrakKonsultan(e.target.value)}
                        placeholder="e.g. 000.3.2/ 105 /SPK-KONS/35.07.302/2026"
                        className="w-full px-3 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1 font-bold">TANGGAL KONTRAK KONSULTAN</label>
                      <input
                        type="text"
                        value={tanggalKontrakKonsultan}
                        onChange={(e) => setTanggalKontrakKonsultan(e.target.value)}
                        placeholder="e.g. 15 Juli 2026"
                        className="w-full px-3 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1 font-bold">NO. SPMK KONSULTAN</label>
                      <input
                        type="text"
                        value={noSpmkKonsultan}
                        onChange={(e) => setNoSpmkKonsultan(e.target.value)}
                        placeholder="e.g. 000.3.2/ 106 /SPMK-KONS/35.07.302/2026"
                        className="w-full px-3 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1 font-bold">TANGGAL SPMK KONSULTAN</label>
                      <input
                        type="text"
                        value={tanggalSpmkKonsultan}
                        onChange={(e) => setTanggalSpmkKonsultan(e.target.value)}
                        placeholder="e.g. 16 Juli 2026"
                        className="w-full px-3 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                  </div>
                </div>

                {/* Section 1C: Pejabat & Direksi */}
                <div className="pt-2">
                  <div className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] mb-3 border-b border-slate-800 pb-1">
                    PEJABAT PEMBUAT KOMITMEN (PPK) &amp; DIREKTUR UTAMA
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-slate-400 mb-1 font-bold">NAMA PPK (PEJABAT PEMBUAT KOMITMEN)</label>
                      <input
                        type="text"
                        value={pejabatPembuatKomitmen}
                        onChange={(e) => setPejabatPembuatKomitmen(e.target.value)}
                        placeholder="e.g. Faisal Shodiq, SKM"
                        className="w-full px-3 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1 font-bold">NIP PPK</label>
                      <input
                        type="text"
                        value={ppkNip}
                        onChange={(e) => setPpkNip(e.target.value)}
                        placeholder="e.g. 198104302010011020"
                        className="w-full px-3 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1 font-bold">DIREKTUR PENYEDIA (KONTRAKTOR)</label>
                      <input
                        type="text"
                        value={direkturPenyedia}
                        onChange={(e) => setDirekturPenyedia(e.target.value)}
                        placeholder="e.g. PUGUH SUCIYONO"
                        className="w-full px-3 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 mb-1 font-bold">DIREKTUR KONSULTAN PENGAWAS</label>
                      <input
                        type="text"
                        value={direkturKonsultan}
                        onChange={(e) => setDirekturKonsultan(e.target.value)}
                        placeholder="e.g. ANDRA DERI WIRASTO, S.T."
                        className="w-full px-3 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-2">
                  <input
                    type="checkbox"
                    id="isDefaultProj"
                    checked={isDefault}
                    onChange={(e) => setIsDefault(e.target.checked)}
                    className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500 bg-slate-950 border-slate-700"
                  />
                  <label htmlFor="isDefaultProj" className="text-slate-300 font-bold cursor-pointer">
                    Jadikan Profil Proyek Default (Utama)
                  </label>
                </div>
              </div>

              {/* Section 2: Signers */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                  <div className="text-sky-400 font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>2. TIM PENANDATANGAN LAPORAN (3 KOLOM STANDAR)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      if (pejabatPembuatKomitmen) setMenyetujuiNama(pejabatPembuatKomitmen);
                      if (ppkNip) setMenyetujuiNip(ppkNip);
                      if (direkturKonsultan) setDiperiksaNama(direkturKonsultan);
                      if (direkturPenyedia) setDiajukanNama(direkturPenyedia);
                      if (pengawasTeknis) setMenyetujuiInstansi(pengawasTeknis);
                      if (konsultanPengawas) setDiperiksaInstansi(konsultanPengawas);
                      if (penyediaJasa) setDiajukanInstansi(penyediaJasa);
                    }}
                    className="flex items-center gap-1 text-[10px] text-amber-400 hover:text-amber-300 transition-colors font-bold px-2 py-1 rounded bg-amber-500/10 border border-amber-500/30"
                  >
                    Auto-Isi dari Data Proyek
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* Column 1 */}
                  <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2.5">
                    <span className="font-bold text-amber-400 block text-[11px]">
                      KOLOM 1: MENYETUJUI
                    </span>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Jabatan</label>
                      <input
                        type="text"
                        value={menyetujuiJabatan}
                        onChange={(e) => setMenyetujuiJabatan(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Instansi / Dinas</label>
                      <input
                        type="text"
                        value={menyetujuiInstansi}
                        onChange={(e) => setMenyetujuiInstansi(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Nama Lengkap</label>
                      <input
                        type="text"
                        value={menyetujuiNama}
                        onChange={(e) => setMenyetujuiNama(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">NIP / Identitas</label>
                      <input
                        type="text"
                        value={menyetujuiNip}
                        onChange={(e) => setMenyetujuiNip(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                  </div>

                  {/* Column 2 */}
                  <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2.5">
                    <span className="font-bold text-sky-400 block text-[11px]">
                      KOLOM 2: DIPERIKSA
                    </span>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Jabatan</label>
                      <input
                        type="text"
                        value={diperiksaJabatan}
                        onChange={(e) => setDiperiksaJabatan(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Konsultan</label>
                      <input
                        type="text"
                        value={diperiksaInstansi}
                        onChange={(e) => setDiperiksaInstansi(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Nama Lengkap</label>
                      <input
                        type="text"
                        value={diperiksaNama}
                        onChange={(e) => setDiperiksaNama(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Sub Jabatan / Posisi</label>
                      <input
                        type="text"
                        value={diperiksaSubjabatan}
                        onChange={(e) => setDiperiksaSubjabatan(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                  </div>

                  {/* Column 3 */}
                  <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2.5">
                    <span className="font-bold text-emerald-400 block text-[11px]">
                      KOLOM 3: DIAJUKAN OLEH
                    </span>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Jabatan</label>
                      <input
                        type="text"
                        value={diajukanJabatan}
                        onChange={(e) => setDiajukanJabatan(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Penyedia Jasa</label>
                      <input
                        type="text"
                        value={diajukanInstansi}
                        onChange={(e) => setDiajukanInstansi(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Nama Lengkap</label>
                      <input
                        type="text"
                        value={diajukanNama}
                        onChange={(e) => setDiajukanNama(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Sub Jabatan / Posisi</label>
                      <input
                        type="text"
                        value={diajukanSubjabatan}
                        onChange={(e) => setDiajukanSubjabatan(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Section 3: Laporan Harian Specific Signers */}
              <div className="space-y-4 pt-4 border-t border-slate-800">
                <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
                  <div className="text-emerald-400 font-bold uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <UserCheck className="w-3.5 h-3.5" />
                    <span>3. TIM PENANDATANGAN KHUSUS LAPORAN HARIAN (3 KOLOM STANDAR)</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setLhMenyetujuiJabatan(menyetujuiJabatan);
                      setLhMenyetujuiInstansi(menyetujuiInstansi);
                      setLhMenyetujuiNama(menyetujuiNama);
                      setLhMenyetujuiNip(menyetujuiNip);
                      setLhDiperiksaJabatan(diperiksaJabatan);
                      setLhDiperiksaInstansi(diperiksaInstansi);
                      setLhDiperiksaNama(diperiksaNama);
                      setLhDiperiksaSubjabatan(diperiksaSubjabatan);
                      setLhDiajukanJabatan(diajukanJabatan);
                      setLhDiajukanInstansi(diajukanInstansi);
                      setLhDiajukanNama(diajukanNama);
                      setLhDiajukanSubjabatan(diajukanSubjabatan);
                    }}
                    className="flex items-center gap-1 text-[10px] text-emerald-400 hover:text-emerald-300 transition-colors font-bold px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/30"
                  >
                    Salin dari Kolom Umum (2)
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {/* LH Column 1 */}
                  <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2.5">
                    <span className="font-bold text-amber-400 block text-[11px]">
                      KOLOM 1: MENYETUJUI (LH)
                    </span>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Jabatan</label>
                      <input
                        type="text"
                        value={lhMenyetujuiJabatan}
                        onChange={(e) => setLhMenyetujuiJabatan(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Instansi / Dinas</label>
                      <input
                        type="text"
                        value={lhMenyetujuiInstansi}
                        onChange={(e) => setLhMenyetujuiInstansi(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Nama Lengkap</label>
                      <input
                        type="text"
                        value={lhMenyetujuiNama}
                        onChange={(e) => setLhMenyetujuiNama(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">NIP / Identitas</label>
                      <input
                        type="text"
                        value={lhMenyetujuiNip}
                        onChange={(e) => setLhMenyetujuiNip(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                  </div>

                  {/* LH Column 2 */}
                  <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2.5">
                    <span className="font-bold text-sky-400 block text-[11px]">
                      KOLOM 2: DIPERIKSA (LH)
                    </span>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Jabatan</label>
                      <input
                        type="text"
                        value={lhDiperiksaJabatan}
                        onChange={(e) => setLhDiperiksaJabatan(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Konsultan</label>
                      <input
                        type="text"
                        value={lhDiperiksaInstansi}
                        onChange={(e) => setLhDiperiksaInstansi(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Nama Lengkap</label>
                      <input
                        type="text"
                        value={lhDiperiksaNama}
                        onChange={(e) => setLhDiperiksaNama(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Sub Jabatan / Posisi</label>
                      <input
                        type="text"
                        value={lhDiperiksaSubjabatan}
                        onChange={(e) => setLhDiperiksaSubjabatan(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                  </div>

                  {/* LH Column 3 */}
                  <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2.5">
                    <span className="font-bold text-emerald-400 block text-[11px]">
                      KOLOM 3: DIAJUKAN OLEH (LH)
                    </span>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Jabatan</label>
                      <input
                        type="text"
                        value={lhDiajukanJabatan}
                        onChange={(e) => setLhDiajukanJabatan(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Penyedia Jasa</label>
                      <input
                        type="text"
                        value={lhDiajukanInstansi}
                        onChange={(e) => setLhDiajukanInstansi(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Nama Lengkap</label>
                      <input
                        type="text"
                        value={lhDiajukanNama}
                        onChange={(e) => setLhDiajukanNama(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200 font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-400 text-[10px]">Sub Jabatan / Posisi</label>
                      <input
                        type="text"
                        value={lhDiajukanSubjabatan}
                        onChange={(e) => setLhDiajukanSubjabatan(e.target.value)}
                        className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-slate-200"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono font-bold cursor-pointer"
                >
                  BATAL
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-mono font-bold uppercase tracking-wider transition-all shadow-md shadow-sky-950 cursor-pointer"
                >
                  SIMPAN PROFIL PROYEK
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Kop Surat JPG Uploader Modal */}
      {isKopModalOpen && (
        <KopSuratUploaderModal
          isOpen={isKopModalOpen}
          onClose={() => setIsKopModalOpen(false)}
          onSaved={() => {
            setIsKopModalOpen(false);
            setCompanySettings(storage.getCompanySettings());
          }}
        />
      )}
    </div>
  );
};
