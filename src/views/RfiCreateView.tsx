import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Save,
  HelpCircle,
  Building,
  Upload,
  Image as ImageIcon,
  X,
  CheckCircle2,
  AlertCircle,
  MessageSquare,
  Sparkles,
  Calendar,
  FileText,
} from 'lucide-react';
import { ProjectProfile, RequestForInformation, RfiStatus } from '../types';
import { DatePicker } from '../components/DatePicker';

interface RfiCreateViewProps {
  projects: ProjectProfile[];
  initialRfi?: RequestForInformation;
  onSaveRfi: (rfi: RequestForInformation) => void;
  navigate: (route: string, id?: string) => void;
}

export const RfiCreateView: React.FC<RfiCreateViewProps> = ({
  projects,
  initialRfi,
  onSaveRfi,
  navigate,
}) => {
  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    initialRfi?.project_id || (projects[0]?.id || 'proj-1')
  );

  const activeProject = projects.find((p) => p.id === selectedProjectId) || projects[0];

  const todayStr = new Date().toISOString().split('T')[0];

  const [formData, setFormData] = useState<Partial<RequestForInformation>>({
    id: initialRfi?.id || `rfi-${Date.now()}`,
    project_id: initialRfi?.project_id || activeProject?.id || 'proj-1',
    nomor_rfi:
      initialRfi?.nomor_rfi ||
      `RFI/${String(Math.floor(Math.random() * 90) + 10).padStart(3, '0')}/FYA-ROYAL/VIII/2026`,
    nama_proyek: initialRfi?.nama_proyek || activeProject?.nama_proyek || '',
    no_kontrak: initialRfi?.no_kontrak || activeProject?.no_kontrak || '',
    tanggal_pengajuan: initialRfi?.tanggal_pengajuan || todayStr,
    tanggal_target_jawaban: initialRfi?.tanggal_target_jawaban || todayStr,
    lokasi_pekerjaan: initialRfi?.lokasi_pekerjaan || '',
    disampaikan_kepada:
      initialRfi?.disampaikan_kepada ||
      `${activeProject?.konsultan_pengawas || 'CV. ROYAL CONSULTANT'} (Konsultan Pengawas)`,
    dari_kontraktor:
      initialRfi?.dari_kontraktor ||
      `${activeProject?.penyedia_jasa || 'PT. FAIRA YUMN ATMAJAYA'} (Penyedia Jasa)`,
    nomor_gambar_referensi: initialRfi?.nomor_gambar_referensi || '',
    spesifikasi_referensi: initialRfi?.spesifikasi_referensi || '',
    judul_permasalahan: initialRfi?.judul_permasalahan || '',
    uraian_permasalahan: initialRfi?.uraian_permasalahan || '',
    usulan_solusi_kontraktor: initialRfi?.usulan_solusi_kontraktor || '',
    lampiran_foto_url: initialRfi?.lampiran_foto_url || '',
    tanggapan_konsultan: initialRfi?.tanggapan_konsultan || '',
    tanggal_tanggapan: initialRfi?.tanggal_tanggapan || '',
    dampak_biaya: initialRfi?.dampak_biaya || 'TIDAK_ADA',
    dampak_waktu: initialRfi?.dampak_waktu || 'TIDAK_ADA',
    status: initialRfi?.status || 'DIAJUKAN',
    diajukan_nama: initialRfi?.diajukan_nama || activeProject?.signers?.diajukan_nama || 'Handrian Putra A.',
    diajukan_jabatan: initialRfi?.diajukan_jabatan || activeProject?.signers?.diajukan_subjabatan || 'Pelaksana Lapangan',
    diperiksa_nama: initialRfi?.diperiksa_nama || activeProject?.signers?.diperiksa_nama || 'Dedi Murdianto',
    diperiksa_jabatan: initialRfi?.diperiksa_jabatan || activeProject?.signers?.diperiksa_subjabatan || 'Inspector / Site Engineer',
    menyetujui_nama: initialRfi?.menyetujui_nama || activeProject?.signers?.menyetujui_nama || 'Faisal Shodiq, SKM',
    menyetujui_jabatan: initialRfi?.menyetujui_jabatan || activeProject?.signers?.menyetujui_jabatan || 'Tim Teknis Dinas Kesehatan',
  });

  // Handle project change
  useEffect(() => {
    if (activeProject && !initialRfi) {
      setFormData((prev) => ({
        ...prev,
        project_id: activeProject.id,
        nama_proyek: activeProject.nama_proyek,
        no_kontrak: activeProject.no_kontrak,
        disampaikan_kepada: `${activeProject.konsultan_pengawas || 'CV. ROYAL CONSULTANT'} (Konsultan Pengawas)`,
        dari_kontraktor: `${activeProject.penyedia_jasa || 'PT. FAIRA YUMN ATMAJAYA'} (Penyedia Jasa)`,
        diajukan_nama: activeProject.signers?.diajukan_nama || prev.diajukan_nama,
        diperiksa_nama: activeProject.signers?.diperiksa_nama || prev.diperiksa_nama,
        menyetujui_nama: activeProject.signers?.menyetujui_nama || prev.menyetujui_nama,
      }));
    }
  }, [selectedProjectId, activeProject, initialRfi]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData((prev) => ({ ...prev, lampiran_foto_url: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.judul_permasalahan || !formData.uraian_permasalahan) {
      alert('Mohon isi Judul dan Uraian Permasalahan RFI!');
      return;
    }

    const newRfi: RequestForInformation = {
      id: formData.id || `rfi-${Date.now()}`,
      project_id: formData.project_id || activeProject?.id || 'proj-1',
      nomor_rfi: formData.nomor_rfi || 'RFI/001/FYA-ROYAL/2026',
      nama_proyek: formData.nama_proyek || activeProject?.nama_proyek || '',
      no_kontrak: formData.no_kontrak || activeProject?.no_kontrak || '',
      tanggal_pengajuan: formData.tanggal_pengajuan || todayStr,
      tanggal_target_jawaban: formData.tanggal_target_jawaban,
      lokasi_pekerjaan: formData.lokasi_pekerjaan || '',
      disampaikan_kepada: formData.disampaikan_kepada || '',
      dari_kontraktor: formData.dari_kontraktor || '',
      nomor_gambar_referensi: formData.nomor_gambar_referensi || '',
      spesifikasi_referensi: formData.spesifikasi_referensi,
      judul_permasalahan: formData.judul_permasalahan || '',
      uraian_permasalahan: formData.uraian_permasalahan || '',
      usulan_solusi_kontraktor: formData.usulan_solusi_kontraktor,
      lampiran_foto_url: formData.lampiran_foto_url,
      tanggapan_konsultan: formData.tanggapan_konsultan,
      tanggal_tanggapan: formData.tanggal_tanggapan,
      dampak_biaya: formData.dampak_biaya,
      dampak_waktu: formData.dampak_waktu,
      status: (formData.status as RfiStatus) || 'DIAJUKAN',
      diajukan_nama: formData.diajukan_nama,
      diajukan_jabatan: formData.diajukan_jabatan,
      diperiksa_nama: formData.diperiksa_nama,
      diperiksa_jabatan: formData.diperiksa_jabatan,
      menyetujui_nama: formData.menyetujui_nama,
      menyetujui_jabatan: formData.menyetujui_jabatan,
      signers: activeProject?.signers,
      created_at: initialRfi?.created_at || new Date().toISOString(),
    };

    onSaveRfi(newRfi);
    navigate('rfi.index');
  };

  return (
    <div className="space-y-4 max-w-5xl mx-auto pb-12">
      {/* Header Bar */}
      <div className="flex items-center justify-between bg-[#111827] p-4 rounded-xl border border-slate-800 shadow-md">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('rfi.index')}
            className="p-2 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-base font-bold text-slate-100 font-mono flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              <span>{initialRfi ? 'EDIT / TANGGAPI DOKUMEN RFI' : 'FORM PERMINTAAN INFORMASI (RFI) BARU'}</span>
            </h1>
            <p className="text-xs text-slate-400 mt-0.5">
              Form Pengajuan Klarifikasi Gambar Rencana / Masalah Teknis Lapangan
            </p>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold shadow-lg shadow-emerald-950 transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>SIMPAN RFI</span>
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Project Selector */}
        <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 space-y-3">
          <label className="block text-xs font-mono font-bold text-amber-400 uppercase">
            Pilih Paket Proyek:
          </label>
          <div className="flex items-center gap-2">
            <Building className="w-4 h-4 text-slate-400 shrink-0" />
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 focus:border-amber-500 outline-none font-mono"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nama_proyek} ({p.no_kontrak})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Section 1: Data Umum RFI */}
        <div className="bg-slate-900/90 p-5 rounded-xl border border-slate-800 space-y-4">
          <h2 className="text-xs font-bold font-mono text-slate-200 border-b border-slate-800 pb-2 flex items-center gap-2">
            <FileText className="w-4 h-4 text-amber-400" />
            <span>1. DOKUMEN & KONTRAK INFORMASI</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 font-mono mb-1">Nomor RFI:</label>
              <input
                type="text"
                value={formData.nomor_rfi || ''}
                onChange={(e) => setFormData({ ...formData, nomor_rfi: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-mono focus:border-amber-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono mb-1">Tanggal Pengajuan:</label>
              <DatePicker
                value={formData.tanggal_pengajuan || ''}
                onChange={(val) => setFormData({ ...formData, tanggal_pengajuan: val })}
                format="iso"
                placeholder="Pilih Tanggal Pengajuan..."
                required
                inputClassName="bg-slate-950 font-mono focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono mb-1">Target Jawaban Dibutuhkan:</label>
              <DatePicker
                value={formData.tanggal_target_jawaban || ''}
                onChange={(val) => setFormData({ ...formData, tanggal_target_jawaban: val })}
                format="iso"
                placeholder="Pilih Target Tanggal..."
                inputClassName="bg-slate-950 font-mono focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono mb-1">Disampaikan Kepada (Konsultan/PPK):</label>
              <input
                type="text"
                value={formData.disampaikan_kepada || ''}
                onChange={(e) => setFormData({ ...formData, disampaikan_kepada: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono mb-1">Dari (Kontraktor Pelaksana):</label>
              <input
                type="text"
                value={formData.dari_kontraktor || ''}
                onChange={(e) => setFormData({ ...formData, dari_kontraktor: e.target.value })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono mb-1">Lokasi Pekerjaan / As Grid / Ruang:</label>
              <input
                type="text"
                value={formData.lokasi_pekerjaan || ''}
                onChange={(e) => setFormData({ ...formData, lokasi_pekerjaan: e.target.value })}
                placeholder="Contoh: Lt. 2 / Grid B-4 / Ruang Operasi"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono mb-1">Nomor Gambar Referensi:</label>
              <input
                type="text"
                value={formData.nomor_gambar_referensi || ''}
                onChange={(e) => setFormData({ ...formData, nomor_gambar_referensi: e.target.value })}
                placeholder="Contoh: ARS-L2-05 & STR-L2-02"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 outline-none font-mono"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-slate-400 font-mono mb-1">Spesifikasi Referensi / Bab Kontrak:</label>
              <input
                type="text"
                value={formData.spesifikasi_referensi || ''}
                onChange={(e) => setFormData({ ...formData, spesifikasi_referensi: e.target.value })}
                placeholder="Contoh: Spesifikasi Teknis Bab III Pekerjaan Beton Mutu K-250"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 focus:border-amber-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Masalah & Pertanyaan Kontraktor */}
        <div className="bg-slate-900/90 p-5 rounded-xl border border-slate-800 space-y-4">
          <h2 className="text-xs font-bold font-mono text-slate-200 border-b border-slate-800 pb-2 flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-sky-400" />
            <span>2. KLARIFIKASI MASALAH / PERTANYAAN KONTRAKTOR</span>
          </h2>

          <div className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-400 font-mono mb-1">Judul Permasalahan RFI:</label>
              <input
                type="text"
                value={formData.judul_permasalahan || ''}
                onChange={(e) => setFormData({ ...formData, judul_permasalahan: e.target.value })}
                placeholder="Contoh: Bentrokan Jalur Pipa Sanitasi Ø4 Inch dengan Balok Induk B1 Grid B-4"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-semibold focus:border-amber-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono mb-1">
                Uraian Permasalahan / Ketidakjelasan Gambar Lapangan:
              </label>
              <textarea
                rows={4}
                value={formData.uraian_permasalahan || ''}
                onChange={(e) => setFormData({ ...formData, uraian_permasalahan: e.target.value })}
                placeholder="Jelaskan secara detail bagian mana dari gambar rencana yang membingungkan, kurang spesifik, atau bertabrakan di lapangan..."
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-slate-100 focus:border-amber-500 outline-none"
                required
              />
            </div>

            <div>
              <label className="block text-slate-400 font-mono mb-1">
                Usulan Solusi / Rekomendasi Kontraktor (Optional):
              </label>
              <textarea
                rows={2}
                value={formData.usulan_solusi_kontraktor || ''}
                onChange={(e) => setFormData({ ...formData, usulan_solusi_kontraktor: e.target.value })}
                placeholder="Masukkan saran teknis dari pelaksana untuk mempercepat penyelesaian di lapangan..."
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-slate-100 focus:border-amber-500 outline-none"
              />
            </div>

            {/* Lampiran Gambar / Sketsa Foto */}
            <div>
              <label className="block text-slate-400 font-mono mb-1">
                Lampiran Foto / Sketsa Kendala Lapangan:
              </label>
              {formData.lampiran_foto_url ? (
                <div className="relative w-48 h-32 rounded-lg overflow-hidden border border-slate-700 bg-slate-950 group">
                  <img
                    src={formData.lampiran_foto_url}
                    alt="Lampiran RFI"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setFormData({ ...formData, lampiran_foto_url: '' })}
                    className="absolute top-2 right-2 p-1 bg-rose-600/80 text-white rounded-full hover:bg-rose-600 transition-all"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full sm:w-64 h-28 border-2 border-dashed border-slate-700 hover:border-amber-500 rounded-lg cursor-pointer bg-slate-950/60 transition-all">
                  <Upload className="w-6 h-6 text-slate-400 mb-1" />
                  <span className="text-[11px] text-slate-400 font-mono">Upload Foto / Sketsa</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </label>
              )}
            </div>
          </div>
        </div>

        {/* Section 3: Tanggapan Konsultan & PPK */}
        <div className="bg-slate-900/90 p-5 rounded-xl border border-slate-800 space-y-4">
          <h2 className="text-xs font-bold font-mono text-slate-200 border-b border-slate-800 pb-2 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>3. TANGGAPAN / INSTRUKSI KONSULTAN & PEJABAT</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block text-slate-400 font-mono mb-1">Status RFI:</label>
              <select
                value={formData.status || 'DIAJUKAN'}
                onChange={(e) => setFormData({ ...formData, status: e.target.value as RfiStatus })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-amber-300 font-bold font-mono focus:border-amber-500 outline-none"
              >
                <option value="DIAJUKAN">DIAJUKAN (Draft Kontraktor)</option>
                <option value="DIPERIKSA">DIPERIKSA (Review Konsultan)</option>
                <option value="DIJAWAB">DIJAWAB (Solusi Diberikan)</option>
                <option value="DISETUJUI">DISETUJUI (Disahkan PPK)</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-400 font-mono mb-1">Dampak Terhadap Biaya:</label>
              <select
                value={formData.dampak_biaya || 'TIDAK_ADA'}
                onChange={(e) => setFormData({ ...formData, dampak_biaya: e.target.value as any })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-mono focus:border-amber-500 outline-none"
              >
                <option value="TIDAK_ADA">TIDAK ADA (No Cost Impact)</option>
                <option value="ADA_VARIASI">ADA VARIASI / CHANGE ORDER</option>
                <option value="ADDENDUM">PERLU ADDENDUM KONTRAK</option>
              </select>
            </div>

            <div>
              <label className="block text-slate-400 font-mono mb-1">Dampak Terhadap Waktu:</label>
              <select
                value={formData.dampak_waktu || 'TIDAK_ADA'}
                onChange={(e) => setFormData({ ...formData, dampak_waktu: e.target.value as any })}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-mono focus:border-amber-500 outline-none"
              >
                <option value="TIDAK_ADA">TIDAK ADA (No Schedule Impact)</option>
                <option value="BERTAMBAH_HARI">PERTAMBAHAN WAKTU KERJA</option>
              </select>
            </div>

            <div className="md:col-span-3">
              <label className="block text-slate-400 font-mono mb-1">
                Tanggapan / Solusi / Instruksi Lapangan dari Konsultan Pengawas:
              </label>
              <textarea
                rows={3}
                value={formData.tanggapan_konsultan || ''}
                onChange={(e) => setFormData({ ...formData, tanggapan_konsultan: e.target.value })}
                placeholder="Isi jawaban teknis dan instruksi penyelesaian dari Konsultan Pengawas..."
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-emerald-300 focus:border-emerald-500 outline-none font-mono"
              />
            </div>
          </div>
        </div>

        {/* Section 4: Tanda Tangan */}
        <div className="bg-slate-900/90 p-5 rounded-xl border border-slate-800 space-y-4">
          <h2 className="text-xs font-bold font-mono text-slate-200 border-b border-slate-800 pb-2 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-purple-400" />
            <span>4. WEWENANG & PENANDATANGAN DOKUMEN</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-2">
              <span className="text-[10px] font-mono font-bold text-sky-400">1. DIAJUKAN (KONTRAKTOR)</span>
              <div>
                <label className="block text-[10px] text-slate-400 font-mono">Nama Pelaksana:</label>
                <input
                  type="text"
                  value={formData.diajukan_nama || ''}
                  onChange={(e) => setFormData({ ...formData, diajukan_nama: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200 mt-0.5"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-mono">Jabatan:</label>
                <input
                  type="text"
                  value={formData.diajukan_jabatan || ''}
                  onChange={(e) => setFormData({ ...formData, diajukan_jabatan: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200 mt-0.5"
                />
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-2">
              <span className="text-[10px] font-mono font-bold text-amber-400">2. DIPERIKSA (KONSULTAN)</span>
              <div>
                <label className="block text-[10px] text-slate-400 font-mono">Nama Inspector/Engineer:</label>
                <input
                  type="text"
                  value={formData.diperiksa_nama || ''}
                  onChange={(e) => setFormData({ ...formData, diperiksa_nama: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200 mt-0.5"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-mono">Jabatan:</label>
                <input
                  type="text"
                  value={formData.diperiksa_jabatan || ''}
                  onChange={(e) => setFormData({ ...formData, diperiksa_jabatan: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200 mt-0.5"
                />
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-800 space-y-2">
              <span className="text-[10px] font-mono font-bold text-emerald-400">3. MENYETUJUI (PPK/DINAS)</span>
              <div>
                <label className="block text-[10px] text-slate-400 font-mono">Nama Pejabat/PPK:</label>
                <input
                  type="text"
                  value={formData.menyetujui_nama || ''}
                  onChange={(e) => setFormData({ ...formData, menyetujui_nama: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200 mt-0.5"
                />
              </div>
              <div>
                <label className="block text-[10px] text-slate-400 font-mono">Jabatan:</label>
                <input
                  type="text"
                  value={formData.menyetujui_jabatan || ''}
                  onChange={(e) => setFormData({ ...formData, menyetujui_jabatan: e.target.value })}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1 text-slate-200 mt-0.5"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('rfi.index')}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-mono font-semibold transition-all cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold shadow-lg shadow-emerald-950 transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>SIMPAN DOKUMEN RFI</span>
          </button>
        </div>
      </form>
    </div>
  );
};
