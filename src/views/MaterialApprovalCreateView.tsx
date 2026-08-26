import React, { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Building,
  Calendar,
  FileText,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  PackageCheck,
  Tag,
  Search,
  Sparkles,
  Layers,
  Trash2,
} from 'lucide-react';
import {
  MaterialApproval,
  ProjectProfile,
  MaterialApprovalStatus,
  ProjectSigner,
  DocumentAttachment,
} from '../types';
import { MataPembayaranPickerModal } from '../components/MataPembayaranPickerModal';
import { sampleMaterialPhotoRebar, sampleMaterialPhotoCement, sampleMaterialPhotoSand } from '../data/seedData';
import { DocumentSignersSection } from '../components/DocumentSignersSection';
import { PdfAttachmentUploader } from '../components/PdfAttachmentUploader';
import { DatePicker } from '../components/DatePicker';

interface MaterialApprovalCreateViewProps {
  existingApproval?: MaterialApproval;
  projects: ProjectProfile[];
  onSaveApproval: (approval: MaterialApproval) => void;
  navigate: (route: string, id?: string) => void;
}

export const MaterialApprovalCreateView: React.FC<MaterialApprovalCreateViewProps> = ({
  existingApproval,
  projects,
  onSaveApproval,
  navigate,
}) => {
  const defaultProj = projects.find((p) => p.is_default) || projects[0];

  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    existingApproval?.project_id || defaultProj?.id || 'proj-1'
  );
  const [nomorApproval, setNomorApproval] = useState(
    existingApproval?.nomor_approval || `00${projects.length + 1}/MA/FYA-ROYAL/VIII/2026`
  );
  const [kontraktorPerusahaan, setKontraktorPerusahaan] = useState(
    existingApproval?.kontraktor_perusahaan || defaultProj?.penyedia_jasa || 'PT. FAIRA YUMN ATMA JAYA'
  );
  const [konsultanPerusahaan, setKonsultanPerusahaan] = useState(
    existingApproval?.konsultan_perusahaan || defaultProj?.konsultan_pengawas || 'CV. ROYAL CONSULTANT'
  );
  const [pemkabInstansi, setPemkabInstansi] = useState(
    existingApproval?.pemkab_instansi || 'DINAS KESEHATAN KABUPATEN MALANG'
  );
  const [namaProyek, setNamaProyek] = useState(
    existingApproval?.nama_proyek || defaultProj?.nama_proyek || 'PEKERJAAN PENGEMBANGAN PUSKESMAS KARANGPLOSO'
  );
  const [namaMaterial, setNamaMaterial] = useState(
    existingApproval?.nama_material || ''
  );
  const [lingkupPekerjaan, setLingkupPekerjaan] = useState(
    existingApproval?.lingkup_pekerjaan || '1. PEKERJAAN STRUKTUR & BETON'
  );
  const [noMataPembayaran, setNoMataPembayaran] = useState(
    existingApproval?.no_mata_pembayaran || ''
  );
  const [tanggal, setTanggal] = useState(
    existingApproval?.tanggal ||
      new Date().toLocaleDateString('id-ID', {
        weekday: 'long',
        day: '2-digit',
        month: 'long',
        year: 'numeric',
      })
  );
  const [dibuatOlehNama, setDibuatOlehNama] = useState(
    existingApproval?.dibuat_oleh_nama || defaultProj?.signers?.diajukan_nama || 'YUDHA SUCIANTO A.md'
  );
  const [dibuatOlehJabatan, setDibuatOlehJabatan] = useState(
    existingApproval?.dibuat_oleh_jabatan || 'PELAKSANA'
  );
  const [spesifikasiMaterial, setSpesifikasiMaterial] = useState(
    existingApproval?.spesifikasi_material || ''
  );
  const [fotoMaterial, setFotoMaterial] = useState<string>(
    existingApproval?.foto_material || sampleMaterialPhotoRebar
  );
  const [fotoKeterangan, setFotoKeterangan] = useState(
    existingApproval?.foto_keterangan || 'Foto contoh sampel material yang diajukan'
  );
  const [status, setStatus] = useState<MaterialApprovalStatus>(
    existingApproval?.status || 'APPROVED'
  );

  // Checked by
  const [checkedStruktur, setCheckedStruktur] = useState(
    existingApproval?.checked_by?.struktur ?? true
  );
  const [checkedArsitektur, setCheckedArsitektur] = useState(
    existingApproval?.checked_by?.arsitektur ?? false
  );
  const [checkedMekanikal, setCheckedMekanikal] = useState(
    existingApproval?.checked_by?.mekanikal ?? false
  );
  const [checkedElektrikal, setCheckedElektrikal] = useState(
    existingApproval?.checked_by?.elektrikal ?? false
  );
  const [tanggalPeriksa, setTanggalPeriksa] = useState(
    existingApproval?.checked_by?.tanggal_periksa ||
      new Date().toLocaleDateString('id-ID', { day: '2-digit', month: 'long', year: 'numeric' })
  );

  // Remarks
  const [catatanRemark, setCatatanRemark] = useState(
    existingApproval?.catatan_remark ||
      'Material telah memenuhi spesifikasi teknis dan disetujui untuk digunakan pada pekerjaan di lapangan.'
  );

  // 3-Party Signers (3 Kolom Resmi)
  const [signers, setSigners] = useState<ProjectSigner>(() => {
    if (existingApproval?.signers) {
      return existingApproval.signers;
    }
    if (defaultProj) {
      return {
        menyetujui_jabatan: defaultProj.signers?.menyetujui_jabatan || 'Pejabat Pembuat Komitmen (PPK)',
        menyetujui_instansi: defaultProj.signers?.menyetujui_instansi || defaultProj.pengawas_teknis || '',
        menyetujui_nama: defaultProj.pejabat_pembuat_komitmen || defaultProj.signers?.menyetujui_nama || '',
        menyetujui_nip: defaultProj.ppk_nip || defaultProj.signers?.menyetujui_nip || '',

        diperiksa_jabatan: defaultProj.signers?.diperiksa_jabatan || 'Konsultan Pengawas',
        diperiksa_instansi: defaultProj.signers?.diperiksa_instansi || defaultProj.konsultan_pengawas || '',
        diperiksa_nama: defaultProj.direktur_konsultan || defaultProj.signers?.diperiksa_nama || '',
        diperiksa_subjabatan: defaultProj.signers?.diperiksa_subjabatan || 'Direktur',

        diajukan_jabatan: defaultProj.signers?.diajukan_jabatan || 'Penyedia',
        diajukan_instansi: defaultProj.signers?.diajukan_instansi || defaultProj.penyedia_jasa || '',
        diajukan_nama: defaultProj.direktur_penyedia || defaultProj.signers?.diajukan_nama || '',
        diajukan_subjabatan: defaultProj.signers?.diajukan_subjabatan || 'Direktur',
      };
    }

    return {
      menyetujui_jabatan: existingApproval?.mengetahui_ppk_jabatan || 'Pejabat Pembuat Komitmen (PPK)',
      menyetujui_instansi: existingApproval?.pemkab_instansi || 'DINAS KESEHATAN KAB. MALANG',
      menyetujui_nama: existingApproval?.mengetahui_ppk_nama || 'Faisal Shodiq, SKM',
      menyetujui_nip: existingApproval?.mengetahui_ppk_nip || 'NIP 198104302010011020',

      diperiksa_jabatan: 'Konsultan Pengawas',
      diperiksa_instansi: existingApproval?.konsultan_perusahaan || 'CV. ROYAL CONSULTANT',
      diperiksa_nama: existingApproval?.disetujui_konsultan_nama || 'Dedi Murdianto',
      diperiksa_subjabatan: existingApproval?.disetujui_konsultan_jabatan || 'Direktur',

      diajukan_jabatan: 'Penyedia',
      diajukan_instansi: existingApproval?.kontraktor_perusahaan || 'PT. FAIRA YUMN ATMAJAYA',
      diajukan_nama: existingApproval?.diajukan_kontraktor_nama || 'Handrian Putra A.',
      diajukan_subjabatan: existingApproval?.diajukan_kontraktor_jabatan || 'Direktur',
    };
  });

  const [diajukanKontraktorTanggal, setDiajukanKontraktorTanggal] = useState(
    existingApproval?.diajukan_kontraktor_tanggal || new Date().toISOString().split('T')[0]
  );
  const [disetujuiKonsultanTanggal, setDisetujuiKonsultanTanggal] = useState(
    existingApproval?.disetujui_konsultan_tanggal || new Date().toISOString().split('T')[0]
  );
  const [mengetahuiPpkTanggal, setMengetahuiPpkTanggal] = useState(
    existingApproval?.mengetahui_ppk_tanggal || new Date().toISOString().split('T')[0]
  );

  // Modal Picker state
  const [isPickerOpen, setIsPickerOpen] = useState(false);

  // Lampiran Dokumen PDF
  const [lampiranDokumen, setLampiranDokumen] = useState<DocumentAttachment[]>(
    existingApproval?.lampiran_dokumen || []
  );

  // Handle Project selection autofill
  const handleProjectSelect = (pId: string) => {
    setSelectedProjectId(pId);
    const p = projects.find((x) => x.id === pId);
    if (!p) return;
    setNamaProyek(p.nama_proyek);
    setKontraktorPerusahaan(p.penyedia_jasa || 'PT. FAIRA YUMN ATMA JAYA');
    setKonsultanPerusahaan(p.konsultan_pengawas || 'CV. ROYAL CONSULTANT');
    if (p.signers) {
      setSigners({
        menyetujui_jabatan: p.signers.menyetujui_jabatan || 'Pejabat Pembuat Komitmen (PPK)',
        menyetujui_instansi: p.signers.menyetujui_instansi || p.pengawas_teknis || '',
        menyetujui_nama: p.pejabat_pembuat_komitmen || p.signers.menyetujui_nama || '',
        menyetujui_nip: p.ppk_nip || p.signers.menyetujui_nip || '',

        diperiksa_jabatan: p.signers.diperiksa_jabatan || 'Konsultan Pengawas',
        diperiksa_instansi: p.signers.diperiksa_instansi || p.konsultan_pengawas || '',
        diperiksa_nama: p.direktur_konsultan || p.signers.diperiksa_nama || '',
        diperiksa_subjabatan: p.signers.diperiksa_subjabatan || 'Direktur',

        diajukan_jabatan: p.signers.diajukan_jabatan || 'Penyedia',
        diajukan_instansi: p.signers.diajukan_instansi || p.penyedia_jasa || '',
        diajukan_nama: p.direktur_penyedia || p.signers.diajukan_nama || '',
        diajukan_subjabatan: p.signers.diajukan_subjabatan || 'Direktur',
      });
    }
  };

  // Handle image upload from user computer (JPG/PNG)
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      if (event.target?.result) {
        setFotoMaterial(event.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();

    const newApproval: MaterialApproval = {
      id: existingApproval ? existingApproval.id : `mat-app-${Date.now()}`,
      project_id: selectedProjectId,
      nomor_approval: nomorApproval,
      kontraktor_perusahaan: signers.diajukan_instansi || kontraktorPerusahaan,
      konsultan_perusahaan: signers.diperiksa_instansi || konsultanPerusahaan,
      pemkab_instansi: signers.menyetujui_instansi || pemkabInstansi,
      nama_proyek: namaProyek,
      nama_material: namaMaterial || 'Material Konstruksi',
      lingkup_pekerjaan: lingkupPekerjaan,
      no_mata_pembayaran: noMataPembayaran,
      tanggal: tanggal,
      dibuat_oleh_nama: dibuatOlehNama,
      dibuat_oleh_jabatan: dibuatOlehJabatan,
      spesifikasi_material: spesifikasiMaterial,
      foto_material: fotoMaterial,
      foto_keterangan: fotoKeterangan,
      lampiran_dokumen: lampiranDokumen,
      status: status,
      checked_by: {
        mekanikal: checkedMekanikal,
        elektrikal: checkedElektrikal,
        struktur: checkedStruktur,
        arsitektur: checkedArsitektur,
        tanggal_periksa: tanggalPeriksa,
      },
      catatan_remark: catatanRemark,
      signers: signers,
      disetujui_konsultan_nama: signers.diperiksa_nama,
      disetujui_konsultan_jabatan: signers.diperiksa_subjabatan || signers.diperiksa_jabatan,
      disetujui_konsultan_tanggal: disetujuiKonsultanTanggal,
      diajukan_kontraktor_nama: signers.diajukan_nama,
      diajukan_kontraktor_jabatan: signers.diajukan_subjabatan || signers.diajukan_jabatan,
      diajukan_kontraktor_tanggal: diajukanKontraktorTanggal,
      mengetahui_ppk_nama: signers.menyetujui_nama,
      mengetahui_ppk_nip: signers.menyetujui_nip,
      mengetahui_ppk_jabatan: signers.menyetujui_jabatan,
      mengetahui_ppk_tanggal: mengetahuiPpkTanggal,
      created_at: existingApproval ? existingApproval.created_at : new Date().toISOString(),
    };

    onSaveApproval(newApproval);
    navigate('material-approval.show', newApproval.id);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4 text-slate-100 pb-12">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between bg-[#111827] p-3 rounded-xl border border-slate-800 shadow-md">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('material-approval.index')}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-sm font-bold font-mono text-slate-100 flex items-center gap-2">
              <PackageCheck className="w-4 h-4 text-sky-400" />
              <span>{existingApproval ? 'EDIT MATERIAL APPROVAL' : 'FORM PENGAJUAN MATERIAL APPROVAL'}</span>
            </h1>
            <p className="text-[10px] text-slate-400 font-mono">
              Standar Dokumen Persetujuan Material 3 Pihak (Kontraktor - Konsultan Pengawas - PPKOM)
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleSave}
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-xs shadow-lg shadow-emerald-950 transition-all cursor-pointer"
        >
          <Save className="w-4 h-4" />
          <span>SIMPAN APPROVAL</span>
        </button>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        {/* Project Selector & Nomor Approval */}
        <div className="bg-[#111827] p-4 rounded-xl border border-slate-800 shadow-md space-y-3">
          <div className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
            <Building className="w-4 h-4" />
            <span>1. INFORMASI KONTRAK &amp; DOKUMEN</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">
                Pilih Proyek (Autofill Data)
              </label>
              <select
                value={selectedProjectId}
                onChange={(e) => handleProjectSelect(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono outline-none focus:border-sky-500"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.nama_proyek}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">
                Nomor Approval *
              </label>
              <input
                type="text"
                required
                value={nomorApproval}
                onChange={(e) => setNomorApproval(e.target.value)}
                placeholder="Contoh: 001/MA/FYA-ROYAL/VIII/2026"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-sky-300 font-mono font-bold outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">
                Tanggal Pengajuan *
              </label>
              <DatePicker
                value={tanggal}
                onChange={(val) => setTanggal(val)}
                format="id-medium"
                placeholder="Pilih Tanggal..."
                required
                inputClassName="bg-slate-950 font-mono text-xs"
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-[11px] font-mono text-slate-400 mb-1">
                Nama Proyek *
              </label>
              <input
                type="text"
                required
                value={namaProyek}
                onChange={(e) => setNamaProyek(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono outline-none focus:border-sky-500 font-bold"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">
                Kontraktor Pelaksana
              </label>
              <input
                type="text"
                value={kontraktorPerusahaan}
                onChange={(e) => setKontraktorPerusahaan(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">
                Konsultan Pengawas
              </label>
              <input
                type="text"
                value={konsultanPerusahaan}
                onChange={(e) => setKonsultanPerusahaan(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">
                Instansi Pemilik Proyek
              </label>
              <input
                type="text"
                value={pemkabInstansi}
                onChange={(e) => setPemkabInstansi(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono outline-none"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Material & Lampiran Dokumen */}
        <div className="bg-[#111827] p-4 rounded-xl border border-slate-800 shadow-md space-y-3">
          <div className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2">
              <PackageCheck className="w-4 h-4" />
              <span>2. DETAIL MATERIAL &amp; LAMPIRAN DOKUMEN</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">
                Nama Material yang Diajukan *
              </label>
              <input
                type="text"
                required
                value={namaMaterial}
                onChange={(e) => setNamaMaterial(e.target.value)}
                placeholder="Contoh: BESI BJTPS D13, Semen Gresik PPC, Pasir Cor Lumajang"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-100 font-bold font-mono outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1 flex items-center justify-between">
                <span>Lampiran Dokumen / Keterangan</span>
                <span className="text-sky-400 text-[10px]">Brosur / TDS / Mill Certificate</span>
              </label>
              <input
                type="text"
                value={noMataPembayaran}
                onChange={(e) => setNoMataPembayaran(e.target.value)}
                placeholder="Contoh: Brosur Broschure K150 & Mill Cert SNI"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-sky-300 font-mono font-bold outline-none focus:border-sky-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-mono text-slate-400 mb-1">
                Lingkup Pekerjaan
              </label>
              <input
                type="text"
                value={lingkupPekerjaan}
                onChange={(e) => setLingkupPekerjaan(e.target.value)}
                placeholder="Contoh: 1. PEKERJAAN PENULANGAN STRUKTUR / PEKERJAAN BETON"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono outline-none focus:border-sky-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-mono text-slate-400 mb-1">
                Uraian Spesifikasi Teknis, Merk, Tipe, SNI *
              </label>
              <textarea
                rows={4}
                required
                value={spesifikasiMaterial}
                onChange={(e) => setSpesifikasiMaterial(e.target.value)}
                placeholder="Tuliskan spesifikasi detail material, misal:&#10;1. BESI TULANGAN D13 ULIR&#10;Merk: HIJ TS 420 D13 SNI&#10;Kualitas: SNI 2052:2017&#10;Pabrik: PT. Hanil Jaya Steel"
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-3 text-xs text-slate-200 font-mono outline-none focus:border-sky-500"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Foto Material & Upload */}
        <div className="bg-[#111827] p-4 rounded-xl border border-slate-800 shadow-md space-y-3">
          <div className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
            <ImageIcon className="w-4 h-4" />
            <span>3. FOTO CONTOH MATERIAL / DOKUMENTASI FISIK</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
            {/* Image Preview */}
            <div className="md:col-span-5 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden p-2 text-center">
              {fotoMaterial ? (
                <img
                  src={fotoMaterial}
                  alt="Sampel Material"
                  className="w-full h-48 object-cover rounded-lg border border-slate-800"
                />
              ) : (
                <div className="h-48 flex flex-col items-center justify-center text-slate-600">
                  <ImageIcon className="w-12 h-12 mb-2" />
                  <span className="text-xs font-mono">Belum ada foto material</span>
                </div>
              )}
            </div>

            {/* Upload Controls & Presets */}
            <div className="md:col-span-7 space-y-3">
              <div>
                <label className="block text-[11px] font-mono text-slate-400 mb-1">
                  Upload Foto Material (JPG / PNG):
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="block w-full text-xs text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-mono file:font-semibold file:bg-sky-600 file:text-white hover:file:bg-sky-500 cursor-pointer bg-slate-950 p-1.5 rounded-lg border border-slate-700"
                />
              </div>

              <div>
                <label className="block text-[11px] font-mono text-slate-400 mb-1">
                  Keterangan Foto:
                </label>
                <input
                  type="text"
                  value={fotoKeterangan}
                  onChange={(e) => setFotoKeterangan(e.target.value)}
                  placeholder="Contoh: Foto contoh material besi ulir D13 SNI"
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 font-mono outline-none focus:border-sky-500"
                />
              </div>

              {/* Sample Presets */}
              <div className="pt-2 border-t border-slate-800/80">
                <span className="text-[10px] text-slate-400 font-mono block mb-1.5">
                  Atau gunakan contoh foto standar:
                </span>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setFotoMaterial(sampleMaterialPhotoRebar);
                      setFotoKeterangan('Foto contoh material besi ulir D13 SNI');
                    }}
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-[11px] font-mono text-slate-200 rounded border border-slate-700 cursor-pointer"
                  >
                    Contoh Besi Ulir
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFotoMaterial(sampleMaterialPhotoCement);
                      setFotoKeterangan('Foto kemasan zak Semen Tiga Roda 40kg');
                    }}
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-[11px] font-mono text-slate-200 rounded border border-slate-700 cursor-pointer"
                  >
                    Contoh Semen Zak
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setFotoMaterial(sampleMaterialPhotoSand);
                      setFotoKeterangan('Foto stockpile pasir cor Lumajang di site');
                    }}
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-[11px] font-mono text-slate-200 rounded border border-slate-700 cursor-pointer"
                  >
                    Contoh Pasir Cor
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Checked By & Status Approval */}
        <div className="bg-[#111827] p-4 rounded-xl border border-slate-800 shadow-md space-y-3">
          <div className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
            <CheckCircle2 className="w-4 h-4" />
            <span>4. BIDANG / DISIPLIN PEMERIKSA &amp; STATUS APPROVAL</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-2">
                Checked By (Disiplin Terkait):
              </label>
              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checkedStruktur}
                    onChange={(e) => setCheckedStruktur(e.target.checked)}
                    className="w-4 h-4 accent-sky-500 rounded cursor-pointer"
                  />
                  <span className="text-xs font-mono text-slate-200">STRUKTUR</span>
                </label>

                <label className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checkedArsitektur}
                    onChange={(e) => setCheckedArsitektur(e.target.checked)}
                    className="w-4 h-4 accent-sky-500 rounded cursor-pointer"
                  />
                  <span className="text-xs font-mono text-slate-200">ARSITEKTUR</span>
                </label>

                <label className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checkedMekanikal}
                    onChange={(e) => setCheckedMekanikal(e.target.checked)}
                    className="w-4 h-4 accent-sky-500 rounded cursor-pointer"
                  />
                  <span className="text-xs font-mono text-slate-200">MEKANIKAL</span>
                </label>

                <label className="flex items-center gap-2 bg-slate-950 p-2.5 rounded-lg border border-slate-800 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={checkedElektrikal}
                    onChange={(e) => setCheckedElektrikal(e.target.checked)}
                    className="w-4 h-4 accent-sky-500 rounded cursor-pointer"
                  />
                  <span className="text-xs font-mono text-slate-200">ELEKTRIKAL</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-2">
                Status Keputusan Approval:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setStatus('APPROVED')}
                  className={`p-2.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer text-center ${
                    status === 'APPROVED'
                      ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  ✓ APPROVED (DISETUJUI)
                </button>
                <button
                  type="button"
                  onClick={() => setStatus('PENDING')}
                  className={`p-2.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer text-center ${
                    status === 'PENDING'
                      ? 'bg-amber-600 text-white border-amber-500 shadow-md'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  ⏳ PENDING (MENUNGGU)
                </button>
                <button
                  type="button"
                  onClick={() => setStatus('REVISION')}
                  className={`p-2.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer text-center ${
                    status === 'REVISION'
                      ? 'bg-orange-600 text-white border-orange-500 shadow-md'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  ⚠️ REVISION (REVISI)
                </button>
                <button
                  type="button"
                  onClick={() => setStatus('REJECTED')}
                  className={`p-2.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer text-center ${
                    status === 'REJECTED'
                      ? 'bg-rose-600 text-white border-rose-500 shadow-md'
                      : 'bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  ✗ REJECTED (DITOLAK)
                </button>
              </div>
            </div>

            <div className="md:col-span-2">
              <label className="block text-[11px] font-mono text-slate-400 mb-1">
                Catatan / Rekomendasi Konsultan &amp; PPKOM
              </label>
              <textarea
                rows={2}
                value={catatanRemark}
                onChange={(e) => setCatatanRemark(e.target.value)}
                placeholder="Catatan hasil pengujian laboratorium atau instruksi khusus di lapangan..."
                className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-xs text-slate-200 font-mono outline-none focus:border-sky-500"
              />
            </div>
          </div>
        </div>

        {/* Section 5: Upload Lampiran Dokumen PDF Material */}
        <PdfAttachmentUploader
          attachments={lampiranDokumen}
          onChange={setLampiranDokumen}
          projectName={namaProyek}
          defaultCategory="BROSUR_MATERIAL"
          title="Upload Lampiran Dokumen PDF (Brosur, Mill Certificate, Hasil Lab, TDS/MSDS)"
          description="Unggah file PDF pendukung material seperti Sertifikat Uji Tarik Baja, Mill Certificate Pabrik Semen, Hasil Uji Laboratorium Agregat, atau Lembar Data Teknis (TDS)."
        />

        {/* Section 6: Penandatangan Dokumen (3 Kolom Resmi) */}
        <DocumentSignersSection signers={signers} onChange={setSigners} />

        {/* Bottom Actions */}
        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={() => navigate('material-approval.index')}
            className="px-4 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-mono text-xs cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-mono font-bold text-xs shadow-lg shadow-emerald-950 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>SIMPAN APPROVAL SELESAI</span>
          </button>
        </div>
      </form>

      {/* Mata Pembayaran Picker Modal */}
      <MataPembayaranPickerModal
        isOpen={isPickerOpen}
        onClose={() => setIsPickerOpen(false)}
        onSelect={(item) => {
          setNoMataPembayaran(item.kode);
          if (!namaMaterial) {
            setNamaMaterial(item.uraian);
          }
          if (item.kategori) {
            setLingkupPekerjaan(`1. ${item.kategori.toUpperCase()}`);
          }
        }}
        currentKode={noMataPembayaran}
      />
    </div>
  );
};
