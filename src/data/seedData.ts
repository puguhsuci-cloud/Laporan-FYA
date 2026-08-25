import { ProjectProfile, LaporanHarian, RequestForWork, UtilizationReport, CompanySettings, MaterialApproval, RequestForInformation, User } from '../types';

// Pre-seeded Users with 4 Roles (Superuser, User/Pelaksana, Konsultan, Instansi)
export const initialUsers: User[] = [
  // 1. Superuser Role (Full Access + Kelola User)
  {
    id: 'usr-1',
    name: 'PUGUH SUCIYONO',
    email: 'admin@fairayumn.co.id',
    password: 'admin123',
    role: 'superuser',
    jabatan: 'Direktur Utama / Superuser Admin',
    instansi: 'PT. FAIRA YUMN ATMAJAYA',
  },
  {
    id: 'usr-admin',
    name: 'Superuser System Admin',
    email: 'superuser@fairayumn.co.id',
    password: 'admin123',
    role: 'superuser',
    jabatan: 'System Administrator',
    instansi: 'PT. FAIRA YUMN ATMAJAYA',
  },

  // 2. User Role (Pelaksana Lapangan / Input Pelaporan Saja)
  {
    id: 'usr-suciarmadi',
    name: 'Suci Armadi',
    email: 'suciarmadi@fairayumn.co.id',
    password: '@user123',
    role: 'user',
    jabatan: 'Pelaksana Lapangan',
    instansi: 'PT. FAIRA YUMN ATMAJAYA',
    allowed_projects: ['proj-1'],
  },
  {
    id: 'usr-2',
    name: 'Handrian Putra A.',
    email: 'user@fairayumn.co.id',
    password: 'user123',
    role: 'user',
    jabatan: 'Pelaksana Lapangan',
    instansi: 'PT. FAIRA YUMN ATMAJAYA',
    allowed_projects: ['proj-1'],
  },
  {
    id: 'usr-5',
    name: 'Yudha Sucianto A.Md',
    email: 'yudha@fairayumn.co.id',
    password: 'user123',
    role: 'user',
    jabatan: 'Site Engineer',
    instansi: 'PT. FAIRA YUMN ATMAJAYA',
    allowed_projects: ['proj-1'],
  },

  // 3. Konsultan Role (Konsultan Pengawas / Approval Material & Catatan Pengawas)
  {
    id: 'usr-konsultan-1',
    name: 'ANDRA DERI WIRASTO, S.T.',
    email: 'konsultan@royalconsultant.co.id',
    password: 'konsultan123',
    role: 'konsultan',
    jabatan: 'Direktur / Konsultan Pengawas',
    instansi: 'CV. ROYAL CONSULTANT',
    allowed_projects: ['proj-1'],
  },
  {
    id: 'usr-konsultan-2',
    name: 'Dedi Murdianto',
    email: 'inspector@royalconsultant.co.id',
    password: 'konsultan123',
    role: 'konsultan',
    jabatan: 'Inspector / Pengawas Lapangan',
    instansi: 'CV. ROYAL CONSULTANT',
    allowed_projects: ['proj-1'],
  },

  // 4. Instansi Role (PPKOM / Dinas / Direksi Lapangan)
  {
    id: 'usr-instansi-1',
    name: 'Faisal Shodiq, SKM',
    email: 'ppk@dinkesmalang.go.id',
    password: 'ppk123',
    role: 'instansi',
    jabatan: 'Pejabat Pembuat Komitmen (PPK)',
    instansi: 'DINAS KESEHATAN KAB. MALANG',
    allowed_projects: ['proj-1'],
  },
  {
    id: 'usr-instansi-2',
    name: 'Tim Direksi Teknis',
    email: 'direksi@dinkesmalang.go.id',
    password: 'ppk123',
    role: 'instansi',
    jabatan: 'Direksi Lapangan / Tim Teknis',
    instansi: 'DINAS KESEHATAN KAB. MALANG',
    allowed_projects: ['proj-1'],
  },
];

// Default Company Settings for PT. FAIRA YUMN ATMAJAYA
export const initialCompanySettings: CompanySettings = {
  nama_perusahaan: 'PT. FAIRA YUMN ATMAJAYA',
  tagline: 'General Contractor & Supplier - Quality, Safety, Reliability, Every Time',
  alamat: 'Jl. Raya Karangploso No. 88, Girimoyo, Kec. Karangploso, Kab. Malang, Jawa Timur 65152',
  telepon: '(0341) 5082123 / 0812-3344-5566',
  email: 'fairayumnatmajaya@gmail.com / info@fairayumn.co.id',
  website: 'www.fairayumn.co.id',
  kop_surat_image: null, // User can upload custom JPG
  footer_text: 'PT. FAIRA YUMN ATMAJAYA | Kantor: Jl. Raya Karangploso No. 88, Kab. Malang, Jawa Timur | Telp: (0341) 5082123 | Email: fairayumnatmajaya@gmail.com',
};

