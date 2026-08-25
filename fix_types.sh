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
INNER_EOF
