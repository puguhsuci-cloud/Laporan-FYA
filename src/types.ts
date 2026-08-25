export type UserRole = 'superuser' | 'user' | 'konsultan' | 'instansi';

export interface User {
  id?: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  jabatan?: string;
  instansi?: string;
  tanda_tangan_url?: string;
  allowed_projects?: string[];
}

export interface CompanySettings {
  nama_perusahaan: string;
  tagline: string;
  alamat: string;
  telepon: string;
  email: string;
  website: string;
  kop_surat_image: string | null; // Data URL / URL
  kop_surat_base64?: string | null;
  logo_url?: string | null;
  footer_text: string;
  footer_alamat?: string;
}

export interface ProjectSigner {
  menyetujui_jabatan: string; // "Pengawas / Tim Teknis"
  menyetujui_instansi: string; // "DINAS KESEHATAN KAB. MALANG"
  menyetujui_nama: string; // "Faisal Shodiq, SKM"
  menyetujui_nip: string; // "NIP 198104302010011020"

  diperiksa_jabatan: string; // "Konsultan Pengawas"
  diperiksa_instansi: string; // "CV. ROYAL CONSULTANT"
  diperiksa_nama: string; // "Dedi Murdianto"
  diperiksa_subjabatan: string; // "Inspector"

  diajukan_jabatan: string; // "Penyedia"
  diajukan_instansi: string; // "PT. FAIRA YUMN ATMAJAYA"
  diajukan_nama: string; // "Handrian Putra A."
  diajukan_subjabatan: string; // "Pelaksana Lapangan"
}

export interface ProjectProfile {
  id: string;
  nama_proyek: string; // "PENGEMBANGAN PUSKESMAS KARANGPLOSO"
  no_kontrak: string; // "000.3.2/ 267 /TD/35.07.302/2026"
  tanggal_kontrak: string; // "20 Juli 2026"
  nilai_kontrak: string; // "Rp. 1.586.170.079,-"
  konsultan_pengawas: string; // "CV. ROYAL CONSULTANT"
  penyedia_jasa: string; // "PT. FAIRA YUMN ATMAJAYA"
  pengawas_teknis: string; // "DINAS KESEHATAN KAB. MALANG"
  lokasi_proyek?: string;
  tahun_anggaran?: string;
  waktu_pelaksanaan?: string;

  // SPMK & Konsultan Contract fields
  no_spmk?: string;
  tanggal_spmk?: string;
  no_kontrak_konsultan?: string;
  tanggal_kontrak_konsultan?: string;
  no_spmk_konsultan?: string;
  tanggal_spmk_konsultan?: string;

  // Pejabat & Direktur fields
  pejabat_pembuat_komitmen?: string;
  ppk_nip?: string;
  direktur_penyedia?: string;
  direktur_konsultan?: string;

  signers: ProjectSigner;
  laporan_harian_signers?: ProjectSigner;
  is_default?: boolean;
  created_at: string;
}

// Section A: Pekerjaan
export interface PekerjaanItem {
  id: string;
  no: number;
  no_mata_pembayaran?: string; // e.g. "1.1.1.1", "2.2.1.1.3", or custom
  jenis_pekerjaan: string;
  vol_sat: string;
  volume?: string;
  satuan?: string;
  lokasi: string;
}

// Section B: Tiba / Mutasi : Peralatan & Bahan Konstruksi Pokok
export interface MaterialBahanItem {
  id: string;
  no: number;
  jenis: string;
  vol_sat: string;
  volume?: string;
  satuan?: string;
  lokasi_asal: string;
  lokasi_tujuan: string;
}

// Section C: Pemakaian Peralatan & Peralatan Rusak
export interface PeralatanItem {
  id: string;
  no: number;
  jenis_peralatan: string;
  jml: string;
  lokasi: string;
  rusak_no?: number;
  rusak_jenis?: string;
}

// Section D: Personil Pelaksana Lapangan
export interface PersonilItem {
  id: string;
  no: number;
  tugas_jabatan: string;
  cacah: number | string;
  lokasi: string;
}