// Sample SVG placeholder graphs for utilization report
const sampleGraphSvg1 = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="240" viewBox="0 0 600 240"><rect width="600" height="240" fill="%23f8fafc"/><path d="M 0 180 Q 75 120, 150 140 T 300 90 T 450 110 T 600 70 L 600 240 L 0 240 Z" fill="%230284c7" fill-opacity="0.25"/><path d="M 0 180 Q 75 120, 150 140 T 300 90 T 450 110 T 600 70" fill="none" stroke="%230284c7" stroke-width="2"/><path d="M 0 210 Q 75 180, 150 190 T 300 160 T 450 170 T 600 140 L 600 240 L 0 240 Z" fill="%2310b981" fill-opacity="0.25"/><path d="M 0 210 Q 75 180, 150 190 T 300 160 T 450 170 T 600 140" fill="none" stroke="%2310b981" stroke-width="2"/><line x1="0" y1="60" x2="600" y2="60" stroke="%23e2e8f0" stroke-dasharray="4"/><line x1="0" y1="120" x2="600" y2="120" stroke="%23e2e8f0" stroke-dasharray="4"/><line x1="0" y1="180" x2="600" y2="180" stroke="%23e2e8f0" stroke-dasharray="4"/><text x="15" y="25" fill="%23334155" font-family="sans-serif" font-size="12" font-weight="bold">Progress Fisik &amp; Material S-Curve</text><text x="450" y="25" fill="%230284c7" font-family="sans-serif" font-size="11">Rencana: 68.5%</text><text x="450" y="42" fill="%2310b981" font-family="sans-serif" font-size="11">Realisasi: 72.1%</text></svg>`;

const sampleGraphSvg2 = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="240" viewBox="0 0 600 240"><rect width="600" height="240" fill="%23f8fafc"/><path d="M 0 160 Q 100 80, 200 110 T 400 60 T 600 90 L 600 240 L 0 240 Z" fill="%230284c7" fill-opacity="0.25"/><path d="M 0 160 Q 100 80, 200 110 T 400 60 T 600 90" fill="none" stroke="%230284c7" stroke-width="2"/><line x1="0" y1="60" x2="600" y2="60" stroke="%23e2e8f0" stroke-dasharray="4"/><line x1="0" y1="120" x2="600" y2="120" stroke="%23e2e8f0" stroke-dasharray="4"/><line x1="0" y1="180" x2="600" y2="180" stroke="%23e2e8f0" stroke-dasharray="4"/><text x="15" y="25" fill="%23334155" font-family="sans-serif" font-size="12" font-weight="bold">Grafik Utilisasi Alat Berat &amp; Dump Truck</text></svg>`;

// High quality SVG placeholders for construction documentation
const samplePhotoConst1 = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="%231e293b"/><rect x="40" y="30" width="520" height="340" rx="8" fill="%23334155" stroke="%230284c7" stroke-width="2"/><path d="M 80 300 L 200 180 L 320 260 L 440 140 L 520 280 L 520 340 L 80 340 Z" fill="%23475569"/><circle cx="460" cy="100" r="30" fill="%23f59e0b"/><line x1="120" y1="140" x2="120" y2="340" stroke="%23e2e8f0" stroke-width="8"/><line x1="80" y1="180" x2="160" y2="180" stroke="%23e2e8f0" stroke-width="6"/><line x1="260" y1="160" x2="260" y2="340" stroke="%23e2e8f0" stroke-width="8"/><line x1="220" y1="200" x2="300" y2="200" stroke="%23e2e8f0" stroke-width="6"/><text x="300" y="360" fill="%2394a3b8" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Pekerjaan Pembesian &amp; Pengecoran Kolom Struktur Lantai 1</text></svg>`;

const samplePhotoConst2 = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="%231e293b"/><rect x="40" y="30" width="520" height="340" rx="8" fill="%23334155" stroke="%2310b981" stroke-width="2"/><rect x="80" y="160" width="440" height="180" fill="%2364748b"/><line x1="80" y1="195" x2="520" y2="195" stroke="%23cbd5e1" stroke-width="2"/><line x1="80" y1="230" x2="520" y2="230" stroke="%23cbd5e1" stroke-width="2"/><line x1="80" y1="265" x2="520" y2="265" stroke="%23cbd5e1" stroke-width="2"/><line x1="80" y1="300" x2="520" y2="300" stroke="%23cbd5e1" stroke-width="2"/><text x="300" y="360" fill="%2394a3b8" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Pemasangan Dinding Bata Ringan Area Rawat Jalan</text></svg>`;

const samplePhotoConst3 = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="%231e293b"/><rect x="40" y="30" width="520" height="340" rx="8" fill="%23334155" stroke="%23f59e0b" stroke-width="2"/><path d="M 120 320 L 300 120 L 480 320 Z" fill="%230f172a" stroke="%2394a3b8" stroke-width="4"/><text x="300" y="360" fill="%2394a3b8" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Pemasangan Rangka Atap Baja Ringan Main Truss</text></svg>`;

const samplePhotoConst4 = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" viewBox="0 0 600 400"><rect width="600" height="400" fill="%231e293b"/><rect x="40" y="30" width="520" height="340" rx="8" fill="%23334155" stroke="%236366f1" stroke-width="2"/><rect x="100" y="100" width="400" height="240" fill="%230f172a"/><circle cx="300" cy="220" r="60" fill="%230284c7" fill-opacity="0.3"/><text x="300" y="360" fill="%2394a3b8" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Instalasi Pipa Sanitair &amp; Plumbing Air Bersih</text></svg>`;

