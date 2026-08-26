import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Save,
  Building,
  Calendar,
  Layers,
  Truck,
  Wrench,
  Users,
  AlertTriangle,
  MessageSquare,
  CloudSun,
  Camera,
  Plus,
  Trash2,
  Upload,
  UserCheck,
  CheckCircle2,
  FileText,
  Tag,
  Search,
} from 'lucide-react';
import {
  LaporanHarian,
  ProjectProfile,
  PekerjaanItem,
  MaterialBahanItem,
  PeralatanItem,
  PersonilItem,
  PenghambatItem,
  UsulSaranItem,
  CuacaItem,
  LaporanHarianPhoto,
  ProjectSigner,
} from '../types';
import { MataPembayaranPickerModal } from '../components/MataPembayaranPickerModal';
import { MaterialAlatPickerModal } from '../components/MaterialAlatPickerModal';
import { DatePicker } from '../components/DatePicker';
import { splitVolSat, combineVolSat } from '../utils/volSatHelper';
import { storage } from '../utils/storage';

interface LaporanHarianCreateViewProps {
  projects: ProjectProfile[];
  editingReport?: LaporanHarian | null;
  defaultProjectId?: string;
  onSaveReport: (report: LaporanHarian) => void;
  navigate: (route: string, id?: string) => void;
}