// Section E: Bencana Alam / Kejadian Penghambat Pekerjaan
export interface PenghambatItem {
  id: string;
  no: number;
  jenis: string;
  waktu: string;
  lokasi: string;
  tanggung_jawab: string; // "Penyedia Jasa" / "Owner" / "Force Majeure"
}

// Section F: Usul / Pengajuan / Saran / Instruksi Kesepakatan / Laporan
export interface UsulSaranItem {
  dari: string; // "KONSULTAN PENGAWAS" | "DIREKSI LAPANGAN" | string
  uraian: string;
}

// Section G: Cuaca & Jam Kerja
export interface CuacaItem {
  jam_kerja: string; // e.g. "08:00 - 17:00 WIB"
  kondisi_cuaca: string; // e.g. "Pagi: Cerah, Siang: Berawan, Sore: Hujan Gerimis"
}

export interface DocumentAttachment {
  id: string;
  file_name: string;
  file_size?: number; // size in bytes
  file_type?: string; // 'application/pdf' | 'image/png' | 'image/jpeg' | string
  data_url: string; // Base64 Data URL (e.g. data:application/pdf;base64,...)
  keterangan?: string; // Deskripsi / Catatan Lampiran
  tipe_dokumen?: 'GAMBAR_RENCANA' | 'GAMBAR_KERJA' | 'JMF_PENGECORAN' | 'UJI_TARIK_BAJA' | 'BROSUR_MATERIAL' | 'SERTIFIKAT_MUTU' | 'DOKUMEN_LAIN' | string;
  uploaded_at: string;
}

// Section H: Dokumentasi Foto (Up to 6 photo slots)
export interface LaporanHarianPhoto {
  id: string;
  photo_path: string; // Data URL or Image URL
  caption: string;
  file_name?: string;
  slot_number?: number; // 1 to 6
}

// Main Laporan Harian
export interface LaporanHarian {
  id: string;
  project_id?: string;
  nama_paket: string;
  no_kontrak: string;
  tanggal_kontrak: string;
  nilai_kontrak: string;
  penyedia_jasa: string;
  konsultan_pengawas: string;
  no_urut: string; // "001"
  hari_tanggal: string; // "Rabu, 29 Juli 2026"
  tanggal?: string;
  peralatan_bahan_pokok?: any[];
  
  // Section A
  pekerjaan: PekerjaanItem[];
  // Section B
  mutasi_bahan: MaterialBahanItem[];
  // Section C
  peralatan: PeralatanItem[];
  // Section D
  personil: PersonilItem[];
  // Section E
  hambatan: PenghambatItem[];
  // Section F
  usul_saran: UsulSaranItem[];
  // Section G
  cuaca: CuacaItem;
  // Section H
  photos: LaporanHarianPhoto[];

  // Lampiran Dokumen PDF / Pendukung
  lampiran_dokumen?: DocumentAttachment[];

  // Signers
  signers: ProjectSigner;

  created_at: string;
}

// Backward compatibility types
export type ReportKegiatan = LaporanHarian;
export type ReportItem = PekerjaanItem;
export type ReportPhoto = LaporanHarianPhoto;

// ==========================================
// REQUEST FOR WORK (RFW) DATA MODEL
// (PERMOHONAN PENGAJUAN MEMULAI PEKERJAAN)
// ==========================================

export interface RfwItemPekerjaan {
  id: string;
  no_mata_pembayaran: string;
  item_pekerjaan: string;
  volume: string;
  satuan: string;
}

export interface RfwMaterial {
  id: string;
  material: string;
  volume: string;
  satuan: string;
}

export interface RfwPeralatan {
  id: string;
  peralatan: string;
  jumlah: string;
  satuan: string; // "Unit"
}

export interface RfwTenagaKerja {
  id: string;
  tenaga_kerja: string; // "SITE MANAGER", "PELAKSANA LAPANGAN", etc.
  jumlah: string | number;
  satuan: string; // "Org."
}