// Master Data: Initial Project Profiles
export const initialProjects: ProjectProfile[] = [
  {
    id: 'proj-1',
    nama_proyek: 'PENGEMBANGAN PUSKESMAS KARANGPLOSO',
    no_kontrak: '000.3.2/ 267 /TD/35.07.302/2026',
    tanggal_kontrak: '20 Juli 2026',
    nilai_kontrak: 'Rp. 1.586.170.079,-',
    konsultan_pengawas: 'CV. ROYAL CONSULTANT',
    penyedia_jasa: 'PT. FAIRA YUMN ATMAJAYA',
    pengawas_teknis: 'DINAS KESEHATAN KAB. MALANG',
    lokasi_proyek: 'Kecamatan Karangploso, Kab. Malang',
    tahun_anggaran: '2026',
    waktu_pelaksanaan: '150 Hari Kalender',

    // SPMK & Konsultan Contract fields
    no_spmk: '000.3.2/ 267 /SPMK/35.07.302/2026',
    tanggal_spmk: '21 Juli 2026',
    no_kontrak_konsultan: '000.3.2/ 105 /SPK-KONS/35.07.302/2026',
    tanggal_kontrak_konsultan: '15 Juli 2026',
    no_spmk_konsultan: '000.3.2/ 106 /SPMK-KONS/35.07.302/2026',
    tanggal_spmk_konsultan: '16 Juli 2026',

    // Pejabat & Direktur
    pejabat_pembuat_komitmen: 'Faisal Shodiq, SKM',
    ppk_nip: '198104302010011020',
    direktur_penyedia: 'PUGUH SUCIYONO',
    direktur_konsultan: 'ANDRA DERI WIRASTO, S.T.',

    is_default: true,
    signers: {
      menyetujui_jabatan: 'Pejabat Pembuat Komitmen (PPK)',
      menyetujui_instansi: 'DINAS KESEHATAN KAB. MALANG',
      menyetujui_nama: 'Faisal Shodiq, SKM',
      menyetujui_nip: 'NIP. 198104302010011020',

      diperiksa_jabatan: 'Konsultan Pengawas',
      diperiksa_instansi: 'CV. ROYAL CONSULTANT',
      diperiksa_nama: 'ANDRA DERI WIRASTO, S.T.',
      diperiksa_subjabatan: 'Direktur',

      diajukan_jabatan: 'Penyedia Jasa',
      diajukan_instansi: 'PT. FAIRA YUMN ATMAJAYA',
      diajukan_nama: 'PUGUH SUCIYONO',
      diajukan_subjabatan: 'Direktur',
    },
    created_at: '2026-07-20T08:00:00Z',
  },
  {
    id: 'proj-2',
    nama_proyek: 'RENOVASI GEDUNG RAWAT INAP RSUD LAWANG',
    no_kontrak: '000.3.2/ 412 /TD/35.07.302/2026',
    tanggal_kontrak: '05 Agustus 2026',
    nilai_kontrak: 'Rp. 2.450.000.000,-',
    konsultan_pengawas: 'PT. ARTEK KONSULTAN ENJINIRING',
    penyedia_jasa: 'PT. FAIRA YUMN ATMAJAYA',
    pengawas_teknis: 'DINAS KESEHATAN KAB. MALANG',
    lokasi_proyek: 'Kecamatan Lawang, Kab. Malang',
    tahun_anggaran: '2026',
    waktu_pelaksanaan: '120 Hari Kalender',

    // SPMK & Konsultan Contract fields
    no_spmk: '000.3.2/ 412 /SPMK/35.07.302/2026',
    tanggal_spmk: '06 Agustus 2026',
    no_kontrak_konsultan: '000.3.2/ 201 /SPK-KONS/35.07.302/2026',
    tanggal_kontrak_konsultan: '01 Agustus 2026',
    no_spmk_konsultan: '000.3.2/ 202 /SPMK-KONS/35.07.302/2026',
    tanggal_spmk_konsultan: '02 Agustus 2026',

    // Pejabat & Direktur
    pejabat_pembuat_komitmen: 'Bambang Sugianto, ST',
    ppk_nip: '197805122008011009',
    direktur_penyedia: 'PUGUH SUCIYONO',
    direktur_konsultan: 'Ir. Ahmad Zaelani',

    is_default: false,
    signers: {
      menyetujui_jabatan: 'Pejabat Pembuat Komitmen (PPK)',
      menyetujui_instansi: 'DINAS KESEHATAN KAB. MALANG',
      menyetujui_nama: 'Bambang Sugianto, ST',
      menyetujui_nip: 'NIP. 197805122008011009',

      diperiksa_jabatan: 'Konsultan Pengawas',
      diperiksa_instansi: 'PT. ARTEK KONSULTAN ENJINIRING',
      diperiksa_nama: 'Ir. Ahmad Zaelani',
      diperiksa_subjabatan: 'Direktur',

      diajukan_jabatan: 'Penyedia Jasa',
      diajukan_instansi: 'PT. FAIRA YUMN ATMAJAYA',
      diajukan_nama: 'PUGUH SUCIYONO',
      diajukan_subjabatan: 'Direktur',
    },
    created_at: '2026-08-05T08:00:00Z',
  },
];

