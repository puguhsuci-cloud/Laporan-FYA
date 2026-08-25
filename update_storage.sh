#!/bin/bash
cat << 'INNER_EOF' >> src/utils/storage.ts

  // --- Laporan Mingguan ---
  getAllLaporanMingguan(): LaporanMingguan[] {
    const raw = localStorage.getItem('faira_laporan_mingguan');
    if (!raw) return [];
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  },

  getLaporanMingguan(): LaporanMingguan[] {
    const items = this.getAllLaporanMingguan();
    return filterByRole(items);
  },

  getLaporanMingguanById(id: string): LaporanMingguan | undefined {
    return this.getAllLaporanMingguan().find((r) => r.id === id);
  },

  saveLaporanMingguan(report: LaporanMingguan) {
    const reports = this.getAllLaporanMingguan();
    const existingIdx = reports.findIndex((r) => r.id === report.id);
    if (existingIdx >= 0) {
      reports[existingIdx] = report;
    } else {
      reports.unshift(report);
    }
    localStorage.setItem('faira_laporan_mingguan', JSON.stringify(reports));
  },

  deleteLaporanMingguan(id: string) {
    const reports = this.getAllLaporanMingguan().filter((r) => r.id !== id);
    localStorage.setItem('faira_laporan_mingguan', JSON.stringify(reports));
  },
INNER_EOF
# We need to insert this BEFORE the last closing brace of the storage object!
# Wait, I just appended it to the bottom of the file which is probably outside the `export const storage = { ... }` block!
# Let me fix this by using sed.