export interface RfwKeteranganMaterial {
  sumber_material: string;
  posisi_material: string;
  kondisi_material: string;
}

export interface RfwDokumenPendukung {
  gambar_rencana: boolean; // ADA (true) / TIDAK (false)
  gambar_kerja: boolean; // ADA (true) / TIDAK (false)
  dokumen_lain: boolean; // ADA (true) / TIDAK (false)
  keterangan_dokumen_lain?: string;
}

export interface RfwSigners {
  kontraktor_nama: string; // e.g. "Handrian Putra A."
  kontraktor_jabatan: string; // "SITE MANAGER"
  konsultan_nama: string; // e.g. "Dedi Murdianto"
  konsultan_jabatan: string; // "CHIEF INSPECTOR"
  ppk_nama: string; // e.g. "Faisal Shodiq, SKM"
  ppk_nip: string; // e.g. "198104302010011020"
  ppk_jabatan: string; // "PEJABAT PEMBUAT KOMITMEN (PPK)"

  // 3-Column Official Signers (ProjectSigner standard)
  menyetujui_jabatan?: string;
  menyetujui_instansi?: string;
  menyetujui_nama?: string;
  menyetujui_nip?: string;

  diperiksa_jabatan?: string;
  diperiksa_instansi?: string;
  diperiksa_nama?: string;
  diperiksa_subjabatan?: string;

  diajukan_jabatan?: string;
  diajukan_instansi?: string;
  diajukan_nama?: string;
  diajukan_subjabatan?: string;
}

export interface RequestForWork {
  id: string;
  project_id?: string;
  
  // Top Contract Info
  nama_kontrak: string;
  no_kontrak: string;
  tgl_mulai_kontrak: string;
  masa_kontrak: string; // "120 (Seratus Dua Puluh) Hari Kalender"
  lokasi_pekerjaan: string;
  kontraktor_pelaksana: string; // "PT. FAIRA YUMN ATMAJAYA"
  konsultan_pengawas: string;

  // Metadata
  no_request: string; // "001/RFW/FYA-DKM/VII/2026"
  tgl_request: string; // "24 Juli 2026"
  tgl_mulai_item: string; // "25 Juli 2026"
  estimasi_waktu: string; // "7 (Tujuh) Hari Kerja"
  lokasi_item_pekerjaan: string; // "Lantai 1 Ruang Rawat & Selasar"

  // Aliases for convenient access
  nomor_rfw?: string;
  jenis_pekerjaan?: string;
  lokasi_sta?: string;

  // Legacy BAP compatibility fields
  nomor_bap?: string;
  tanggal_bap?: string;
  nomor_surat_permohonan?: string;
  tanggal_surat_permohonan?: string;
  nama_pekerjaan?: string;
  pihak_pertama_nama?: string;
  pihak_pertama_jabatan?: string;
  pihak_pertama_perusahaan?: string;
  pihak_kedua_nama?: string;
  pihak_kedua_jabatan?: string;
  pihak_kedua_perusahaan?: string;
  nomor_spk?: string;
  tanggal_spk?: string;
  nominal?: string;
  nominal_terbilang?: string;

  // Main item list
  items_pekerjaan: RfwItemPekerjaan[];

  // 3-column resource table
  materials: RfwMaterial[];
  peralatan: RfwPeralatan[];
  tenaga_kerja: RfwTenagaKerja[];

  // Bottom boxes
  keterangan_material: RfwKeteranganMaterial;
  dokumen_pendukung: RfwDokumenPendukung;

  // Lampiran Dokumen PDF / Pendukung (Gambar Rencana, Shop Drawing, JMF, Uji Tarik, dll)
  lampiran_dokumen?: DocumentAttachment[];

  // Signatures
  signers: RfwSigners;

  created_at: string;
}

// BAP Alias for backward-compat
export type BapDocument = RequestForWork;

// ==========================================
// MATERIAL APPROVAL (PERSETUJUAN MATERIAL)
// ==========================================