// Initial Laporan Harian
export const initialLaporanHarian: LaporanHarian[] = [
  {
    id: 'lh-001',
    project_id: 'proj-1',
    nama_paket: 'PENGEMBANGAN PUSKESMAS KARANGPLOSO',
    no_kontrak: '000.3.2/ 267 /TD/35.07.302/2026',
    tanggal_kontrak: '20 Juli 2026',
    nilai_kontrak: 'Rp. 1.586.170.079,-',
    penyedia_jasa: 'PT. FAIRA YUMN ATMAJAYA',
    konsultan_pengawas: 'CV. ROYAL CONSULTANT',
    no_urut: '001',
    hari_tanggal: 'Rabu, 29 Juli 2026',

    // Section A: Pekerjaan (dengan No. Mata Pembayaran)
    pekerjaan: [
      {
        id: 'pek-1',
        no: 1,
        no_mata_pembayaran: '2.2.1.1.3',
        jenis_pekerjaan: '1 kg Penulangan Kolom, Balok, Ring Balk dan Sloof untuk BjTP diameter <12 mm cara Manual',
        vol_sat: '24.50 kg',
        lokasi: 'Lantai 1 Zona Rawat Inap',
      },
      {
        id: 'pek-2',
        no: 2,
        no_mata_pembayaran: '2.2.1.3.3',
        jenis_pekerjaan: 'Pemasangan 1 m2 bekisting untuk kolom (3 kali pakai)',
        vol_sat: '48.00 m2',
        lokasi: 'Lantai 1 Zona Rawat Inap',
      },
      {
        id: 'pek-3',
        no: 3,
        no_mata_pembayaran: '2.2.1.4.5',
        jenis_pekerjaan: '1 m3 beton mutu sedang f\'c 20 MPa, slump (100 ± 25) mm secara manual',
        vol_sat: '12.00 m3',
        lokasi: 'Lantai 1 As A-D',
      },
      {
        id: 'pek-4',
        no: 4,
        no_mata_pembayaran: '3.6.4.2',
        jenis_pekerjaan: 'Pemasangan 1 m2 dinding bata ringan tebal 10 cm dengan mortar siap pakai',
        vol_sat: '65.00 m2',
        lokasi: 'Lantai 1 Ruang Farmasi & Poli',
      },
      {
        id: 'pek-5',
        no: 5,
        no_mata_pembayaran: '3.7.4',
        jenis_pekerjaan: 'Pemasangan 1 m2 plesteran 1SP : 4PP tebal 15 mm',
        vol_sat: '52.00 m2',
        lokasi: 'Lantai 1 Ruang Administrasi',
      },
      {
        id: 'pek-6',
        no: 6,
        no_mata_pembayaran: '5.1.1.3.7',
        jenis_pekerjaan: 'Pemasangan 1 m\' kabel NYM 3 x 2,5 mm²',
        vol_sat: '18.00 m\'',
        lokasi: 'Lantai 1 Ruang Tindakan',
      },
      {
        id: 'pek-7',
        no: 7,
        no_mata_pembayaran: '1.2.1.1.1',
        jenis_pekerjaan: 'Penggalian 1 m3 tanah biasa sedalam 0 s.d. 1 m untuk volume s.d. 200 m3 secara manual',
        vol_sat: '15.00 m3',
        lokasi: 'Area Luar / Perimeter',
      },
    ],

    // Section B: Tiba / Mutasi : Peralatan & Bahan Konstruksi Pokok
    mutasi_bahan: [
      {
        id: 'mat-1',
        no: 1,
        jenis: 'Semen Gresik PPC 40kg',
        vol_sat: '120.00 Zak',
        lokasi_asal: 'Gudang Supplier Malang',
        lokasi_tujuan: 'Gudang Proyek',
      },
      {
        id: 'mat-2',
        no: 2,
        jenis: 'Pasir Cor Lumajang',
        vol_sat: '18.00 m3',
        lokasi_asal: 'Quari Pasir Pasirian',
        lokasi_tujuan: 'Stockpile Lapangan',
      },
      {
        id: 'mat-3',
        no: 3,
        jenis: 'Batu Pecah / Split 1-2',
        vol_sat: '14.00 m3',
        lokasi_asal: 'Stone Crusher Junrejo',
        lokasi_tujuan: 'Stockpile Lapangan',
      },
      {
        id: 'mat-4',
        no: 4,
        jenis: 'Bata Ringan Hebel 10x20x60',
        vol_sat: '12.00 m3',
        lokasi_asal: 'Pabrik Krian',
        lokasi_tujuan: 'Area Drop Lt 1',
      },
    ],

    // Section C: Pemakaian Peralatan & Peralatan Rusak
    peralatan: [
      {
        id: 'alt-1',
        no: 1,
        jenis_peralatan: 'Molen Beton 0.35 m3 (Tiger/Yanmar)',
        jml: '2 Unit',
        lokasi: 'Area Cor Barat',
        rusak_no: 1,
        rusak_jenis: '-',
      },
      {
        id: 'alt-2',
        no: 2,
        jenis_peralatan: 'Vibrator Cor Elektrik Mikasa',
        jml: '2 Unit',
        lokasi: 'Area Cor Lantai 1',
        rusak_no: 2,
        rusak_jenis: '-',
      },
      {
        id: 'alt-3',
        no: 3,
        jenis_peralatan: 'Genset Silent 5 KVA',
        jml: '1 Unit',
        lokasi: 'Power Station Proyek',
        rusak_no: 3,
        rusak_jenis: '-',
      },
      {
        id: 'alt-4',
        no: 4,
        jenis_peralatan: 'Scaffolding Frame & U-Head',
        jml: '35 Set',
        lokasi: 'Zona Struktur',
        rusak_no: 4,
        rusak_jenis: '-',
      },
    ],

    // Section D: Personil Pelaksana Lapangan
    personil: [
      {
        id: 'per-1',
        no: 1,
        tugas_jabatan: 'Site Manager / Pelaksana Utama',
        cacah: 1,
        lokasi: 'Kantor Direksi Kit & Lapangan',
      },
      {
        id: 'per-2',
        no: 2,
        tugas_jabatan: 'Petugas K3 Konstruksi',
        cacah: 1,
        lokasi: 'Area Kerja & Perimeter',
      },
      {
        id: 'per-3',
        no: 3,
        tugas_jabatan: 'Mandor Pekerjaan Struktur & Pasangan',
        cacah: 2,
        lokasi: 'Zona Kerja Lt 1',
      },
      {
        id: 'per-4',
        no: 4,
        tugas_jabatan: 'Kepala Tukang',
        cacah: 2,
        lokasi: 'Lantai 1',
      },
      {
        id: 'per-5',
        no: 5,
        tugas_jabatan: 'Tukang Besi & Tukang Kayu / Cor',
        cacah: 6,
        lokasi: 'Lantai 1',
      },
      {
        id: 'per-6',
        no: 6,
        tugas_jabatan: 'Tukang Pasang Bata & Plester',
        cacah: 4,
        lokasi: 'Lantai 1 Ruang Rawat',
      },
      {
        id: 'per-7',
        no: 7,
        tugas_jabatan: 'Pekerja / Pembantu Tukang (Kenet)',
        cacah: 12,
        lokasi: 'Menyeluruh',
      },
    ],

    // Section E: Bencana Alam / Kejadian Penghambat Pekerjaan
    hambatan: [
      {
        id: 'hamb-1',
        no: 1,
        jenis: 'Hujan Deras Disertai Angin (Pekerjaan Luar Dihentikan Sementara)',
        waktu: '14.30 - 16.00 WIB',
        lokasi: 'Area Luar / Galian Drainase',
        tanggung_jawab: 'Force Majeure / Cuaca',
      },
    ],

    // Section F: Usul / Pengajuan / Saran / Instruksi
    usul_saran: [
      {
        dari: 'KONSULTAN PENGAWAS',
        uraian:
          '1. Pembersihan kotoran/serbuk kayu di dasar bekisting kolom sebelum pengecoran wajib dilakukan.\n2. Curing/penyiraman beton kolom yang telah dibongkar harus rutin minimal 3 hari.',
      },
      {
        dari: 'DIREKSI LAPANGAN',
        uraian:
          '1. Menyetujui request pekerjaan pengecoran kolom lanjutan zona barat.\n2. Dokumentasi slump test beton manual dan uji kuat tekan benda uji silinder disiapkan untuk laporan mingguan.',
      },
    ],

    // Section G: Cuaca & Jam Kerja
    cuaca: {
      jam_kerja: '08:00 - 17:00 WIB (Lembur: 19.00 - 22.00 WIB Pengecoran)',
      kondisi_cuaca: 'Pagi: Cerah | Siang: Berawan | Sore: Hujan Ringan (14.30-16.00) | Malam: Cerah',
    },

    // Section H: Dokumentasi Foto (Up to 6)
    photos: [
      {
        id: 'ph-1',
        slot_number: 1,
        photo_path: samplePhotoConst1,
        caption: 'Pekerjaan Pembesian & Pengecoran Kolom Lantai 1',
      },
      {
        id: 'ph-2',
        slot_number: 2,
        photo_path: samplePhotoConst2,
        caption: 'Pemasangan Dinding Bata Ringan Hebel Lantai 1',
      },
      {
        id: 'ph-3',
        slot_number: 3,
        photo_path: samplePhotoConst3,
        caption: 'Fabrikasi Besi Tulangan & Perakitan Sengkang',
      },
      {
        id: 'ph-4',
        slot_number: 4,
        photo_path: samplePhotoConst4,
        caption: 'Pemasangan Pipa Conduit Listrik & Sanitair',
      },
    ],

    // Signers
    signers: {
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
    },

    created_at: '2026-07-29T17:30:00Z',
  },
];

