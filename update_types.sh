#!/bin/bash
cat << 'INNER_EOF' >> src/types.ts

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
  minggu_ke: string; // e.g., "II (DUA)", "III (TIGA)"
  periode_start: string;
  periode_end: string;
  
  // Progress Fisik
  waktu_pelaksanaan: number; // Hari
  waktu_berjalan: number; // Hari
  
  rencana_prestasi: number; // %
  realisasi_prestasi: number; // %
  
  signers: ProjectSigner;
  
  boq_items: LaporanMingguanBOQ[];
  created_at: string;
}
INNER_EOF
chmod +x update_types.sh
./update_types.sh
