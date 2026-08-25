#!/bin/bash
# Remove everything after the "}," of resetAll()
# First find the line number of "resetAll(): void {"
head -n 492 src/utils/storage.ts > temp.ts
cat << 'INNER_EOF' >> temp.ts
  },

  // --- Laporan Mingguan ---
  getAllLaporanMingguan(): import('../types').LaporanMingguan[] {
    const raw = localStorage.getItem('faira_laporan_mingguan');
    if (!raw) return [];
    try {
      return JSON.parse(raw);
    } catch {
      return [];
    }
  },

  getLaporanMingguan(): import('../types').LaporanMingguan[] {
    const items = this.getAllLaporanMingguan();
    return items;
  },

  getLaporanMingguanById(id: string): import('../types').LaporanMingguan | undefined {
    return this.getAllLaporanMingguan().find((r) => r.id === id);
  },

  saveLaporanMingguan(report: import('../types').LaporanMingguan) {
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
  }
};
INNER_EOF
mv temp.ts src/utils/storage.ts