// =========================================================================
// INITIAL REQUEST FOR WORK (RFW) SEED DATA (Matching the user screenshot!)
// =========================================================================
export const initialRfws: RequestForWork[] = [
  {
    id: 'rfw-001',
    project_id: 'proj-1',
    nama_kontrak: 'PENGEMBANGAN PUSKESMAS KARANGPLOSO',
    no_kontrak: '000.3.2/ 267 /TD/35.07.302/2026',
    tgl_mulai_kontrak: '20 Juli 2026',
    masa_kontrak: '150 (Seratus Lima Puluh) Hari Kalender',
    lokasi_pekerjaan: 'Kecamatan Karangploso, Kab. Malang',
    kontraktor_pelaksana: 'PT. FAIRA YUMN ATMAJAYA',
    konsultan_pengawas: 'CV. ROYAL CONSULTANT',

    no_request: '001/RFW/FYA-DKM/VII/2026',
    tgl_request: '28 Juli 2026',
    tgl_mulai_item: '29 Juli 2026',
    estimasi_waktu: '5 (Lima) Hari Kerja',
    lokasi_item_pekerjaan: 'Lantai 1 Zona Rawat Inap & Selasar Barat',

    items_pekerjaan: [
      {
        id: 'rfw-item-1',
        no_mata_pembayaran: 'Div. 3.1',
        item_pekerjaan: 'Pekerjaan Pembesian Kolom Praktis & Balok Ring',
        volume: '24.50',
        satuan: 'm3',
      },
      {
        id: 'rfw-item-2',
        no_mata_pembayaran: 'Div. 3.2',
        item_pekerjaan: 'Pemasangan Bekisting Kolom & Balok Struktur',
        volume: '48.00',
        satuan: 'm2',
      },
      {
        id: 'rfw-item-3',
        no_mata_pembayaran: 'Div. 3.3',
        item_pekerjaan: 'Pengecoran Beton Kolom K-250 Manual Mixer',
        volume: '12.00',
        satuan: 'm3',
      },
      {
        id: 'rfw-item-4',
        no_mata_pembayaran: 'Div. 4.1',
        item_pekerjaan: 'Pemasangan Dinding Bata Ringan Hebel (t:10cm)',
        volume: '65.00',
        satuan: 'm2',
      },
      {
        id: 'rfw-item-5',
        no_mata_pembayaran: 'Div. 4.2',
        item_pekerjaan: 'Plesteran Dinding & Acian Semen Instant',
        volume: '52.00',
        satuan: 'm2',
      },
    ],

    materials: [
      { id: 'rfw-mat-1', material: 'Semen Portland Gresik PPC 40kg', volume: '120', satuan: 'Zak' },
      { id: 'rfw-mat-2', material: 'Pasir Cor Lumajang Ayak', volume: '18', satuan: 'm3' },
      { id: 'rfw-mat-3', material: 'Kerikil / Split Cor 1-2', volume: '14', satuan: 'm3' },
      { id: 'rfw-mat-4', material: 'Besi Beton Ulir D13 & Polos D10', volume: '85', satuan: 'Btg' },
      { id: 'rfw-mat-5', material: 'Multiplex 12mm & Kaso 5/7', volume: '40', satuan: 'Lbr' },
      { id: 'rfw-mat-6', material: 'Bata Ringan Hebel AAC 10x20x60', volume: '12', satuan: 'm3' },
      { id: 'rfw-mat-7', material: 'Mortar Perekat Thinbed Mortar Utama', volume: '25', satuan: 'Zak' },
    ],

    peralatan: [
      { id: 'rfw-alt-1', peralatan: 'Concrete Mixer / Molen 0.35 m3', jumlah: '2', satuan: 'Unit' },
      { id: 'rfw-alt-2', peralatan: 'Concrete Vibrator Elektrik', jumlah: '2', satuan: 'Unit' },
      { id: 'rfw-alt-3', peralatan: 'Bar Bender & Bar Cutter Manual', jumlah: '1', satuan: 'Unit' },
      { id: 'rfw-alt-4', peralatan: 'Scaffolding Main Frame & Catwalk', jumlah: '30', satuan: 'Unit' },
      { id: 'rfw-alt-5', peralatan: 'Gerobak Dorong (Artco)', jumlah: '4', satuan: 'Unit' },
      { id: 'rfw-alt-6', peralatan: 'Genset Silent 5 KVA', jumlah: '1', satuan: 'Unit' },
      { id: 'rfw-alt-7', peralatan: 'Water Pump & Selang Spiral', jumlah: '1', satuan: 'Unit' },
    ],

    tenaga_kerja: [
      { id: 'rfw-tk-1', tenaga_kerja: 'SITE MANAGER', jumlah: '1', satuan: 'Org.' },
      { id: 'rfw-tk-2', tenaga_kerja: 'PELAKSANA LAPANGAN', jumlah: '1', satuan: 'Org.' },
      { id: 'rfw-tk-3', tenaga_kerja: 'SUPERVISOR PELAKS. K3', jumlah: '1', satuan: 'Org.' },
      { id: 'rfw-tk-4', tenaga_kerja: 'KEPALA TUKANG', jumlah: '2', satuan: 'Org.' },
      { id: 'rfw-tk-5', tenaga_kerja: 'MANDOR', jumlah: '2', satuan: 'Org.' },
      { id: 'rfw-tk-6', tenaga_kerja: 'TUKANG AHLI', jumlah: '6', satuan: 'Org.' },
      { id: 'rfw-tk-7', tenaga_kerja: 'PEKERJA / KENET', jumlah: '12', satuan: 'Org.' },
    ],

    keterangan_material: {
      sumber_material: 'Distributor Resmi Semen Gresik Malang & Quari Pasir Lumajang',
      posisi_material: 'Gudang Proyek & Stockpile Lapangan Terlindungi Terpal',
      kondisi_material: 'Baik, Segar, Bebas Kontaminasi / Lolos Uji Visual',
    },

    dokumen_pendukung: {
      gambar_rencana: true,
      gambar_kerja: true,
      dokumen_lain: true,
      keterangan_dokumen_lain: 'Job Mix Formula (JMF) Pengecoran K-250 & Sertifikat Uji Tarik Baja Tulangan',
    },

    signers: {
      kontraktor_nama: 'Handrian Putra A.',
      kontraktor_jabatan: 'SITE MANAGER',
      konsultan_nama: 'Dedi Murdianto',
      konsultan_jabatan: 'CHIEF INSPECTOR',
      ppk_nama: 'Faisal Shodiq, SKM',
      ppk_nip: 'NIP. 198104302010011020',
      ppk_jabatan: 'PEJABAT PEMBUAT KOMITMEN (PPK)',
    },

    created_at: '2026-07-28T09:00:00Z',
  },
];