export type MaterialApprovalStatus = 'APPROVED' | 'APPROVED_WITH_NOTE' | 'REVISED_AND_RESUBMITTED' | 'PENDING' | 'REJECTED';

export interface MaterialApprovalCheckedBy {
  mekanikal: boolean;
  elektrikal: boolean;
  struktur: boolean;
  arsitektur: boolean;
  tanggal_periksa?: string;
}

export interface MaterialApproval {
  id: string;
  project_id?: string;
  nomor_approval?: string;

  // Header 3 Pihak
  kontraktor_perusahaan: string; // "PT. FAIRA YUMN ATMA JAYA"
  konsultan_perusahaan: string; // "CV. GEMILANG CIPTA SARANA"
  pemkab_instansi: string; // "PEMERINTAH KABUPATEN MALANG / DINAS KESEHATAN"

  // Project Info & Identification
  nama_proyek: string; // "PEKERJAAN PENGEMBANGAN PUSKESMAS KARANGPLOSO"
  nama_material: string; // "BESI BJTPS D13", "Semen Abu Abu", "Pasir Cor/Lumajang", "BESI BJTP 10"
  lingkup_pekerjaan: string; // "1. PEKERJAAN PENULANGAN", "1. PEKERJAAN BETON"
  no_mata_pembayaran?: string; // "2.2.1.1.3", "1.3.1.2", or custom
  tanggal: string; // "Wednesday, 05 August 2026" / "Rabu, 05 Agustus 2026"
  dibuat_oleh_nama: string; // "YUDHA SUCIANTO A.md"
  dibuat_oleh_jabatan: string; // "PELAKSANA"

  // Sample Specifications & Photo
  spesifikasi_material: string; // "1 BESI TULANGAN D13\nHIJ TS 420 D13 SNI"
  foto_material: string; // Data URL or Image URL
  foto_keterangan?: string; // "2 Foto contoh material"

  // Lampiran Dokumen PDF (Brosur, TDS, Mill Certificate, Hasil Lab)
  lampiran_dokumen?: DocumentAttachment[];

  // Review status & engineering checklist
  status: MaterialApprovalStatus;
  checked_by: MaterialApprovalCheckedBy;
  catatan_remark: string;

  // 3-Party Signatures
  disetujui_konsultan_nama: string; // "DEDI MURDIANTO" / "ANDRA DERI WIRASTO, S.T."
  disetujui_konsultan_jabatan: string; // "Inspector" / "DIREKTUR"
  disetujui_konsultan_tanggal?: string;

  diajukan_kontraktor_nama: string; // "HANDRIAN PUTRA" / "PUGUH SUCIYONO"
  diajukan_kontraktor_jabatan: string; // "Pelaksana" / "DIREKTUR"
  diajukan_kontraktor_tanggal?: string;

  mengetahui_ppk_nama: string; // "Faisal Shodiq, SKM" / "drg. WIYANTO WIJOYO. M.M.Kes,"
  mengetahui_ppk_nip: string; // "197904302003121000"
  mengetahui_ppk_jabatan: string; // "PEJABAT PENANDATANGANAN KONTRAK (PPKOM) DINAS KESEHATAN"
  mengetahui_ppk_tanggal?: string;

  signers?: ProjectSigner;

  created_at: string;
}

export interface UtilizationItem {
  id: string;
  nama_interface?: string;
  label: string;
  inbound_value: string;
  outbound_value: string;
  gambar_graph?: string;
  urutan: number;
}

export interface UtilizationSummary {
  id: string;
  kategori: string;
  inbound_value: string;
  outbound_value: string;
}

export interface UtilizationSection {
  id: string;
  nama_section: string;
  warna_header: string;
  urutan: number;
  items: UtilizationItem[];
  summaries: UtilizationSummary[];
}

export interface UtilizationReport {
  id: string;
  judul: string;
  periode_mulai: string;
  periode_selesai: string;
  sections: UtilizationSection[];
  created_at: string;
}