export const LaporanHarianCreateView: React.FC<LaporanHarianCreateViewProps> = ({
  projects,
  editingReport,
  defaultProjectId,
  onSaveReport,
  navigate,
}) => {
  // Find project
  const initialProject =
    (defaultProjectId && projects.find((p) => p.id === defaultProjectId)) ||
    (editingReport?.project_id && projects.find((p) => p.id === editingReport.project_id)) ||
    projects.find((p) => p.is_default) ||
    projects[0];

  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    initialProject ? initialProject.id : ''
  );

  // Header State
  const [namaPaket, setNamaPaket] = useState(
    editingReport?.nama_paket || initialProject?.nama_proyek || ''
  );
  const [noKontrak, setNoKontrak] = useState(
    editingReport?.no_kontrak || initialProject?.no_kontrak || ''
  );
  const [tanggalKontrak, setTanggalKontrak] = useState(
    editingReport?.tanggal_kontrak || initialProject?.tanggal_kontrak || ''
  );
  const [nilaiKontrak, setNilaiKontrak] = useState(
    editingReport?.nilai_kontrak || initialProject?.nilai_kontrak || ''
  );
  const [penyediaJasa, setPenyediaJasa] = useState(
    editingReport?.penyedia_jasa || initialProject?.penyedia_jasa || 'PT. FAIRA YUMN ATMAJAYA'
  );
  const [konsultanPengawas, setKonsultanPengawas] = useState(
    editingReport?.konsultan_pengawas || initialProject?.konsultan_pengawas || ''
  );
  const [noUrut, setNoUrut] = useState(editingReport?.no_urut || '001');

  // Format today as default: "Rabu, 29 Juli 2026"
  const defaultDateStr = () => {
    const d = new Date();
    const days = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    const months = [
      'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
      'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
    ];
    return `${days[d.getDay()]}, ${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
  };

  const [hariTanggal, setHariTanggal] = useState(
    editingReport?.hari_tanggal || defaultDateStr()
  );

  // Section A: Pekerjaan
  const [pekerjaan, setPekerjaan] = useState<PekerjaanItem[]>(() => {
    const rawList =
      editingReport?.pekerjaan && editingReport.pekerjaan.length > 0
        ? editingReport.pekerjaan
        : [
            { id: '1', no: 1, no_mata_pembayaran: '2.2.1.1.3', jenis_pekerjaan: 'Pekerjaan Pembesian Kolom & Balok', vol_sat: '24.50 kg', lokasi: 'Lantai 1' },
            { id: '2', no: 2, no_mata_pembayaran: '2.2.1.3.3', jenis_pekerjaan: 'Pemasangan Bekisting Kolom', vol_sat: '48.00 m2', lokasi: 'Lantai 1' },
            { id: '3', no: 3, no_mata_pembayaran: '2.2.1.4.5', jenis_pekerjaan: 'Pengecoran Beton Kolom K-250', vol_sat: '12.00 m3', lokasi: 'Lantai 1' },
            { id: '4', no: 4, no_mata_pembayaran: '3.6.4.2', jenis_pekerjaan: 'Pemasangan Dinding Bata Ringan', vol_sat: '65.00 m2', lokasi: 'Lantai 1' },
          ];
    return rawList.map((item) => {
      const parsed = splitVolSat(item.vol_sat);
      return {
        ...item,
        volume: item.volume !== undefined ? item.volume : parsed.volume,
        satuan: item.satuan !== undefined ? item.satuan : parsed.satuan,
      };
    });
  });

  // Section B: Mutasi Bahan
  const [mutasiBahan, setMutasiBahan] = useState<MaterialBahanItem[]>(() => {
    const rawList =
      editingReport?.mutasi_bahan && editingReport.mutasi_bahan.length > 0
        ? editingReport.mutasi_bahan
        : [
            { id: '1', no: 1, jenis: 'Semen PC 40kg', vol_sat: '150 Sak', lokasi_asal: 'Distributor Malang', lokasi_tujuan: 'Gudang Proyek' },
            { id: '2', no: 2, jenis: 'Besi Ulir D13 & D10', vol_sat: '2.50 Ton', lokasi_asal: 'Toko Besi', lokasi_tujuan: 'Fabrikasi Proyek' },
            { id: '3', no: 3, jenis: 'Pasir Cor Lumajang', vol_sat: '2 Dump Truck', lokasi_asal: 'Quarry Lumajang', lokasi_tujuan: 'Stockpile' },
          ];
    return rawList.map((item) => {
      const parsed = splitVolSat(item.vol_sat);
      return {
        ...item,
        volume: item.volume !== undefined ? item.volume : parsed.volume,
        satuan: item.satuan !== undefined ? item.satuan : parsed.satuan,
      };
    });
  });

  // Picker Modal State
  const [isMataPembayaranPickerOpen, setIsMataPembayaranPickerOpen] = useState(false);
  const [activePekerjaanIdx, setActivePekerjaanIdx] = useState<number | null>(null);

  const [isMaterialAlatPickerOpen, setIsMaterialAlatPickerOpen] = useState(false);
  const [activeMaterialIdx, setActiveMaterialIdx] = useState<number | null>(null);

  const handleSelectMataPembayaran = (mp: {
    no_mata_pembayaran: string;
    uraian_pekerjaan: string;
    satuan?: string;
  }) => {
    if (activePekerjaanIdx === null) return;
    setPekerjaan((prev) =>
      prev.map((item, idx) => {
        if (idx !== activePekerjaanIdx) return item;
        const newSatuan = mp.satuan || item.satuan || 'm2';
        return {
          ...item,
          no_mata_pembayaran: mp.no_mata_pembayaran,
          jenis_pekerjaan: mp.uraian_pekerjaan,
          satuan: newSatuan,
          vol_sat: combineVolSat(item.volume, newSatuan, item.vol_sat),
        };
      })
    );
  };

  const handleSelectMaterialAlat = (mat: { jenis: string; satuan: string }) => {
    if (activeMaterialIdx === null) return;
    setMutasiBahan((prev) =>
      prev.map((item, idx) => {
        if (idx !== activeMaterialIdx) return item;
        return {
          ...item,
          jenis: mat.jenis,
          satuan: mat.satuan,
          vol_sat: combineVolSat(item.volume, mat.satuan, item.vol_sat),
        };
      })
    );
  };

  // Section C: Pemakaian Peralatan
  const [peralatan, setPeralatan] = useState<PeralatanItem[]>(
    editingReport?.peralatan && editingReport.peralatan.length > 0
      ? editingReport.peralatan
      : [
          { id: '1', no: 1, jenis_peralatan: 'Molen Beton 500L', jml: '2 Unit', lokasi: 'Depan Site', rusak_no: 1, rusak_jenis: '-' },
          { id: '2', no: 2, jenis_peralatan: 'Concrete Vibrator', jml: '2 Unit', lokasi: 'Lantai 1', rusak_no: 2, rusak_jenis: '-' },
          { id: '3', no: 3, jenis_peralatan: 'Bar Bender & Cutter', jml: '1 Set', lokasi: 'Fabrikasi', rusak_no: 3, rusak_jenis: '-' },
          { id: '4', no: 4, jenis_peralatan: 'Scaffolding & Jack Base', jml: '45 Set', lokasi: 'Lantai 1', rusak_no: 4, rusak_jenis: '-' },
        ]
  );

  // Section D: Personil
  const [personil, setPersonil] = useState<PersonilItem[]>(
    editingReport?.personil && editingReport.personil.length > 0
      ? editingReport.personil
      : [
          { id: '1', no: 1, tugas_jabatan: 'Pelaksana', cacah: '1 Org', lokasi: 'Site Office' },
          { id: '2', no: 2, tugas_jabatan: 'Drafter', cacah: '1 Org', lokasi: 'Site Office' },
          { id: '3', no: 3, tugas_jabatan: 'Surveyor', cacah: '1 Org', lokasi: 'Site Area' },
          { id: '4', no: 4, tugas_jabatan: 'Mandor', cacah: '2 Org', lokasi: 'Lantai 1' },
          { id: '5', no: 5, tugas_jabatan: 'Kepala Tukang', cacah: '2 Org', lokasi: 'Lantai 1' },
          { id: '6', no: 6, tugas_jabatan: 'Tukang', cacah: '12 Org', lokasi: 'Lantai 1' },
          { id: '7', no: 7, tugas_jabatan: 'Pekerja', cacah: '16 Org', lokasi: 'Lantai 1' },
        ]
  );

  // Section E: Hambatan
  const [hambatan, setHambatan] = useState<PenghambatItem[]>(
    editingReport?.hambatan && editingReport.hambatan.length > 0
      ? editingReport.hambatan
      : [
          { id: '1', no: 1, jenis: 'Hujan Deras Disertai Angin', waktu: '14.30 - 16.00 WIB', lokasi: 'Area Luar / Galian', tanggung_jawab: 'Force Majeure' },
        ]
  );

  // Section F: Usul Saran
  const [usulSaran, setUsulSaran] = useState<UsulSaranItem[]>(
    editingReport?.usul_saran && editingReport.usul_saran.length > 0
      ? editingReport.usul_saran
      : [
          {
            dari: 'KONSULTAN PENGAWAS',
            uraian: '1. Pembersihan bekisting sebelum pengecoran wajib dicek bersama.\n2. Curing beton rutin minimal 3 hari.',
          },
          {
            dari: 'DIREKSI LAPANGAN',
            uraian: '1. Menyetujui request pekerjaan pengecoran kolom lanjutan.\n2. Dokumentasi slump test beton disiapkan.',
          },
        ]
  );

  // Section G: Cuaca
  const [cuaca, setCuaca] = useState<CuacaItem>(
    editingReport?.cuaca || {
      jam_kerja: '08:00 - 17:00 WIB',
      kondisi_cuaca: 'Pagi: Cerah | Siang: Berawan | Sore: Hujan Ringan (14.30-16.00)',
    }
  );

  // Section H: Photos (Up to 6)
  const [photos, setPhotos] = useState<LaporanHarianPhoto[]>(
    editingReport?.photos || []
  );

  // Signers
  const generateDefaultSigners = (proj?: ProjectProfile): ProjectSigner => {
    if (proj?.laporan_harian_signers) {
      return proj.laporan_harian_signers;
    }
    if (proj) {
      return {
        menyetujui_jabatan: proj.signers?.menyetujui_jabatan || 'Pejabat Pembuat Komitmen (PPK)',
        menyetujui_instansi: proj.signers?.menyetujui_instansi || proj.pengawas_teknis || '',
        menyetujui_nama: proj.pejabat_pembuat_komitmen || proj.signers?.menyetujui_nama || '',
        menyetujui_nip: proj.ppk_nip || proj.signers?.menyetujui_nip || '',

        diperiksa_jabatan: proj.signers?.diperiksa_jabatan || 'Konsultan Pengawas',
        diperiksa_instansi: proj.signers?.diperiksa_instansi || proj.konsultan_pengawas || '',
        diperiksa_nama: proj.direktur_konsultan || proj.signers?.diperiksa_nama || '',
        diperiksa_subjabatan: proj.signers?.diperiksa_subjabatan || 'Direktur',

        diajukan_jabatan: proj.signers?.diajukan_jabatan || 'Penyedia',
        diajukan_instansi: proj.signers?.diajukan_instansi || proj.penyedia_jasa || '',
        diajukan_nama: proj.direktur_penyedia || proj.signers?.diajukan_nama || '',
        diajukan_subjabatan: proj.signers?.diajukan_subjabatan || 'Direktur',
      };
    }
    return {
      menyetujui_jabatan: 'Pejabat Pembuat Komitmen (PPK)',
      menyetujui_instansi: 'DINAS KESEHATAN KAB. MALANG',
      menyetujui_nama: 'Faisal Shodiq, SKM',
      menyetujui_nip: 'NIP 198104302010011020',
      diperiksa_jabatan: 'Konsultan Pengawas',
      diperiksa_instansi: 'CV. ROYAL CONSULTANT',
      diperiksa_nama: 'Dedi Murdianto',
      diperiksa_subjabatan: 'Direktur',
      diajukan_jabatan: 'Penyedia',
      diajukan_instansi: 'PT. FAIRA YUMN ATMAJAYA',
      diajukan_nama: 'Handrian Putra A.',
      diajukan_subjabatan: 'Direktur',
    };
  };

  const defaultSigners: ProjectSigner = generateDefaultSigners(initialProject);

  const [signers, setSigners] = useState<ProjectSigner>(
    editingReport?.signers || defaultSigners
  );

  // Handle Project Change -> Autofill
  const handleSelectProject = (projectId: string) => {
    setSelectedProjectId(projectId);
    const p = projects.find((proj) => proj.id === projectId);
    if (p) {
      setNamaPaket(p.nama_proyek);
      setNoKontrak(p.no_kontrak);
      setTanggalKontrak(p.tanggal_kontrak);
      setNilaiKontrak(p.nilai_kontrak);
      setKonsultanPengawas(p.konsultan_pengawas);
      setPenyediaJasa(p.penyedia_jasa || 'PT. FAIRA YUMN ATMAJAYA');
      
      const srcSigner = p.laporan_harian_signers || p.signers;
      setSigners({
        menyetujui_jabatan: srcSigner?.menyetujui_jabatan || 'Pejabat Pembuat Komitmen (PPK)',
        menyetujui_instansi: srcSigner?.menyetujui_instansi || p.pengawas_teknis || '',
        menyetujui_nama: srcSigner?.menyetujui_nama || p.pejabat_pembuat_komitmen || '',
        menyetujui_nip: srcSigner?.menyetujui_nip || p.ppk_nip || '',

        diperiksa_jabatan: srcSigner?.diperiksa_jabatan || 'Konsultan Pengawas',
        diperiksa_instansi: srcSigner?.diperiksa_instansi || p.konsultan_pengawas || '',
        diperiksa_nama: srcSigner?.diperiksa_nama || p.direktur_konsultan || '',
        diperiksa_subjabatan: srcSigner?.diperiksa_subjabatan || 'Direktur',

        diajukan_jabatan: srcSigner?.diajukan_jabatan || 'Penyedia',
        diajukan_instansi: srcSigner?.diajukan_instansi || p.penyedia_jasa || '',
        diajukan_nama: srcSigner?.diajukan_nama || p.direktur_penyedia || '',
        diajukan_subjabatan: srcSigner?.diajukan_subjabatan || 'Direktur',
      });
    }
  };

  // Photo handlers
  const handlePhotoUpload = (slotIndex: number, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const dataUrl = event.target?.result as string;
      setPhotos((prev) => {
        const newPhotos = [...prev];
        const existingIndex = newPhotos.findIndex((p) => p.slot_number === slotIndex + 1);
        const newPhotoItem: LaporanHarianPhoto = {
          id: `photo-${Date.now()}-${slotIndex}`,
          slot_number: slotIndex + 1,
          photo_path: dataUrl,
          caption: newPhotos[existingIndex]?.caption || `Dokumentasi Foto Lapangan #${slotIndex + 1}`,
          file_name: file.name,
        };

        if (existingIndex >= 0) {
          newPhotos[existingIndex] = newPhotoItem;
        } else {
          newPhotos.push(newPhotoItem);
        }
        return newPhotos;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleUpdateCaption = (slotIndex: number, caption: string) => {
    setPhotos((prev) => {
      const newPhotos = [...prev];
      const index = newPhotos.findIndex((p) => p.slot_number === slotIndex + 1);
      if (index >= 0) {
        newPhotos[index] = { ...newPhotos[index], caption };
      } else {
        newPhotos.push({
          id: `photo-${Date.now()}-${slotIndex}`,
          slot_number: slotIndex + 1,
          photo_path: '',
          caption,
        });
      }
      return newPhotos;
    });
  };

  const handleRemovePhoto = (slotIndex: number) => {
    setPhotos((prev) => prev.filter((p) => p.slot_number !== slotIndex + 1));
  };

  // Submit
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const sanitizedPekerjaan = pekerjaan
      .filter((p) => p.jenis_pekerjaan.trim() !== '')
      .map((p) => {
        const vol = p.volume !== undefined ? p.volume : splitVolSat(p.vol_sat).volume;
        const sat = p.satuan !== undefined ? p.satuan : splitVolSat(p.vol_sat).satuan;
        return {
          ...p,
          volume: vol,
          satuan: sat,
          vol_sat: combineVolSat(vol, sat, p.vol_sat),
        };
      });

    const sanitizedMutasiBahan = mutasiBahan
      .filter((m) => m.jenis.trim() !== '')
      .map((m) => {
        const vol = m.volume !== undefined ? m.volume : splitVolSat(m.vol_sat).volume;
        const sat = m.satuan !== undefined ? m.satuan : splitVolSat(m.vol_sat).satuan;
        return {
          ...m,
          volume: vol,
          satuan: sat,
          vol_sat: combineVolSat(vol, sat, m.vol_sat),
        };
      });

    const reportToSave: LaporanHarian = {
      id: editingReport ? editingReport.id : `lh-${Date.now()}`,
      project_id: selectedProjectId,
      nama_paket: namaPaket,
      no_kontrak: noKontrak,
      tanggal_kontrak: tanggalKontrak,
      nilai_kontrak: nilaiKontrak,
      penyedia_jasa: penyediaJasa,
      konsultan_pengawas: konsultanPengawas,
      no_urut: noUrut,
      hari_tanggal: hariTanggal,
      pekerjaan: sanitizedPekerjaan,
      mutasi_bahan: sanitizedMutasiBahan,
      peralatan: peralatan.filter((a) => a.jenis_peralatan.trim() !== ''),
      personil: personil.filter((pers) => pers.tugas_jabatan.trim() !== ''),
      hambatan: hambatan.filter((h) => h.jenis.trim() !== ''),
      usul_saran: usulSaran,
      cuaca: cuaca,
      photos: photos.filter((p) => p.photo_path),
      signers: signers,
      created_at: editingReport ? editingReport.created_at : new Date().toISOString(),
    };

    onSaveReport(reportToSave);
    navigate('laporan-harian.show', reportToSave.id);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Top Header Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111827] p-4 rounded-xl border border-slate-800 shadow-md">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => navigate('laporan-harian.riwayat')}
            className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>KEMBALI KE RIWAYAT</span>
          </button>
          <div>
            <h1 className="text-base font-bold text-slate-100 font-mono">
              {editingReport ? 'EDIT LAPORAN HARIAN' : 'BUAT LAPORAN HARIAN BARU'}
            </h1>
            <p className="text-[11px] text-slate-400 font-mono">
              Format Standar Proyek PT. FAIRA YUMN ATMAJAYA (Sesuai Layout PDF 2 Halaman)
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSubmit}
          id="btn-submit-laporan-harian"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-md shadow-sky-950 cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>SIMPAN LAPORAN HARIAN</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 text-xs font-mono">
        {/* Project Reference Selector */}
        <div className="bg-[#111827] p-5 rounded-xl border border-sky-500/40 shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sky-400 font-bold text-xs uppercase tracking-wider">
              <Building className="w-4 h-4" />
              <span>PILIH REFERENSI PROFIL PROYEK</span>
            </div>
            {storage.getUser()?.role === 'superuser' && (
              <button
                type="button"
                onClick={() => navigate('projects.index')}
                className="text-[11px] text-sky-400 hover:text-sky-300 underline cursor-pointer"
              >
                + Kelola Master Profil Proyek
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-slate-400 mb-1 text-[11px]">
                Gunakan Data Proyek (Autofill Header &amp; Penandatangan)
              </label>
              <select
                value={selectedProjectId}
                onChange={(e) => handleSelectProject(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 focus:outline-none focus:border-sky-500 font-bold text-xs"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nama_proyek} ({p.no_kontrak})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-slate-400 mb-1 text-[11px]">
                NO. URUT LAPORAN
              </label>
              <input
                type="text"
                value={noUrut}
                onChange={(e) => setNoUrut(e.target.value)}
                placeholder="001"
                required
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sky-300 font-bold text-xs focus:outline-none focus:border-sky-500"
              />
            </div>
          </div>
        </div>

        {/* Section: Header Metadata Fields */}
        <div className="bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md space-y-4">
          <div className="text-slate-200 font-bold text-xs uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
            <FileText className="w-4 h-4 text-sky-400" />
            <span>HEADER LAPORAN &amp; KONTRAK</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-slate-400 mb-1 font-bold">
                NAMA PAKET *
              </label>
              <input
                type="text"
                value={namaPaket}
                onChange={(e) => setNamaPaket(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 font-bold"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1 font-bold">
                No. KONTRAK *
              </label>
              <input
                type="text"
                value={noKontrak}
                onChange={(e) => setNoKontrak(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200"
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
                required
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-slate-200"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1 font-bold">
                Tgl. KONTRAK
              </label>
              <DatePicker
                value={tanggalKontrak}
                onChange={(val) => setTanggalKontrak(val)}
                format="id-medium"
                placeholder="Contoh: 20 Juli 2026"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1 font-bold">
                HARI, TANGGAL LAPORAN *
              </label>
              <DatePicker
                value={hariTanggal}
                onChange={(val) => setHariTanggal(val)}
                format="id-full"
                placeholder="Contoh: Rabu, 29 Juli 2026"
                required
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1 font-bold">
                NILAI KONTRAK
              </label>
              <input
                type="text"
                value={nilaiKontrak}
                onChange={(e) => setNilaiKontrak(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-emerald-400 font-bold"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1 font-bold">
                PENYEDIA JASA
              </label>
              <input
                type="text"
                value={penyediaJasa}
                onChange={(e) => setPenyediaJasa(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-700 text-sky-400 font-bold"
              />
            </div>
          </div>
        </div>

        {/* Section A: Pekerjaan */}
        <div className="bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="text-sky-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4" />
              <span>A. PEKERJAAN</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setPekerjaan((prev) => [
                  ...prev,
                  {
                    id: `pek-${Date.now()}`,
                    no: prev.length + 1,
                    no_mata_pembayaran: '',
                    jenis_pekerjaan: '',
                    volume: '',
                    satuan: '',
                    vol_sat: '',
                    lokasi: '',
                  },
                ]);
              }}
              className="flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300 bg-sky-500/10 px-2.5 py-1 rounded border border-sky-500/20 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Tambah Baris Pekerjaan</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-800">
              <thead className="bg-slate-900/80 text-slate-300 text-[11px]">
                <tr>
                  <th className="p-2 border border-slate-800 w-10 text-center">No</th>
                  <th className="p-2 border border-slate-800 w-36">No. Mata Pembayaran</th>
                  <th className="p-2 border border-slate-800">Jenis Pekerjaan</th>
                  <th className="p-2 border border-slate-800 w-24 text-center">Volume</th>
                  <th className="p-2 border border-slate-800 w-20 text-center">Sat.</th>
                  <th className="p-2 border border-slate-800 w-40">Lokasi</th>
                  <th className="p-2 border border-slate-800 w-10 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {pekerjaan.map((item, idx) => {
                  const vol = item.volume !== undefined ? item.volume : splitVolSat(item.vol_sat).volume;
                  const sat = item.satuan !== undefined ? item.satuan : splitVolSat(item.vol_sat).satuan;
                  return (
                    <tr key={item.id || idx} className="hover:bg-slate-900/40">
                      <td className="p-1.5 border border-slate-800 text-center text-slate-400 font-mono">
                        {idx + 1}
                      </td>
                      <td className="p-1.5 border border-slate-800">
                        <div className="relative flex items-center">
                          <input
                            type="text"
                            value={item.no_mata_pembayaran || ''}
                            onChange={(e) => {
                              const val = e.target.value;
                              setPekerjaan((prev) =>
                                prev.map((p, i) => (i === idx ? { ...p, no_mata_pembayaran: val } : p))
                              );
                            }}
                            placeholder="2.2.1.1.3"
                            className="w-full pr-7 px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setActivePekerjaanIdx(idx);
                              setIsMataPembayaranPickerOpen(true);
                            }}
                            title="Pilih dari Katalog AHSP Mata Pembayaran"
                            className="absolute right-1 text-sky-400 hover:text-sky-300 p-1"
                          >
                            <Tag className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                      <td className="p-1.5 border border-slate-800">
                        <div className="relative flex items-center">
                          <input
                            type="text"
                            value={item.jenis_pekerjaan}
                            onChange={(e) => {
                              const val = e.target.value;
                              setPekerjaan((prev) =>
                                prev.map((p, i) => (i === idx ? { ...p, jenis_pekerjaan: val } : p))
                              );
                            }}
                            placeholder="Contoh: Pekerjaan Pembesian Kolom & Balok"
                            className="w-full pr-7 px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setActivePekerjaanIdx(idx);
                              setIsMataPembayaranPickerOpen(true);
                            }}
                            title="Cari & Pilih dari Katalog AHSP"
                            className="absolute right-1 text-sky-400 hover:text-sky-300 p-1"
                          >
                            <Search className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                      <td className="p-1.5 border border-slate-800">
                        <input
                          type="text"
                          value={vol}
                          onChange={(e) => {
                            const val = e.target.value;
                            setPekerjaan((prev) =>
                              prev.map((p, i) => {
                                if (i !== idx) return p;
                                return {
                                  ...p,
                                  volume: val,
                                  satuan: sat,
                                  vol_sat: combineVolSat(val, sat, p.vol_sat),
                                };
                              })
                            );
                          }}
                          placeholder="24.50"
                          className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200 text-right font-mono"
                        />
                      </td>
                      <td className="p-1.5 border border-slate-800">
                        <input
                          type="text"
                          value={sat}
                          onChange={(e) => {
                            const val = e.target.value;
                            setPekerjaan((prev) =>
                              prev.map((p, i) => {
                                if (i !== idx) return p;
                                return {
                                  ...p,
                                  satuan: val,
                                  volume: vol,
                                  vol_sat: combineVolSat(vol, val, p.vol_sat),
                                };
                              })
                            );
                          }}
                          placeholder="kg / m3"
                          className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200 text-center font-mono"
                        />
                      </td>
                      <td className="p-1.5 border border-slate-800">
                        <input
                          type="text"
                          value={item.lokasi}
                          onChange={(e) => {
                            const val = e.target.value;
                            setPekerjaan((prev) =>
                              prev.map((p, i) => (i === idx ? { ...p, lokasi: val } : p))
                            );
                          }}
                          placeholder="Lantai 1 Zona Barat"
                          className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                        />
                      </td>
                      <td className="p-1.5 border border-slate-800 text-center">
                        <button
                          type="button"
                          onClick={() => {
                            setPekerjaan((prev) => prev.filter((_, i) => i !== idx));
                          }}
                          className="text-rose-400 hover:text-rose-300 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section B: Tiba / Mutasi Material & Bahan */}
        <div className="bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="text-sky-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
              <Truck className="w-4 h-4" />
              <span>B. TIBA / MUTASI : PERALATAN &amp; BAHAN KONSTRUKSI POKOK</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setMutasiBahan((prev) => [
                  ...prev,
                  {
                    id: `mat-${Date.now()}`,
                    no: prev.length + 1,
                    jenis: '',
                    volume: '',
                    satuan: '',
                    vol_sat: '',
                    lokasi_asal: '',
                    lokasi_tujuan: '',
                  },
                ]);
              }}
              className="flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300 bg-sky-500/10 px-2.5 py-1 rounded border border-sky-500/20 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Tambah Bahan / Peralatan</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-800">
              <thead className="bg-slate-900/80 text-slate-300 text-[11px]">
                <tr>
                  <th className="p-2 border border-slate-800 w-10 text-center">No</th>
                  <th className="p-2 border border-slate-800">Jenis Bahan / Alat / Peralatan</th>
                  <th className="p-2 border border-slate-800 w-24 text-center">Volume</th>
                  <th className="p-2 border border-slate-800 w-20 text-center">Sat.</th>
                  <th className="p-2 border border-slate-800 w-32">Lokasi Asal</th>
                  <th className="p-2 border border-slate-800 w-32">Lokasi Tujuan</th>
                  <th className="p-2 border border-slate-800 w-10 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {mutasiBahan.map((item, idx) => {
                  const vol = item.volume !== undefined ? item.volume : splitVolSat(item.vol_sat).volume;
                  const sat = item.satuan !== undefined ? item.satuan : splitVolSat(item.vol_sat).satuan;
                  return (
                    <tr key={item.id || idx} className="hover:bg-slate-900/40">
                      <td className="p-1.5 border border-slate-800 text-center text-slate-400 font-mono">
                        {idx + 1}
                      </td>
                      <td className="p-1.5 border border-slate-800">
                        <div className="relative flex items-center">
                          <input
                            type="text"
                            value={item.jenis}
                            onChange={(e) => {
                              const val = e.target.value;
                              setMutasiBahan((prev) =>
                                prev.map((m, i) => (i === idx ? { ...m, jenis: val } : m))
                              );
                            }}
                            placeholder="Contoh: Semen Gresik PC 40kg / Excavator"
                            className="w-full pr-7 px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setActiveMaterialIdx(idx);
                              setIsMaterialAlatPickerOpen(true);
                            }}
                            title="Pilih dari Katalog Reference PDF"
                            className="absolute right-1 text-amber-400 hover:text-amber-300 p-1"
                          >
                            <Truck className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                      <td className="p-1.5 border border-slate-800">
                        <input
                          type="text"
                          value={vol}
                          onChange={(e) => {
                            const val = e.target.value;
                            setMutasiBahan((prev) =>
                              prev.map((m, i) => {
                                if (i !== idx) return m;
                                return {
                                  ...m,
                                  volume: val,
                                  satuan: sat,
                                  vol_sat: combineVolSat(val, sat, m.vol_sat),
                                };
                              })
                            );
                          }}
                          placeholder="150"
                          className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200 text-right font-mono"
                        />
                      </td>
                      <td className="p-1.5 border border-slate-800">
                        <input
                          type="text"
                          value={sat}
                          onChange={(e) => {
                            const val = e.target.value;
                            setMutasiBahan((prev) =>
                              prev.map((m, i) => {
                                if (i !== idx) return m;
                                return {
                                  ...m,
                                  satuan: val,
                                  volume: vol,
                                  vol_sat: combineVolSat(vol, val, m.vol_sat),
                                };
                              })
                            );
                          }}
                          placeholder="Zak / m3"
                          className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200 text-center font-mono"
                        />
                      </td>
                      <td className="p-1.5 border border-slate-800">
                        <input
                          type="text"
                          value={item.lokasi_asal}
                          onChange={(e) => {
                            const val = e.target.value;
                            setMutasiBahan((prev) =>
                              prev.map((m, i) => (i === idx ? { ...m, lokasi_asal: val } : m))
                            );
                          }}
                          placeholder="Distributor Malang"
                          className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                        />
                      </td>
                      <td className="p-1.5 border border-slate-800">
                        <input
                          type="text"
                          value={item.lokasi_tujuan}
                          onChange={(e) => {
                            const val = e.target.value;
                            setMutasiBahan((prev) =>
                              prev.map((m, i) => (i === idx ? { ...m, lokasi_tujuan: val } : m))
                            );
                          }}
                          placeholder="Gudang Proyek"
                          className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                        />
                      </td>
                      <td className="p-1.5 border border-slate-800 text-center">
                        <button
                          type="button"
                          onClick={() => {
                            setMutasiBahan((prev) => prev.filter((_, i) => i !== idx));
                          }}
                          className="text-rose-400 hover:text-rose-300 p-1"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section C: Pemakaian Peralatan */}
        <div className="bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="text-sky-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
              <Wrench className="w-4 h-4" />
              <span>C. PEMAKAIAN PERALATAN</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setPeralatan((prev) => [
                  ...prev,
                  {
                    id: `alat-${Date.now()}`,
                    no: prev.length + 1,
                    jenis_peralatan: '',
                    jml: '',
                    lokasi: '',
                    rusak_no: prev.length + 1,
                    rusak_jenis: '-',
                  },
                ]);
              }}
              className="flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300 bg-sky-500/10 px-2.5 py-1 rounded border border-sky-500/20 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Tambah Peralatan</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-800">
              <thead className="bg-slate-900/80 text-slate-300 text-[11px]">
                <tr>
                  <th className="p-2 border border-slate-800 w-12 text-center">No</th>
                  <th className="p-2 border border-slate-800">Jenis Peralatan</th>
                  <th className="p-2 border border-slate-800 w-24">Jumlah</th>
                  <th className="p-2 border border-slate-800 w-36">Lokasi</th>
                  <th className="p-2 border border-slate-800 w-44">Jenis Peralatan Rusak</th>
                  <th className="p-2 border border-slate-800 w-10 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {peralatan.map((item, idx) => (
                  <tr key={item.id || idx} className="hover:bg-slate-900/40">
                    <td className="p-1.5 border border-slate-800 text-center text-slate-400">{idx + 1}</td>
                    <td className="p-1.5 border border-slate-800">
                      <input
                        type="text"
                        value={item.jenis_peralatan}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPeralatan((prev) =>
                            prev.map((a, i) => (i === idx ? { ...a, jenis_peralatan: val } : a))
                          );
                        }}
                        placeholder="Contoh: Molen Beton 500L"
                        className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                      />
                    </td>
                    <td className="p-1.5 border border-slate-800">
                      <input
                        type="text"
                        value={item.jml}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPeralatan((prev) =>
                            prev.map((a, i) => (i === idx ? { ...a, jml: val } : a))
                          );
                        }}
                        placeholder="2 Unit"
                        className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                      />
                    </td>
                    <td className="p-1.5 border border-slate-800">
                      <input
                        type="text"
                        value={item.lokasi}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPeralatan((prev) =>
                            prev.map((a, i) => (i === idx ? { ...a, lokasi: val } : a))
                          );
                        }}
                        placeholder="Depan Site"
                        className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                      />
                    </td>
                    <td className="p-1.5 border border-slate-800">
                      <input
                        type="text"
                        value={item.rusak_jenis || '-'}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPeralatan((prev) =>
                            prev.map((a, i) => (i === idx ? { ...a, rusak_jenis: val } : a))
                          );
                        }}
                        placeholder="-"
                        className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                      />
                    </td>
                    <td className="p-1.5 border border-slate-800 text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setPeralatan((prev) => prev.filter((_, i) => i !== idx));
                        }}
                        className="text-rose-400 hover:text-rose-300 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section D: Personil Pelaksana */}
        <div className="bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="text-sky-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>D. PERSONIL PELAKSANA LAPANGAN</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setPersonil((prev) => [
                  ...prev,
                  {
                    id: `pers-${Date.now()}`,
                    no: prev.length + 1,
                    tugas_jabatan: 'Tukang Tambahan',
                    cacah: '1 Org',
                    lokasi: 'Site',
                  },
                ]);
              }}
              className="flex items-center gap-1 text-[11px] text-sky-400 hover:text-sky-300 bg-sky-500/10 px-2.5 py-1 rounded border border-sky-500/20 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Tambah Jabatan Personil</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-800">
              <thead className="bg-slate-900/80 text-slate-300 text-[11px]">
                <tr>
                  <th className="p-2 border border-slate-800 w-12 text-center">No</th>
                  <th className="p-2 border border-slate-800">Tugas / Jabatan</th>
                  <th className="p-2 border border-slate-800 w-32">Cacah (Jumlah)</th>
                  <th className="p-2 border border-slate-800 w-44">Lokasi</th>
                  <th className="p-2 border border-slate-800 w-10 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {personil.map((item, idx) => (
                  <tr key={item.id || idx} className="hover:bg-slate-900/40">
                    <td className="p-1.5 border border-slate-800 text-center text-slate-400">{idx + 1}</td>
                    <td className="p-1.5 border border-slate-800">
                      <input
                        type="text"
                        value={item.tugas_jabatan}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPersonil((prev) =>
                            prev.map((p, i) => (i === idx ? { ...p, tugas_jabatan: val } : p))
                          );
                        }}
                        className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200 font-medium"
                      />
                    </td>
                    <td className="p-1.5 border border-slate-800">
                      <input
                        type="text"
                        value={item.cacah}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPersonil((prev) =>
                            prev.map((p, i) => (i === idx ? { ...p, cacah: val } : p))
                          );
                        }}
                        placeholder="1 Org"
                        className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                      />
                    </td>
                    <td className="p-1.5 border border-slate-800">
                      <input
                        type="text"
                        value={item.lokasi}
                        onChange={(e) => {
                          const val = e.target.value;
                          setPersonil((prev) =>
                            prev.map((p, i) => (i === idx ? { ...p, lokasi: val } : p))
                          );
                        }}
                        placeholder="Site Office / Lapangan"
                        className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                      />
                    </td>
                    <td className="p-1.5 border border-slate-800 text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setPersonil((prev) => prev.filter((_, i) => i !== idx));
                        }}
                        className="text-rose-400 hover:text-rose-300 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section E: Bencana Alam / Hambatan */}
        <div className="bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="text-amber-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" />
              <span>E. BENCANA ALAM / KEJADIAN PENGHAMBAT PEKERJAAN</span>
            </div>
            <button
              type="button"
              onClick={() => {
                setHambatan((prev) => [
                  ...prev,
                  {
                    id: `hamb-${Date.now()}`,
                    no: prev.length + 1,
                    jenis: '',
                    waktu: '',
                    lokasi: '',
                    tanggung_jawab: 'Force Majeure',
                  },
                ]);
              }}
              className="flex items-center gap-1 text-[11px] text-amber-400 hover:text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded border border-amber-500/20 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>Tambah Kejadian</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border border-slate-800">
              <thead className="bg-slate-900/80 text-slate-300 text-[11px]">
                <tr>
                  <th className="p-2 border border-slate-800 w-12 text-center">No</th>
                  <th className="p-2 border border-slate-800">Jenis Kejadian</th>
                  <th className="p-2 border border-slate-800 w-36">Waktu</th>
                  <th className="p-2 border border-slate-800 w-36">Lokasi</th>
                  <th className="p-2 border border-slate-800 w-44">Tanggung Jawab</th>
                  <th className="p-2 border border-slate-800 w-10 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {hambatan.map((item, idx) => (
                  <tr key={item.id || idx} className="hover:bg-slate-900/40">
                    <td className="p-1.5 border border-slate-800 text-center text-slate-400">{idx + 1}</td>
                    <td className="p-1.5 border border-slate-800">
                      <input
                        type="text"
                        value={item.jenis}
                        onChange={(e) => {
                          const val = e.target.value;
                          setHambatan((prev) =>
                            prev.map((h, i) => (i === idx ? { ...h, jenis: val } : h))
                          );
                        }}
                        placeholder="Contoh: Hujan Deras Disertai Angin"
                        className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                      />
                    </td>
                    <td className="p-1.5 border border-slate-800">
                      <input
                        type="text"
                        value={item.waktu}
                        onChange={(e) => {
                          const val = e.target.value;
                          setHambatan((prev) =>
                            prev.map((h, i) => (i === idx ? { ...h, waktu: val } : h))
                          );
                        }}
                        placeholder="14.30 - 16.00 WIB"
                        className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                      />
                    </td>
                    <td className="p-1.5 border border-slate-800">
                      <input
                        type="text"
                        value={item.lokasi}
                        onChange={(e) => {
                          const val = e.target.value;
                          setHambatan((prev) =>
                            prev.map((h, i) => (i === idx ? { ...h, lokasi: val } : h))
                          );
                        }}
                        placeholder="Area Galian Luar"
                        className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                      />
                    </td>
                    <td className="p-1.5 border border-slate-800">
                      <input
                        type="text"
                        value={item.tanggung_jawab}
                        onChange={(e) => {
                          const val = e.target.value;
                          setHambatan((prev) =>
                            prev.map((h, i) => (i === idx ? { ...h, tanggung_jawab: val } : h))
                          );
                        }}
                        placeholder="Force Majeure"
                        className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                      />
                    </td>
                    <td className="p-1.5 border border-slate-800 text-center">
                      <button
                        type="button"
                        onClick={() => {
                          setHambatan((prev) => prev.filter((_, i) => i !== idx));
                        }}
                        className="text-rose-400 hover:text-rose-300 p-1"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Section F: Usul / Saran / Instruksi */}
        <div className="bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md space-y-3">
          <div className="text-sky-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
            <MessageSquare className="w-4 h-4" />
            <span>F. USUL / PENGAJUAN / SARAN / INSTRUKSI KESEPAKATAN / LAPORAN</span>
          </div>

          <div className="space-y-3">
            <div>
              <label className="block text-slate-300 font-bold mb-1">
                DARI: KONSULTAN PENGAWAS
              </label>
              <textarea
                rows={3}
                value={
                  usulSaran.find((u) => u.dari.toUpperCase().includes('PENGAWAS'))?.uraian || ''
                }
                onChange={(e) => {
                  const val = e.target.value;
                  setUsulSaran((prev) => {
                    const idx = prev.findIndex((u) => u.dari.toUpperCase().includes('PENGAWAS'));
                    if (idx >= 0) {
                      const updated = [...prev];
                      updated[idx] = { ...updated[idx], uraian: val };
                      return updated;
                    } else {
                      return [...prev, { dari: 'KONSULTAN PENGAWAS', uraian: val }];
                    }
                  });
                }}
                placeholder="Catatan / Instruksi dari Konsultan Pengawas..."
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs"
              />
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">
                DARI: DIREKSI LAPANGAN
              </label>
              <textarea
                rows={3}
                value={
                  usulSaran.find((u) => u.dari.toUpperCase().includes('DIREKSI'))?.uraian || ''
                }
                onChange={(e) => {
                  const val = e.target.value;
                  setUsulSaran((prev) => {
                    const idx = prev.findIndex((u) => u.dari.toUpperCase().includes('DIREKSI'));
                    if (idx >= 0) {
                      const updated = [...prev];
                      updated[idx] = { ...updated[idx], uraian: val };
                      return updated;
                    } else {
                      return [...prev, { dari: 'DIREKSI LAPANGAN', uraian: val }];
                    }
                  });
                }}
                placeholder="Catatan / Pengajuan dari Direksi Lapangan..."
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 font-mono text-xs"
              />
            </div>
          </div>
        </div>

        {/* Section G: Cuaca & Jam Kerja */}
        <div className="bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md space-y-4">
          <div className="text-sky-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
            <CloudSun className="w-4 h-4" />
            <span>G. CUACA &amp; JAM KERJA (HALAMAN 2)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-slate-400 mb-1 font-bold">JAM KERJA</label>
              <input
                type="text"
                value={cuaca.jam_kerja}
                onChange={(e) => setCuaca({ ...cuaca, jam_kerja: e.target.value })}
                placeholder="08:00 - 17:00 WIB"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200"
              />
            </div>
            <div>
              <label className="block text-slate-400 mb-1 font-bold">KONDISI CUACA</label>
              <input
                type="text"
                value={cuaca.kondisi_cuaca}
                onChange={(e) => setCuaca({ ...cuaca, kondisi_cuaca: e.target.value })}
                placeholder="Pagi: Cerah | Siang: Berawan | Sore: Hujan"
                className="w-full px-3 py-2 rounded-lg bg-slate-950 border border-slate-800 text-slate-200"
              />
            </div>
          </div>
        </div>

        {/* Section H: Dokumentasi Foto (Up to 6 Slots) */}
        <div className="bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="text-sky-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2">
              <Camera className="w-4 h-4" />
              <span>H. DOKUMENTASI FOTO (MAKSIMAL 6 FOTO GRID A4)</span>
            </div>
            <span className="text-[11px] text-slate-400">
              Format 2 Kolom x 3 Baris Pas di Halaman 2
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[0, 1, 2, 3, 4, 5].map((slotIdx) => {
              const photo = photos.find((p) => p.slot_number === slotIdx + 1);
              return (
                <div
                  key={slotIdx}
                  className="bg-slate-900/60 p-3 rounded-lg border border-slate-800 space-y-2 relative"
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-400">
                    <span className="font-bold text-sky-300">Foto #{slotIdx + 1}</span>
                    {photo?.photo_path && (
                      <button
                        type="button"
                        onClick={() => handleRemovePhoto(slotIdx)}
                        className="text-rose-400 hover:text-rose-300 text-[10px] cursor-pointer"
                      >
                        Hapus Foto
                      </button>
                    )}
                  </div>

                  {photo?.photo_path ? (
                    <div className="space-y-2">
                      <div className="h-36 rounded border border-slate-700 overflow-hidden bg-slate-950 flex items-center justify-center">
                        <img
                          src={photo.photo_path}
                          alt={`Slot ${slotIdx + 1}`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] text-slate-400 mb-1">
                          Keterangan / Caption Foto:
                        </label>
                        <input
                          type="text"
                          value={photo.caption}
                          onChange={(e) => handleUpdateCaption(slotIdx, e.target.value)}
                          placeholder="Deskripsi kegiatan foto..."
                          className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-700 text-slate-200 text-[11px]"
                        />
                      </div>
                    </div>
                  ) : (
                    <div className="h-44 rounded border-2 border-dashed border-slate-700 hover:border-sky-500/50 bg-slate-950/50 flex flex-col items-center justify-center p-3 text-center transition-colors">
                      <Upload className="w-6 h-6 text-slate-500 mb-1" />
                      <span className="text-[10px] text-slate-400 mb-2">
                        Upload Foto Dokumentasi #{slotIdx + 1}
                      </span>
                      <label className="px-3 py-1.5 rounded bg-sky-600 hover:bg-sky-500 text-white text-[10px] font-bold cursor-pointer transition-all">
                        Pilih Gambar
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handlePhotoUpload(slotIdx, e)}
                          className="hidden"
                        />
                      </label>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Section: Penandatangan Laporan */}
        <div className="bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md space-y-4">
          <div className="text-sky-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
            <UserCheck className="w-4 h-4" />
            <span>PENANDATANGAN DOKUMEN (3 KOLOM RESMI)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Menyetujui */}
            <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2">
              <span className="font-bold text-amber-400 block text-[11px]">
                1. MENYETUJUI (PEJABAT PEMBUAT KOMITMEN (PPK))
              </span>
              <div>
                <label className="block text-[10px] text-slate-400">Jabatan</label>
                <input
                  type="text"
                  value={signers.menyetujui_jabatan}
                  onChange={(e) =>
                    setSigners({ ...signers, menyetujui_jabatan: e.target.value })
                  }
                  placeholder="Pejabat Pembuat Komitmen (PPK)"
                  className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400">Instansi</label>
                <input
                  type="text"
                  value={signers.menyetujui_instansi}
                  onChange={(e) =>
                    setSigners({ ...signers, menyetujui_instansi: e.target.value })
                  }
                  className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400">Nama Pejabat</label>
                <input
                  type="text"
                  value={signers.menyetujui_nama}
                  onChange={(e) =>
                    setSigners({ ...signers, menyetujui_nama: e.target.value })
                  }
                  className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200 font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400">NIP</label>
                <input
                  type="text"
                  value={signers.menyetujui_nip}
                  onChange={(e) =>
                    setSigners({ ...signers, menyetujui_nip: e.target.value })
                  }
                  className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                />
              </div>
            </div>

            {/* Diperiksa */}
            <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2">
              <span className="font-bold text-sky-400 block text-[11px]">
                2. DIPERIKSA (DIREKTUR)
              </span>
              <div>
                <label className="block text-[10px] text-slate-400">Jabatan</label>
                <input
                  type="text"
                  value={signers.diperiksa_jabatan}
                  onChange={(e) =>
                    setSigners({ ...signers, diperiksa_jabatan: e.target.value })
                  }
                  placeholder="Direktur"
                  className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400">Konsultan Pengawas</label>
                <input
                  type="text"
                  value={signers.diperiksa_instansi}
                  onChange={(e) =>
                    setSigners({ ...signers, diperiksa_instansi: e.target.value })
                  }
                  className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400">Nama Direktur / Pejabat</label>
                <input
                  type="text"
                  value={signers.diperiksa_nama}
                  onChange={(e) =>
                    setSigners({ ...signers, diperiksa_nama: e.target.value })
                  }
                  className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200 font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400">Posisi</label>
                <input
                  type="text"
                  value={signers.diperiksa_subjabatan}
                  onChange={(e) =>
                    setSigners({ ...signers, diperiksa_subjabatan: e.target.value })
                  }
                  placeholder="Direktur"
                  className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                />
              </div>
            </div>

            {/* Diajukan Oleh */}
            <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2">
              <span className="font-bold text-emerald-400 block text-[11px]">
                3. DIAJUKAN OLEH (DIREKTUR)
              </span>
              <div>
                <label className="block text-[10px] text-slate-400">Jabatan</label>
                <input
                  type="text"
                  value={signers.diajukan_jabatan}
                  onChange={(e) =>
                    setSigners({ ...signers, diajukan_jabatan: e.target.value })
                  }
                  placeholder="Direktur"
                  className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400">Penyedia Jasa</label>
                <input
                  type="text"
                  value={signers.diajukan_instansi}
                  onChange={(e) =>
                    setSigners({ ...signers, diajukan_instansi: e.target.value })
                  }
                  className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400">Nama Direktur / Pelaksana</label>
                <input
                  type="text"
                  value={signers.diajukan_nama}
                  onChange={(e) =>
                    setSigners({ ...signers, diajukan_nama: e.target.value })
                  }
                  className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200 font-bold"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400">Posisi</label>
                <input
                  type="text"
                  value={signers.diajukan_subjabatan}
                  onChange={(e) =>
                    setSigners({ ...signers, diajukan_subjabatan: e.target.value })
                  }
                  placeholder="Direktur"
                  className="w-full px-2 py-1 rounded bg-slate-950 border border-slate-800 text-slate-200"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Save Button */}
        <div className="flex items-center justify-end gap-3 pt-4">
          <button
            type="button"
            onClick={() => navigate('laporan-harian.riwayat')}
            className="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono font-bold cursor-pointer"
          >
            BATAL
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-mono font-bold uppercase tracking-wider transition-all shadow-lg shadow-sky-950 cursor-pointer"
          >
            SIMPAN &amp; LIHAT LAPORAN HARIAN
          </button>
        </div>
      </form>

      {/* Mata Pembayaran AHSP Picker Modal */}
      <MataPembayaranPickerModal
        isOpen={isMataPembayaranPickerOpen}
        onClose={() => setIsMataPembayaranPickerOpen(false)}
        onSelect={handleSelectMataPembayaran}
      />

      {/* Material & Alat Katalog PDF Picker Modal */}
      <MaterialAlatPickerModal
        isOpen={isMaterialAlatPickerOpen}
        onClose={() => setIsMaterialAlatPickerOpen(false)}
        onSelect={handleSelectMaterialAlat}
      />
    </div>
  );
};