// Backward compat
export const initialBaps = initialRfws;

// Sample Material Photos (SVG Data URIs resembling the real PDF photos)
export const sampleMaterialPhotoRebar = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="640" height="360" fill="%231e293b"/><g stroke="%2394a3b8" stroke-width="12" stroke-linecap="round"><line x1="20" y1="80" x2="620" y2="80"/><line x1="20" y1="140" x2="620" y2="140"/><line x1="20" y1="200" x2="620" y2="200"/><line x1="20" y1="260" x2="620" y2="260"/></g><g stroke="%23475569" stroke-width="4"><path d="M 60 60 L 80 100 M 120 60 L 140 100 M 180 60 L 200 100 M 240 60 L 260 100 M 300 60 L 320 100 M 360 60 L 380 100 M 420 60 L 440 100 M 480 60 L 500 100 M 540 60 L 560 100"/><path d="M 60 120 L 80 160 M 120 120 L 140 160 M 180 120 L 200 160 M 240 120 L 260 160 M 300 120 L 320 160 M 360 120 L 380 160 M 420 120 L 440 160 M 480 120 L 500 160 M 540 120 L 560 160"/><path d="M 60 180 L 80 220 M 120 180 L 140 220 M 180 180 L 200 220 M 240 180 L 260 220 M 300 180 L 320 220 M 360 180 L 380 220 M 420 180 L 440 220 M 480 180 L 500 220 M 540 180 L 560 220"/><path d="M 60 240 L 80 280 M 120 240 L 140 280 M 180 240 L 200 280 M 240 240 L 260 280 M 300 240 L 320 280 M 360 240 L 380 280 M 420 240 L 440 280 M 480 240 L 500 280 M 540 240 L 560 280"/></g><rect x="40" y="295" width="220" height="35" rx="6" fill="%230f172a" fill-opacity="0.85"/><text x="150" y="318" fill="%23f8fafc" font-family="monospace" font-size="13" font-weight="bold" text-anchor="middle">HIJ TS 420 D13 SNI</text></svg>`;

export const sampleMaterialPhotoCement = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="640" height="360" fill="%23f1f5f9"/><rect x="180" y="40" width="280" height="280" rx="16" fill="%23cbd5e1" stroke="%2394a3b8" stroke-width="4"/><circle cx="320" cy="150" r="45" fill="%23dc2626"/><circle cx="320" cy="150" r="32" fill="%23ffffff"/><circle cx="320" cy="150" r="18" fill="%23dc2626"/><text x="320" y="240" fill="%231e293b" font-family="sans-serif" font-size="20" font-weight="bold" text-anchor="middle">SEMEN TIGA RODA</text><text x="320" y="265" fill="%23475569" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">PORTLAND COMPOSITE CEMENT (40 KG)</text><text x="320" y="290" fill="%230284c7" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">SNI 7064 : 2014</text></svg>`;

export const sampleMaterialPhotoSand = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="640" height="360" fill="%230f172a"/><path d="M 40 340 Q 200 100, 320 80 Q 460 110, 600 340 Z" fill="%23334155"/><path d="M 120 340 Q 260 140, 340 120 Q 440 150, 540 340 Z" fill="%23475569" opacity="0.6"/><circle cx="320" cy="200" r="8" fill="%2364748b"/><circle cx="280" cy="240" r="6" fill="%2364748b"/><circle cx="360" cy="230" r="7" fill="%2364748b"/><circle cx="220" cy="280" r="10" fill="%2364748b"/><text x="320" y="320" fill="%23f8fafc" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">Stockpile Pasir Cor Lumajang - Bersih &amp; Bebas Lumpur</text></svg>`;