export type RfiStatus = 'DIAJUKAN' | 'DIPERIKSA' | 'DIJAWAB' | 'DISETUJUI';

export interface RequestForInformation {
  id: string;
  project_id?: string;

  // Header Data
  nomor_rfi: string; // e.g. "RFI/001/FYA/KARANGPLOSO/VIII/2026"
  nama_proyek: string; // "PENGEMBANGAN PUSKESMAS KARANGPLOSO"
  no_kontrak: string; // "000.3.2/ 267 /TD/35.07.302/2026"
  tanggal_pengajuan: string; // "2026-08-20"
  tanggal_target_jawaban?: string; // "2026-08-23"
  lokasi_pekerjaan: string; // "Lantai 2 / Ruang Rawat Inap / As Grid B-4"
  
  disampaikan_kepada: string; // "CV. ROYAL CONSULTANT (Konsultan Pengawas)"
  dari_kontraktor: string; // "PT. FAIRA YUMN ATMAJAYA"
  
  nomor_gambar_referensi: string; // "ARS-L2-05 & STR-L2-02"
  spesifikasi_referensi?: string; // "Spesifikasi Teknis Bab III - Pekerjaan Beton & Plumbing"

  // Isi Masalah / Pertanyaan Kontraktor
  judul_permasalahan: string; // "Bentrokan Jalur Pipa Sanitasi Ø4 Inch dengan Balok Induk B1 Grid B-4"
  uraian_permasalahan: string; // "Pada gambar arsitektur ARS-L2-05 terdapat jalur pipa air kotor Ø4 inch melintasi Grid B-4..."
  usulan_solusi_kontraktor?: string; // "Diusulkan memasang sleeve pipa pada saat pembesian..."
  lampiran_foto_url?: string; // Base64 / URL foto sketsa

  // Jawaban / Clarification dari Konsultan Pengawas & Tim Teknis
  tanggapan_konsultan?: string; // "Pemasangan sleeve pipa pada balok induk B1 disetujui..."
  tanggal_tanggapan?: string; // "2026-08-22"
  dampak_biaya?: 'TIDAK_ADA' | 'ADA_VARIASI' | 'ADDENDUM';
  dampak_waktu?: 'TIDAK_ADA' | 'BERTAMBAH_HARI';
  
  status: RfiStatus;

  // Penandatangan
  diajukan_nama?: string;
  diajukan_jabatan?: string;
  diperiksa_nama?: string;
  diperiksa_jabatan?: string;
  menyetujui_nama?: string;
  menyetujui_jabatan?: string;

  signers?: ProjectSigner;
  created_at: string;
}

export type ReportType =
  | 'laporan-harian'
  | 'report'
  | 'rfw'
  | 'rfi'
  | 'bap'
  | 'material-approval'
  | 'material_approval'
  | 'material_usage'
  | 'utilization';

export interface UnifiedReportItem {
  id: string;
  type: ReportType;
  nama: string;
  jenis_laporan: string;
  jenis_kegiatan?: string;
  detail?: string;
  status?: string; // 'MENUNGGU_TTD' | 'APPROVED' | 'APPROVED_WITH_NOTE' | 'REVISED_AND_RESUBMITTED' | 'REJECTED'
  created_at: string;
}

// --- Laporan Mingguan ---
export interface LaporanMingguanBOQ {
  id: string;
  divisi: string;
  nama_pekerjaan: string;
  satuan: string;
  bobot_mc0: number;
  bobot_lalu: number;
  bobot_minggu_ini: number;
  bobot_kumulatif: number;
}

export interface LaporanMingguan {
  id: string;
  project_id: string;
  minggu_ke: string;
  periode_start: string;
  periode_end: string;
  waktu_pelaksanaan: number;
  waktu_berjalan: number;
  rencana_prestasi: number;
  realisasi_prestasi: number;
  signers: ProjectSigner;
  boq_items: LaporanMingguanBOQ[];
  created_at: string;
}
