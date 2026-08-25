import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  FileCheck2,
  Building,
  CheckSquare,
  Square,
  Sparkles,
} from 'lucide-react';
import {
  ProjectProfile,
  ProjectSigner,
  RequestForWork,
  RfwItemPekerjaan,
  RfwMaterial,
  RfwPeralatan,
  RfwTenagaKerja,
  DocumentAttachment,
} from '../types';
import { storage } from '../utils/storage';
import { DocumentSignersSection } from '../components/DocumentSignersSection';
import { PdfAttachmentUploader } from '../components/PdfAttachmentUploader';

interface RfwCreateViewProps {
  projects: ProjectProfile[];
  onSaveRfw: (rfw: RequestForWork) => void;
  navigate: (route: string, id?: string) => void;
  editId?: string;
}

export const RfwCreateView: React.FC<RfwCreateViewProps> = ({
  projects,
  onSaveRfw,
  navigate,
  editId,
}) => {
  const existingRfw = editId ? storage.getRfwById(editId) : undefined;
  const defaultProj = projects.find((p) => p.is_default) || projects[0];

  const [selectedProjectId, setSelectedProjectId] = useState<string>(
    existingRfw?.project_id || defaultProj?.id || ''
  );

  // Top Info State
  const [namaKontrak, setNamaKontrak] = useState(
    existingRfw?.nama_kontrak || defaultProj?.nama_proyek || ''
  );
  const [noKontrak, setNoKontrak] = useState(
    existingRfw?.no_kontrak || defaultProj?.no_kontrak || ''
  );
  const [tglMulaiKontrak, setTglMulaiKontrak] = useState(
    existingRfw?.tgl_mulai_kontrak || defaultProj?.tanggal_kontrak || '20 Juli 2026'
  );
  const [masaKontrak, setMasaKontrak] = useState(
    existingRfw?.masa_kontrak || defaultProj?.waktu_pelaksanaan || '150 (Seratus Lima Puluh) Hari Kalender'
  );
  const [lokasiPekerjaan, setLokasiPekerjaan] = useState(
    existingRfw?.lokasi_pekerjaan || defaultProj?.lokasi_proyek || 'Kecamatan Karangploso, Kab. Malang'
  );
  const [kontraktorPelaksana, setKontraktorPelaksana] = useState(
    existingRfw?.kontraktor_pelaksana || 'PT. FAIRA YUMN ATMAJAYA'
  );
  const [konsultanPengawas, setKonsultanPengawas] = useState(
    existingRfw?.konsultan_pengawas || defaultProj?.konsultan_pengawas || 'CV. ROYAL CONSULTANT'
  );

  // Request Metadata
  const [noRequest, setNoRequest] = useState(
    existingRfw?.no_request || '001/RFW/FYA-DKM/VII/2026'
  );
  const [tglRequest, setTglRequest] = useState(
    existingRfw?.tgl_request || '28 Juli 2026'
  );
  const [tglMulaiItem, setTglMulaiItem] = useState(
    existingRfw?.tgl_mulai_item || '29 Juli 2026'
  );
  const [estimasiWaktu, setEstimasiWaktu] = useState(
    existingRfw?.estimasi_waktu || '5 (Lima) Hari Kerja'
  );
  const [lokasiItemPekerjaan, setLokasiItemPekerjaan] = useState(
    existingRfw?.lokasi_item_pekerjaan || 'Lantai 1 Zona Rawat Inap & Selasar Barat'
  );

  // Items Pekerjaan
  const [itemsPekerjaan, setItemsPekerjaan] = useState<RfwItemPekerjaan[]>(
    existingRfw?.items_pekerjaan || [
      { id: '1', no_mata_pembayaran: 'Div. 3.1', item_pekerjaan: 'Pekerjaan Pembesian Kolom Praktis & Balok Ring', volume: '24.50', satuan: 'm3' },
      { id: '2', no_mata_pembayaran: 'Div. 3.2', item_pekerjaan: 'Pemasangan Bekisting Kolom & Balok Struktur', volume: '48.00', satuan: 'm2' },
      { id: '3', no_mata_pembayaran: 'Div. 3.3', item_pekerjaan: 'Pengecoran Beton Kolom K-250 Manual Mixer', volume: '12.00', satuan: 'm3' },
      { id: '4', no_mata_pembayaran: 'Div. 4.1', item_pekerjaan: 'Pemasangan Dinding Bata Ringan Hebel (t:10cm)', volume: '65.00', satuan: 'm2' },
    ]
  );

  // Materials
  const [materials, setMaterials] = useState<RfwMaterial[]>(
    existingRfw?.materials || [
      { id: '1', material: 'Semen Portland Gresik PPC 40kg', volume: '120', satuan: 'Zak' },
      { id: '2', material: 'Pasir Cor Lumajang Ayak', volume: '18', satuan: 'm3' },
      { id: '3', material: 'Kerikil / Split Cor 1-2', volume: '14', satuan: 'm3' },
      { id: '4', material: 'Besi Beton Ulir D13 & Polos D10', volume: '85', satuan: 'Btg' },
      { id: '5', material: 'Multiplex 12mm & Kaso 5/7', volume: '40', satuan: 'Lbr' },
      { id: '6', material: 'Bata Ringan Hebel AAC 10x20x60', volume: '12', satuan: 'm3' },
    ]
  );

  // Peralatan
  const [peralatan, setPeralatan] = useState<RfwPeralatan[]>(
    existingRfw?.peralatan || [
      { id: '1', peralatan: 'Concrete Mixer / Molen 0.35 m3', jumlah: '2', satuan: 'Unit' },
      { id: '2', peralatan: 'Concrete Vibrator Elektrik', jumlah: '2', satuan: 'Unit' },
      { id: '3', peralatan: 'Bar Bender & Bar Cutter Manual', jumlah: '1', satuan: 'Unit' },
      { id: '4', peralatan: 'Scaffolding Main Frame & Catwalk', jumlah: '30', satuan: 'Unit' },
      { id: '5', peralatan: 'Gerobak Dorong (Artco)', jumlah: '4', satuan: 'Unit' },
    ]
  );

  // Tenaga Kerja
  const [tenagaKerja, setTenagaKerja] = useState<RfwTenagaKerja[]>(
    existingRfw?.tenaga_kerja || [
      { id: '1', tenaga_kerja: 'SITE MANAGER', jumlah: '1', satuan: 'Org.' },
      { id: '2', tenaga_kerja: 'PELAKSANA LAPANGAN', jumlah: '1', satuan: 'Org.' },
      { id: '3', tenaga_kerja: 'SUPERVISOR PELAKS. K3', jumlah: '1', satuan: 'Org.' },
      { id: '4', tenaga_kerja: 'KEPALA TUKANG', jumlah: '2', satuan: 'Org.' },
      { id: '5', tenaga_kerja: 'MANDOR', jumlah: '2', satuan: 'Org.' },
      { id: '6', tenaga_kerja: 'TUKANG AHLI', jumlah: '6', satuan: 'Org.' },
      { id: '7', tenaga_kerja: 'PEKERJA / KENET', jumlah: '12', satuan: 'Org.' },
    ]
  );

  // Keterangan Material
  const [sumberMaterial, setSumberMaterial] = useState(
    existingRfw?.keterangan_material?.sumber_material ||
      'Distributor Resmi Semen Gresik Malang & Quari Pasir Lumajang'
  );
  const [posisiMaterial, setPosisiMaterial] = useState(
    existingRfw?.keterangan_material?.posisi_material ||
      'Gudang Proyek & Stockpile Lapangan Terlindungi Terpal'
  );
  const [kondisiMaterial, setKondisiMaterial] = useState(
    existingRfw?.keterangan_material?.kondisi_material ||
      'Baik, Segar, Bebas Kontaminasi / Lolos Uji Visual'
  );

  // Dokumen Pendukung
  const [gambarRencana, setGambarRencana] = useState<boolean>(
    existingRfw?.dokumen_pendukung?.gambar_rencana ?? true
  );
  const [gambarKerja, setGambarKerja] = useState<boolean>(
    existingRfw?.dokumen_pendukung?.gambar_kerja ?? true
  );
  const [dokumenLain, setDokumenLain] = useState<boolean>(
    existingRfw?.dokumen_pendukung?.dokumen_lain ?? true
  );
  const [keteranganDokumenLain, setKeteranganDokumenLain] = useState(
    existingRfw?.dokumen_pendukung?.keterangan_dokumen_lain ||
      'Job Mix Formula (JMF) Pengecoran & Sertifikat Uji Tarik Baja Tulangan'
  );

  // Lampiran Dokumen PDF
  const [lampiranDokumen, setLampiranDokumen] = useState<DocumentAttachment[]>(
    existingRfw?.lampiran_dokumen || []
  );

  const handleAutoCheckDocument = (category: string, title: string) => {
    if (category === 'GAMBAR_RENCANA') {
      setGambarRencana(true);
    } else if (category === 'GAMBAR_KERJA') {
      setGambarKerja(true);
    } else if (category === 'JMF_PENGECORAN' || category === 'UJI_TARIK_BAJA' || category === 'DOKUMEN_LAIN') {
      setDokumenLain(true);
      if (title && !keteranganDokumenLain.toLowerCase().includes(title.toLowerCase())) {
        setKeteranganDokumenLain((prev) => (prev ? `${prev}, ${title}` : title));
      }
    }
  };

  // Signers (3 Kolom Resmi)
  const [signers, setSigners] = useState<ProjectSigner>(() => {
    if (existingRfw?.signers) {
      const s = existingRfw.signers;
      return {
        menyetujui_jabatan: s.menyetujui_jabatan || s.ppk_jabatan || 'Pengawas / Tim Teknis',
        menyetujui_instansi: s.menyetujui_instansi || 'DINAS KESEHATAN KAB. MALANG',
        menyetujui_nama: s.menyetujui_nama || s.ppk_nama || 'Faisal Shodiq, SKM',
        menyetujui_nip: s.menyetujui_nip || s.ppk_nip || 'NIP 198104302010011020',

        diperiksa_jabatan: s.diperiksa_jabatan || s.konsultan_jabatan || 'Konsultan Pengawas',
        diperiksa_instansi: s.diperiksa_instansi || 'CV. ROYAL CONSULTANT',
        diperiksa_nama: s.diperiksa_nama || s.konsultan_nama || 'Dedi Murdianto',
        diperiksa_subjabatan: s.diperiksa_subjabatan || 'Direktur',

        diajukan_jabatan: s.diajukan_jabatan || s.kontraktor_jabatan || 'Penyedia',
        diajukan_instansi: s.diajukan_instansi || 'PT. FAIRA YUMN ATMAJAYA',
        diajukan_nama: s.diajukan_nama || s.kontraktor_nama || 'Handrian Putra A.',
        diajukan_subjabatan: s.diajukan_subjabatan || 'Direktur',
      };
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
  });

  // Autofill on Project Change
  const handleProjectSelect = (pId: string) => {
    setSelectedProjectId(pId);
    const p = projects.find((x) => x.id === pId);
    if (!p) return;
    setNamaKontrak(p.nama_proyek);
    setNoKontrak(p.no_kontrak);
    setTglMulaiKontrak(p.tanggal_kontrak);
    setMasaKontrak(p.waktu_pelaksanaan || '150 Hari Kalender');
    setLokasiPekerjaan(p.lokasi_proyek || 'Kecamatan Karangploso, Kab. Malang');
    setKonsultanPengawas(p.konsultan_pengawas);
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

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const newRfw: RequestForWork = {
      id: existingRfw ? existingRfw.id : `rfw-${Date.now()}`,
      project_id: selectedProjectId,
      nama_kontrak: namaKontrak,
      no_kontrak: noKontrak,
      tgl_mulai_kontrak: tglMulaiKontrak,
      masa_kontrak: masaKontrak,
      lokasi_pekerjaan: lokasiPekerjaan,
      kontraktor_pelaksana: kontraktorPelaksana,
      konsultan_pengawas: konsultanPengawas,
      no_request: noRequest,
      tgl_request: tglRequest,
      tgl_mulai_item: tglMulaiItem,
      estimasi_waktu: estimasiWaktu,
      lokasi_item_pekerjaan: lokasiItemPekerjaan,
      items_pekerjaan: itemsPekerjaan.filter((it) => it.item_pekerjaan.trim() !== ''),
      materials: materials.filter((m) => m.material.trim() !== ''),
      peralatan: peralatan.filter((p) => p.peralatan.trim() !== ''),
      tenaga_kerja: tenagaKerja.filter((t) => t.tenaga_kerja.trim() !== ''),
      keterangan_material: {
        sumber_material: sumberMaterial,
        posisi_material: posisiMaterial,
        kondisi_material: kondisiMaterial,
      },
      dokumen_pendukung: {
        gambar_rencana: gambarRencana,
        gambar_kerja: gambarKerja,
        dokumen_lain: dokumenLain,
        keterangan_dokumen_lain: keteranganDokumenLain,
      },
      lampiran_dokumen: lampiranDokumen,
      signers: {
        ...signers,
        kontraktor_nama: signers.diajukan_nama,
        kontraktor_jabatan: signers.diajukan_subjabatan || signers.diajukan_jabatan,
        konsultan_nama: signers.diperiksa_nama,
        konsultan_jabatan: signers.diperiksa_subjabatan || signers.diperiksa_jabatan,
        ppk_nama: signers.menyetujui_nama,
        ppk_nip: signers.menyetujui_nip,
        ppk_jabatan: signers.menyetujui_jabatan,
      },
      created_at: existingRfw ? existingRfw.created_at : new Date().toISOString(),
    };

    onSaveRfw(newRfw);
    navigate('rfw.show', newRfw.id);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4 text-slate-100">
      {/* Top Action Bar */}
      <div className="flex items-center justify-between bg-[#111827] p-3 rounded-xl border border-slate-800 shadow-md">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => navigate('rfw.index')}
            className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>KEMBALI KE RIWAYAT</span>
          </button>
          <div>
            <h1 className="text-sm font-bold text-slate-100 font-mono flex items-center gap-2">
              <span>{editId ? 'EDIT REQUEST FOR WORK' : 'FORMULIR PENGAJUAN REQUEST FOR WORK (RFW)'}</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono">
                PT. FAIRA YUMN ATMAJAYA
              </span>
            </h1>
          </div>
        </div>

        {/* Project Profile Selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-400 font-mono hidden sm:inline-block">
            PILIH MASTER PROYEK:
          </span>
          <select
            value={selectedProjectId}
            onChange={(e) => handleProjectSelect(e.target.value)}
            className="bg-slate-900 border border-sky-500/50 rounded-lg px-2.5 py-1 text-xs text-sky-200 font-mono focus:ring-1 focus:ring-sky-500 outline-none"
          >
            {projects.map((p) => (
              <option key={p.id} value={p.id}>
                {p.nama_proyek} {p.is_default ? '(Default)' : ''}
              </option>
            ))}
          </select>
        </div>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        {/* Section 1: Informasi Kontrak Induk */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h2 className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider flex items-center gap-2">
              <Building className="w-4 h-4" />
              <span>1. INFORMASI KONTRAK PELAKSANAAN</span>
            </h2>
            <span className="text-[10px] text-slate-400 font-mono">
              Auto-filled dari Profil Proyek
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div>
              <label className="block text-slate-400 font-mono text-[11px] mb-1">
                NAMA KONTRAK PEKERJAAN
              </label>
              <input
                type="text"
                value={namaKontrak}
                onChange={(e) => setNamaKontrak(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs focus:border-sky-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono text-[11px] mb-1">
                NO. KONTRAK PELAKSANAAN
              </label>
              <input
                type="text"
                value={noKontrak}
                onChange={(e) => setNoKontrak(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs font-mono focus:border-sky-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono text-[11px] mb-1">
                TGL. MULAI KONTRAK
              </label>
              <input
                type="text"
                value={tglMulaiKontrak}
                onChange={(e) => setTglMulaiKontrak(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs focus:border-sky-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono text-[11px] mb-1">
                MASA KONTRAK PELAKSANAAN
              </label>
              <input
                type="text"
                value={masaKontrak}
                onChange={(e) => setMasaKontrak(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs focus:border-sky-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono text-[11px] mb-1">
                LOKASI PEKERJAAN
              </label>
              <input
                type="text"
                value={lokasiPekerjaan}
                onChange={(e) => setLokasiPekerjaan(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs focus:border-sky-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono text-[11px] mb-1">
                KONSULTAN PENGAWAS
              </label>
              <input
                type="text"
                value={konsultanPengawas}
                onChange={(e) => setKonsultanPengawas(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs focus:border-sky-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Metadata Pengajuan (Request) */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 space-y-3">
          <h2 className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider border-b border-slate-800 pb-2">
            2. DETAIL NOMOR &amp; JADWAL PENGAJUAN (REQUEST)
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div>
              <label className="block text-slate-400 font-mono text-[11px] mb-1">
                NO. REQUEST
              </label>
              <input
                type="text"
                value={noRequest}
                onChange={(e) => setNoRequest(e.target.value)}
                required
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs font-mono font-bold focus:border-sky-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono text-[11px] mb-1">
                TGL. REQUEST
              </label>
              <input
                type="text"
                value={tglRequest}
                onChange={(e) => setTglRequest(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs focus:border-sky-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono text-[11px] mb-1">
                TGL. MULAI ITEM PEKERJAAN
              </label>
              <input
                type="text"
                value={tglMulaiItem}
                onChange={(e) => setTglMulaiItem(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs font-bold text-emerald-400 focus:border-sky-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono text-[11px] mb-1">
                ESTIMASI WAKTU PELAKS.
              </label>
              <input
                type="text"
                value={estimasiWaktu}
                onChange={(e) => setEstimasiWaktu(e.target.value)}
                placeholder="mis. 5 (Lima) Hari Kerja"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs focus:border-sky-500 outline-none"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-slate-400 font-mono text-[11px] mb-1">
                LOKASI ITEM PEKERJAAN
              </label>
              <input
                type="text"
                value={lokasiItemPekerjaan}
                onChange={(e) => setLokasiItemPekerjaan(e.target.value)}
                placeholder="mis. Lantai 1 Zona Rawat Inap & Selasar Barat"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 text-xs focus:border-sky-500 outline-none"
              />
            </div>
          </div>
        </div>

        {/* Section 3: Item Pekerjaan Table */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h2 className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider">
              3. ITEM PEKERJAAN YANG DIAJUKAN
            </h2>
            <button
              type="button"
              onClick={() =>
                setItemsPekerjaan([
                  ...itemsPekerjaan,
                  { id: String(Date.now()), no_mata_pembayaran: '', item_pekerjaan: '', volume: '', satuan: '' },
                ])
              }
              className="flex items-center gap-1 text-[11px] font-mono text-sky-400 hover:text-sky-300 bg-sky-500/10 px-2.5 py-1 rounded border border-sky-500/20 cursor-pointer"
            >
              <Plus className="w-3 h-3" />
              <span>+ Tambah Baris Item</span>
            </button>
          </div>

          <div className="space-y-2">
            {itemsPekerjaan.map((it, idx) => (
              <div key={it.id} className="grid grid-cols-12 gap-2 items-center bg-slate-900/60 p-2 rounded-lg border border-slate-800">
                <div className="col-span-3">
                  <input
                    type="text"
                    placeholder="No. Mata Pembayaran (mis. Div. 3.1)"
                    value={it.no_mata_pembayaran}
                    onChange={(e) => {
                      const copy = [...itemsPekerjaan];
                      copy[idx].no_mata_pembayaran = e.target.value;
                      setItemsPekerjaan(copy);
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-slate-200 font-mono outline-none"
                  />
                </div>
                <div className="col-span-5">
                  <input
                    type="text"
                    placeholder="Nama Item Pekerjaan"
                    value={it.item_pekerjaan}
                    onChange={(e) => {
                      const copy = [...itemsPekerjaan];
                      copy[idx].item_pekerjaan = e.target.value;
                      setItemsPekerjaan(copy);
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-slate-200 outline-none"
                  />
                </div>
                <div className="col-span-2">
                  <input
                    type="text"
                    placeholder="Vol (mis. 24.50)"
                    value={it.volume}
                    onChange={(e) => {
                      const copy = [...itemsPekerjaan];
                      copy[idx].volume = e.target.value;
                      setItemsPekerjaan(copy);
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-slate-200 font-mono text-center outline-none"
                  />
                </div>
                <div className="col-span-1">
                  <input
                    type="text"
                    placeholder="Sat (m3/m2)"
                    value={it.satuan}
                    onChange={(e) => {
                      const copy = [...itemsPekerjaan];
                      copy[idx].satuan = e.target.value;
                      setItemsPekerjaan(copy);
                    }}
                    className="w-full bg-slate-950 border border-slate-700 rounded px-2 py-1 text-xs text-slate-200 font-mono text-center outline-none"
                  />
                </div>
                <div className="col-span-1 text-center">
                  <button
                    type="button"
                    onClick={() => {
                      if (itemsPekerjaan.length > 1) {
                        setItemsPekerjaan(itemsPekerjaan.filter((_, i) => i !== idx));
                      }
                    }}
                    className="text-slate-500 hover:text-rose-400 p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: 3-Column Resources (Material, Peralatan, Tenaga Kerja) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Material */}
          <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
              <h3 className="text-xs font-bold text-amber-400 uppercase font-mono">
                Material yg Digunakan
              </h3>
              <button
                type="button"
                onClick={() => setMaterials([...materials, { id: String(Date.now()), material: '', volume: '', satuan: '' }])}
                className="text-[10px] text-amber-400 font-mono hover:underline"
              >
                + Tambah
              </button>
            </div>
            <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
              {materials.map((m, idx) => (
                <div key={m.id} className="flex gap-1 items-center text-xs">
                  <input
                    type="text"
                    placeholder="Material"
                    value={m.material}
                    onChange={(e) => {
                      const copy = [...materials];
                      copy[idx].material = e.target.value;
                      setMaterials(copy);
                    }}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] text-slate-200 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Vol"
                    value={m.volume}
                    onChange={(e) => {
                      const copy = [...materials];
                      copy[idx].volume = e.target.value;
                      setMaterials(copy);
                    }}
                    className="w-12 bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-[11px] font-mono text-center text-slate-200 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Sat"
                    value={m.satuan}
                    onChange={(e) => {
                      const copy = [...materials];
                      copy[idx].satuan = e.target.value;
                      setMaterials(copy);
                    }}
                    className="w-12 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-[11px] font-mono text-center text-slate-200 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setMaterials(materials.filter((_, i) => i !== idx))}
                    className="text-slate-500 hover:text-rose-400 p-0.5"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Peralatan */}
          <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
              <h3 className="text-xs font-bold text-sky-400 uppercase font-mono">
                Peralatan Lapangan
              </h3>
              <button
                type="button"
                onClick={() => setPeralatan([...peralatan, { id: String(Date.now()), peralatan: '', jumlah: '', satuan: 'Unit' }])}
                className="text-[10px] text-sky-400 font-mono hover:underline"
              >
                + Tambah
              </button>
            </div>
            <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
              {peralatan.map((p, idx) => (
                <div key={p.id} className="flex gap-1 items-center text-xs">
                  <input
                    type="text"
                    placeholder="Peralatan"
                    value={p.peralatan}
                    onChange={(e) => {
                      const copy = [...peralatan];
                      copy[idx].peralatan = e.target.value;
                      setPeralatan(copy);
                    }}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] text-slate-200 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Jml"
                    value={p.jumlah}
                    onChange={(e) => {
                      const copy = [...peralatan];
                      copy[idx].jumlah = e.target.value;
                      setPeralatan(copy);
                    }}
                    className="w-12 bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-[11px] font-mono text-center text-slate-200 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Sat"
                    value={p.satuan}
                    onChange={(e) => {
                      const copy = [...peralatan];
                      copy[idx].satuan = e.target.value;
                      setPeralatan(copy);
                    }}
                    className="w-12 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-[11px] font-mono text-center text-slate-200 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setPeralatan(peralatan.filter((_, i) => i !== idx))}
                    className="text-slate-500 hover:text-rose-400 p-0.5"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Tenaga Kerja */}
          <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between border-b border-slate-800 pb-1.5">
              <h3 className="text-xs font-bold text-emerald-400 uppercase font-mono">
                Tenaga Kerja
              </h3>
              <button
                type="button"
                onClick={() => setTenagaKerja([...tenagaKerja, { id: String(Date.now()), tenaga_kerja: '', jumlah: '', satuan: 'Org.' }])}
                className="text-[10px] text-emerald-400 font-mono hover:underline"
              >
                + Tambah
              </button>
            </div>
            <div className="space-y-1.5 max-h-60 overflow-y-auto pr-1">
              {tenagaKerja.map((t, idx) => (
                <div key={t.id} className="flex gap-1 items-center text-xs">
                  <input
                    type="text"
                    placeholder="Tugas/Jabatan"
                    value={t.tenaga_kerja}
                    onChange={(e) => {
                      const copy = [...tenagaKerja];
                      copy[idx].tenaga_kerja = e.target.value;
                      setTenagaKerja(copy);
                    }}
                    className="flex-1 bg-slate-900 border border-slate-700 rounded px-2 py-1 text-[11px] text-slate-200 outline-none"
                  />
                  <input
                    type="text"
                    placeholder="Jml"
                    value={t.jumlah}
                    onChange={(e) => {
                      const copy = [...tenagaKerja];
                      copy[idx].jumlah = e.target.value;
                      setTenagaKerja(copy);
                    }}
                    className="w-12 bg-slate-900 border border-slate-700 rounded px-1.5 py-1 text-[11px] font-mono text-center text-slate-200 outline-none font-bold text-emerald-400"
                  />
                  <input
                    type="text"
                    placeholder="Sat"
                    value={t.satuan}
                    onChange={(e) => {
                      const copy = [...tenagaKerja];
                      copy[idx].satuan = e.target.value;
                      setTenagaKerja(copy);
                    }}
                    className="w-12 bg-slate-900 border border-slate-700 rounded px-1 py-1 text-[11px] font-mono text-center text-slate-200 outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setTenagaKerja(tenagaKerja.filter((_, i) => i !== idx))}
                    className="text-slate-500 hover:text-rose-400 p-0.5"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Section 5: Keterangan Material & Dokumen Pendukung */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 space-y-2.5">
            <h3 className="text-xs font-bold text-sky-400 uppercase font-mono border-b border-slate-800 pb-1.5">
              Keterangan Material
            </h3>
            <div>
              <label className="block text-slate-400 font-mono text-[10px] mb-1">
                SUMBER MATERIAL
              </label>
              <input
                type="text"
                value={sumberMaterial}
                onChange={(e) => setSumberMaterial(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-xs text-slate-200 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono text-[10px] mb-1">
                POSISI MATERIAL
              </label>
              <input
                type="text"
                value={posisiMaterial}
                onChange={(e) => setPosisiMaterial(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-xs text-slate-200 outline-none"
              />
            </div>
            <div>
              <label className="block text-slate-400 font-mono text-[10px] mb-1">
                KONDISI MATERIAL
              </label>
              <input
                type="text"
                value={kondisiMaterial}
                onChange={(e) => setKondisiMaterial(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-xs text-slate-200 outline-none"
              />
            </div>
          </div>

          <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 space-y-2.5">
            <h3 className="text-xs font-bold text-sky-400 uppercase font-mono border-b border-slate-800 pb-1.5">
              Keterangan Kelengkapan Dokumen Pendukung )*
            </h3>
            <div className="space-y-2 pt-1 text-xs">
              <label className="flex items-center justify-between p-2 rounded bg-slate-900/60 border border-slate-800 cursor-pointer">
                <span className="font-semibold text-slate-200">GAMBAR RENCANA</span>
                <input
                  type="checkbox"
                  checked={gambarRencana}
                  onChange={(e) => setGambarRencana(e.target.checked)}
                  className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500"
                />
              </label>
              <label className="flex items-center justify-between p-2 rounded bg-slate-900/60 border border-slate-800 cursor-pointer">
                <span className="font-semibold text-slate-200">GAMBAR KERJA / SHOP DRAWING</span>
                <input
                  type="checkbox"
                  checked={gambarKerja}
                  onChange={(e) => setGambarKerja(e.target.checked)}
                  className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500"
                />
              </label>
              <label className="flex items-center justify-between p-2 rounded bg-slate-900/60 border border-slate-800 cursor-pointer">
                <span className="font-semibold text-slate-200">DOKUMEN PENDUKUNG LAIN</span>
                <input
                  type="checkbox"
                  checked={dokumenLain}
                  onChange={(e) => setDokumenLain(e.target.checked)}
                  className="w-4 h-4 rounded text-sky-600 focus:ring-sky-500"
                />
              </label>
              {dokumenLain && (
                <input
                  type="text"
                  placeholder="Keterangan dokumen pendukung lain..."
                  value={keteranganDokumenLain}
                  onChange={(e) => setKeteranganDokumenLain(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1 text-[11px] text-slate-200 outline-none"
                />
              )}
            </div>
          </div>
        </div>

        {/* Section 6: Upload Dokumen PDF Lampiran Pendukung */}
        <PdfAttachmentUploader
          attachments={lampiranDokumen}
          onChange={setLampiranDokumen}
          projectName={namaKontrak}
          defaultCategory="GAMBAR_KERJA"
          title="Upload Lampiran Dokumen PDF (Shop Drawing, JMF, Sertifikat Uji, dll)"
          description="Unggah file PDF dokumen pendukung. File yang diunggah akan otomatis terhubung ke lampiran formulir RFW ini."
          onAutoCheckDocument={handleAutoCheckDocument}
        />

        {/* Section 7: Penandatangan Dokumen (3 Kolom Resmi) */}
        <DocumentSignersSection signers={signers} onChange={setSigners} />

        {/* Submit Bottom Bar */}
        <div className="flex items-center justify-end gap-3 p-4 bg-[#111827] border border-slate-800 rounded-xl">
          <button
            type="button"
            onClick={() => navigate('rfw.index')}
            className="px-4 py-2 rounded-lg text-xs font-mono text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs font-mono font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-950 transition-all cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>SIMPAN &amp; BUKA DOKUMEN RFW</span>
          </button>
        </div>
      </form>
    </div>
  );
};