// Master Data: Initial Material Approvals (Persetujuan Material)
export const initialMaterialApprovals: MaterialApproval[] = [
  {
    id: 'mat-app-001',
    project_id: 'proj-1',
    nomor_approval: '001/MA/FYA-ROYAL/VIII/2026',
    kontraktor_perusahaan: 'PT. FAIRA YUMN ATMA JAYA',
    konsultan_perusahaan: 'CV. ROYAL CONSULTANT',
    pemkab_instansi: 'DINAS KESEHATAN KABUPATEN MALANG',
    nama_proyek: 'PEKERJAAN PENGEMBANGAN PUSKESMAS KARANGPLOSO',
    nama_material: 'BESI BJTPS D13',
    lingkup_pekerjaan: '1. PEKERJAAN PENULANGAN STRUKTUR',
    no_mata_pembayaran: '2.2.1.1.3a',
    tanggal: 'Wednesday, 05 August 2026',
    dibuat_oleh_nama: 'Handrian Putra A.',
    dibuat_oleh_jabatan: 'Pelaksana Lapangan',
    spesifikasi_material: '1 BESI TULANGAN D13\nHIJ TS 420 D13 SNI',
    foto_material: sampleMaterialPhotoRebar,
    foto_keterangan: '2 Foto contoh material besi ulir D13 SNI',
    status: 'APPROVED',
    checked_by: {
      mekanikal: false,
      elektrikal: false,
      struktur: true,
      arsitektur: false,
      tanggal_periksa: '05 Agustus 2026',
    },
    catatan_remark: 'Material telah memenuhi spesifikasi teknis SNI TS 420 dan disetujui untuk digunakan pada pekerjaan penulangan kolom & balok.',
    disetujui_konsultan_nama: 'DEDI MURDIANTO',
    disetujui_konsultan_jabatan: 'Inspector',
    disetujui_konsultan_tanggal: '05/08/2026',
    diajukan_kontraktor_nama: 'HANDRIAN PUTRA A.',
    diajukan_kontraktor_jabatan: 'Pelaksana Lapangan',
    diajukan_kontraktor_tanggal: '05/08/2026',
    mengetahui_ppk_nama: 'Faisal Shodiq, SKM',
    mengetahui_ppk_nip: '198104302010011020',
    mengetahui_ppk_jabatan: 'PEJABAT PENANDATANGANAN KONTRAK (PPKOM)',
    mengetahui_ppk_tanggal: '05/08/2026',
    created_at: '2026-08-05T09:30:00Z',
  },
  {
    id: 'mat-app-002',
    project_id: 'proj-1',
    nomor_approval: '002/MA/FYA-ROYAL/VIII/2026',
    kontraktor_perusahaan: 'PT. FAIRA YUMN ATMA JAYA',
    konsultan_perusahaan: 'CV. ROYAL CONSULTANT',
    pemkab_instansi: 'DINAS KESEHATAN KABUPATEN MALANG',
    nama_proyek: 'PEKERJAAN PENGEMBANGAN PUSKESMAS KARANGPLOSO',
    nama_material: 'Semen Abu Abu',
    lingkup_pekerjaan: '1. PEKERJAAN PASANGAN, PLESTER Dan BETON',
    no_mata_pembayaran: '3.7.4',
    tanggal: 'Wednesday, 05 August 2026',
    dibuat_oleh_nama: 'Handrian Putra A.',
    dibuat_oleh_jabatan: 'Pelaksana Lapangan',
    spesifikasi_material: '1 Semen Abu Abu\nSemen 3 Roda 40 kg (PCC)',
    foto_material: sampleMaterialPhotoCement,
    foto_keterangan: '2 Foto kemasan zak Semen Tiga Roda 40kg utuh',
    status: 'APPROVED',
    checked_by: {
      mekanikal: false,
      elektrikal: false,
      struktur: true,
      arsitektur: true,
      tanggal_periksa: '05 Agustus 2026',
    },
    catatan_remark: 'Penyimpanan semen di gudang proyek harus diberi alas kayu / palet min. 20 cm dari lantai agar terhindar dari kelembapan.',
    disetujui_konsultan_nama: 'DEDI MURDIANTO',
    disetujui_konsultan_jabatan: 'Inspector',
    disetujui_konsultan_tanggal: '05/08/2026',
    diajukan_kontraktor_nama: 'HANDRIAN PUTRA A.',
    diajukan_kontraktor_jabatan: 'Pelaksana Lapangan',
    diajukan_kontraktor_tanggal: '05/08/2026',
    mengetahui_ppk_nama: 'Faisal Shodiq, SKM',
    mengetahui_ppk_nip: '198104302010011020',
    mengetahui_ppk_jabatan: 'PEJABAT PENANDATANGANAN KONTRAK (PPKOM)',
    mengetahui_ppk_tanggal: '05/08/2026',
    created_at: '2026-08-05T10:15:00Z',
  },
  {
    id: 'mat-app-003',
    project_id: 'proj-1',
    nomor_approval: '003/MA/FYA-ROYAL/VIII/2026',
    kontraktor_perusahaan: 'PT. FAIRA YUMN ATMA JAYA',
    konsultan_perusahaan: 'CV. ROYAL CONSULTANT',
    pemkab_instansi: 'DINAS KESEHATAN KABUPATEN MALANG',
    nama_proyek: 'PEKERJAAN PENGEMBANGAN PUSKESMAS KARANGPLOSO',
    nama_material: 'Pasir Cor/Lumajang',
    lingkup_pekerjaan: '1. PEKERJAAN BETON',
    no_mata_pembayaran: '2.2.1.4.5',
    tanggal: 'Wednesday, 05 August 2026',
    dibuat_oleh_nama: 'Handrian Putra A.',
    dibuat_oleh_jabatan: 'Pelaksana Lapangan',
    spesifikasi_material: '1 Pasir Cor/Lumajang\nPasir Kasar Bersih Aliran Lahar Semeru Lumajang',
    foto_material: sampleMaterialPhotoSand,
    foto_keterangan: '2 Foto stockpile pasir cor di lapangan',
    status: 'APPROVED',
    checked_by: {
      mekanikal: false,
      elektrikal: false,
      struktur: true,
      arsitektur: false,
      tanggal_periksa: '05 Agustus 2026',
    },
    catatan_remark: 'Kadar lumpur di bawah 5%, gradasi butiran sesuai spesifikasi teknis campuran beton mutu K-250.',
    disetujui_konsultan_nama: 'ANDRA DERI WIRASTO, S.T.',
    disetujui_konsultan_jabatan: 'DIREKTUR KONSULTAN',
    disetujui_konsultan_tanggal: '05/08/2026',
    diajukan_kontraktor_nama: 'PUGUH SUCIYONO',
    diajukan_kontraktor_jabatan: 'DIREKTUR UTAMA',
    diajukan_kontraktor_tanggal: '05/08/2026',
    mengetahui_ppk_nama: 'drg. WIYANTO WIJOYO. M.M.Kes,',
    mengetahui_ppk_nip: '197904302003121000',
    mengetahui_ppk_jabatan: 'PEJABAT PENANDATANGANAN KONTRAK (PPKOM)',
    mengetahui_ppk_tanggal: '05/08/2026',
    created_at: '2026-08-05T11:00:00Z',
  },
];

export const initialUtilizations: UtilizationReport[] = [
  {
    id: 'util-1',
    judul: 'LAPORAN REKAPITULASI PROGRES & UTILISASI SUMBER DAYA PROYEK',
    periode_mulai: '2026-07-20',
    periode_selesai: '2026-08-20',
    sections: [
      {
        id: 'sec-1',
        nama_section: 'PROGRES FISIK & REKAP ALAT BERAT',
        warna_header: '#0284c7',
        urutan: 0,
        items: [
          {
            id: 'uitem-1',
            label: 'Progres Pekerjaan Struktur Lantai 1',
            inbound_value: '72.1% Realisasi',
            outbound_value: '68.5% Rencana',
            gambar_graph: sampleGraphSvg1,
            urutan: 0,
          },
          {
            id: 'uitem-2',
            label: 'Utilisasi Jam Kerja Alat Molen & Vibrator',
            inbound_value: '220 Jam Efektif',
            outbound_value: '95.2% Kesiapan',
            gambar_graph: sampleGraphSvg2,
            urutan: 1,
          },
        ],
        summaries: [
          {
            id: 'sum-1',
            kategori: 'DEVIASI PROGRES',
            inbound_value: '+3.6% (AHEAD OF SCHEDULE)',
            outbound_value: 'STATUS AMAN',
          },
        ],
      },
    ],
    created_at: '2026-08-20T08:00:00Z',
  },
];

export const initialRfis: RequestForInformation[] = [
  {
    id: 'rfi-001',
    project_id: 'proj-1',
    nomor_rfi: 'RFI/001/FYA-ROYAL/VIII/2026',
    nama_proyek: 'PENGEMBANGAN PUSKESMAS KARANGPLOSO',
    no_kontrak: '000.3.2/ 267 /TD/35.07.302/2026',
    tanggal_pengajuan: '2026-08-10',
    tanggal_target_jawaban: '2026-08-12',
    lokasi_pekerjaan: 'Lantai 2 / As Grid B-4 / Ruang Rawat Inap',
    disampaikan_kepada: 'CV. ROYAL CONSULTANT (Konsultan Pengawas)',
    dari_kontraktor: 'PT. FAIRA YUMN ATMAJAYA (Penyedia Jasa)',
    nomor_gambar_referensi: 'ARS-L2-05 (Rencana Plumbing) & STR-L2-02 (Rencana Balok)',
    spesifikasi_referensi: 'Spesifikasi Teknis Bab III Pekerjaan Beton & Plumbing',
    judul_permasalahan: 'Konflik Jalur Pipa Sanitasi Ø4" dengan Balok Induk B1 Grid B-4',
    uraian_permasalahan: 'Pada gambar arsitektur ARS-L2-05 terdapat jalur pipa pembuangan air kotor Ø4 inch melintasi Grid B-4. Namun pada gambar struktur STR-L2-02 lokasi tersebut merupakan posisi Balok Induk B1 (30x60 cm). Di lapangan tidak memungkinkan memotong balok struktur utama.',
    usulan_solusi_kontraktor: 'Diusulkan memasang sleeve pipa Ø5" berbahan PVC AW pada posisi zona netral geser (1/3 tengah bentang) sebelum pengecoran balok, atau mengalihkan jalur pipa mengitari sisi luar balok.',
    tanggapan_konsultan: 'Pemasangan sleeve pipa Ø5" pada balok B1 disetujui dengan syarat dipasang pada 1/3 tengah bentang (zona netral) dan diberikan pembesian ekstra pengekang (stirrup U-shape) 2Ø10 di sekeliling sleeve.',
    tanggal_tanggapan: '2026-08-11',
    dampak_biaya: 'TIDAK_ADA',
    dampak_waktu: 'TIDAK_ADA',
    status: 'DIJAWAB',
    diajukan_nama: 'Handrian Putra A.',
    diajukan_jabatan: 'Pelaksana Lapangan',
    diperiksa_nama: 'Dedi Murdianto',
    diperiksa_jabatan: 'Inspector / Site Engineer',
    menyetujui_nama: 'Faisal Shodiq, SKM',
    menyetujui_jabatan: 'Tim Teknis Dinas Kesehatan',
    created_at: '2026-08-10T09:00:00Z',
  },
  {
    id: 'rfi-002',
    project_id: 'proj-1',
    nomor_rfi: 'RFI/002/FYA-ROYAL/VIII/2026',
    nama_proyek: 'PENGEMBANGAN PUSKESMAS KARANGPLOSO',
    no_kontrak: '000.3.2/ 267 /TD/35.07.302/2026',
    tanggal_pengajuan: '2026-08-18',
    tanggal_target_jawaban: '2026-08-20',
    lokasi_pekerjaan: 'Lantai 1 / Area Dinding R. Laboratorium',
    disampaikan_kepada: 'CV. ROYAL CONSULTANT (Konsultan Pengawas)',
    dari_kontraktor: 'PT. FAIRA YUMN ATMAJAYA (Penyedia Jasa)',
    nomor_gambar_referensi: 'ARS-L1-08 (Detail Finishing Dinding)',
    spesifikasi_referensi: 'Spesifikasi Teknis Bab V Finishing Keramik & Dinding Anti Bakteri',
    judul_permasalahan: 'Klarifikasi Jenis Cat & Keramik Dinding Khusus R. Laboratorium',
    uraian_permasalahan: 'Terdapat perbedaan keterangan antara gambar kerja ARS-L1-08 (keterangan: Dinding Keramik H200cm + Epoxy) dengan BQ Bab 5 (keterangan: Cat Dinding Antibakteri Vinyl Emulsion). Mohon klarifikasi spesifikasi finishing yang digunakan.',
    usulan_solusi_kontraktor: 'Menggunakan finishing keramik 30x60cm glossy sampai elevasi +2.00m untuk kemudahan pembersihan laboratorium medis, dilanjutkan cat antibakteri hingga plafond.',
    status: 'DIAJUKAN',
    diajukan_nama: 'Handrian Putra A.',
    diajukan_jabatan: 'Pelaksana Lapangan',
    diperiksa_nama: 'Dedi Murdianto',
    diperiksa_jabatan: 'Inspector / Site Engineer',
    created_at: '2026-08-18T14:30:00Z',
  },
];
