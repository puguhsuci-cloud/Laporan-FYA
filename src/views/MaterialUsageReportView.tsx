import React, { useState } from 'react';
import { Package, ShieldAlert, Filter, FileSpreadsheet, Download, Calendar, Building, Search, ArrowRightLeft } from 'lucide-react';
import { User, LaporanHarian, ProjectProfile } from '../types';
import { storage } from '../utils/storage';
import * as XLSX from 'xlsx';

interface MaterialUsageReportViewProps {
  currentUser: User | null;
  projects: ProjectProfile[];
}

interface MaterialAggregated {
  nama_material: string;
  satuan: string;
  total_volume: number;
  riwayat: Array<{
    laporan_id: string;
    tanggal: string;
    volume: number;
    keterangan?: string;
  }>;
}

export const MaterialUsageReportView: React.FC<MaterialUsageReportViewProps> = ({
  currentUser,
  projects,
}) => {
  const isSuperuser = currentUser?.role === 'superuser';
  const [selectedProjectId, setSelectedProjectId] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const laporanHarianList: LaporanHarian[] = storage.getLaporanHarian();

  // Filtered by project
  const filteredLaporan = laporanHarianList.filter((lh) => {
    if (selectedProjectId !== 'ALL' && lh.project_id !== selectedProjectId) {
      return false;
    }
    return true;
  });

  // Aggregate "Tiba / Mutasi : peralatan & bahan Konstruksi pokok"
  const aggregatedMaterialsMap: Record<string, MaterialAggregated> = {};

  filteredLaporan.forEach((lh) => {
    // Combine mutasi_bahan and peralatan_bahan_pokok
    const list: any[] = [];
    if (lh.mutasi_bahan && Array.isArray(lh.mutasi_bahan)) {
      lh.mutasi_bahan.forEach((mb) => {
        list.push({
          jenis_peralatan: mb.jenis,
          volume: mb.vol_sat,
          satuan: '',
          lokasi_pekerjaan: `Asal: ${mb.lokasi_asal} -> Tujuan: ${mb.lokasi_tujuan}`,
        });
      });
    }
    if (lh.peralatan_bahan_pokok && Array.isArray(lh.peralatan_bahan_pokok)) {
      list.push(...lh.peralatan_bahan_pokok);
    }

    const tgl = lh.hari_tanggal || lh.tanggal || lh.created_at || 'Laporan Harian';

    list.forEach((item) => {
      const name = (item.jenis_peralatan || item.jenis || item.uraian_pekerjaan || '').trim();
      if (!name) return;

      const key = name.toLowerCase();
      // Parse numerical quantity
      const volNum = parseFloat(item.kuantitas || item.volume || '0') || 1;
      const unitStr = item.satuan || 'Unit/Zak';

      if (!aggregatedMaterialsMap[key]) {
        aggregatedMaterialsMap[key] = {
          nama_material: name,
          satuan: unitStr,
          total_volume: 0,
          riwayat: [],
        };
      }

      aggregatedMaterialsMap[key].total_volume += volNum;
      aggregatedMaterialsMap[key].riwayat.push({
        laporan_id: lh.id,
        tanggal: tgl,
        volume: volNum,
        keterangan: item.keterangan || item.lokasi_pekerjaan || item.perubahan,
      });
    });
  });

  const materialList = Object.values(aggregatedMaterialsMap).filter((m) =>
    m.nama_material.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleExportExcel = () => {
    const exportData = materialList.map((m, idx) => ({
      'No.': idx + 1,
      'Nama Peralatan / Bahan Pokok': m.nama_material,
      'Total Kuantitas Tiba/Mutasi': m.total_volume,
      'Satuan': m.satuan,
      'Jumlah Transaksi Laporan': m.riwayat.length,
    }));

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Report Usage Material');
    XLSX.writeFile(workbook, `Report_Penggunaan_Material_PT_FYA_${Date.now()}.xlsx`);
  };

  if (!isSuperuser) {
    return (
      <div className="bg-[#111827] rounded-xl border border-rose-500/30 p-8 text-center space-y-4 max-w-2xl mx-auto my-12">
        <div className="w-16 h-16 rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto border border-rose-500/30">
          <ShieldAlert className="w-8 h-8" />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-slate-100 font-mono">AKSES DIBATASI (SUPERUSER ONLY)</h2>
          <p className="text-xs text-slate-400 font-mono">
            Modul Report Penggunaan Material dari Laporan Harian (Tiba/Mutasi Peralatan &amp; Bahan Pokok) hanya dapat diakses oleh akun berkategori Superuser.
          </p>
        </div>
        <div className="pt-2">
          <span className="px-3 py-1 rounded bg-slate-800 text-slate-300 font-mono text-xs">
            Role Sesi Anda Saat Ini: <strong className="text-amber-400 uppercase">{currentUser?.role || 'User'}</strong>
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header View */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md">
        <div>
          <div className="flex items-center gap-2 text-purple-400 text-xs font-mono font-bold tracking-wider uppercase mb-1">
            <Package className="w-4 h-4" />
            <span>MODUL KHUSUS SUPERUSER // REKAPITULASI PENGGUNAAN MATERIAL</span>
          </div>
          <h1 className="text-xl font-bold text-slate-100 font-mono">
            REPORT PENGGUNAAN MATERIAL LAPORAN HARIAN
          </h1>
          <p className="text-xs text-slate-400 font-mono mt-0.5">
            Rekap otomatis berdasarkan input "Tiba / Mutasi : Peralatan &amp; Bahan Konstruksi Pokok" seluruh Laporan Harian.
          </p>
        </div>

        <button
          onClick={handleExportExcel}
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold uppercase tracking-wider transition-all shadow-md shadow-emerald-950 cursor-pointer"
        >
          <FileSpreadsheet className="w-4 h-4" />
          <span>EXPORT EXCEL REKAP</span>
        </button>
      </div>

      {/* Filter Controls */}
      <div className="bg-[#111827] rounded-xl border border-slate-800 p-4 font-mono text-xs flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-sky-400 shrink-0" />
          <div className="w-full sm:w-64">
            <label className="block text-[10px] text-slate-500 mb-0.5">PILIH PROYEK / PAKET:</label>
            <select
              value={selectedProjectId}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-200"
            >
              <option value="ALL">Semua Proyek Aktif</option>
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.nama_proyek}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari nama bahan / peralatan..."
            className="w-full pl-9 pr-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-slate-200 placeholder:text-slate-600"
          />
        </div>
      </div>

      {/* Materials Summary Table */}
      <div className="bg-[#111827] rounded-xl border border-slate-800 overflow-hidden shadow-lg">
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/40 font-mono text-xs">
          <div className="flex items-center gap-2 text-slate-200 font-bold">
            <ArrowRightLeft className="w-4 h-4 text-purple-400" />
            <span>AKUMULASI MUTASI &amp; MATERIAL TIBA DI LAPANGAN</span>
          </div>
          <span className="text-slate-400">{materialList.length} Jenis Peralatan/Bahan</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-mono text-xs">
            <thead className="bg-slate-900/80 text-slate-400 border-b border-slate-800 text-[11px] uppercase">
              <tr>
                <th className="p-3">No.</th>
                <th className="p-3">Nama Peralatan / Bahan Pokok</th>
                <th className="p-3 text-center">Akumulasi Volume</th>
                <th className="p-3">Satuan</th>
                <th className="p-3">Jumlah Rujukan Laporan</th>
                <th className="p-3">Rincian Transaksi Laporan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {materialList.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-slate-500 italic">
                    Belum ada data "Tiba / Mutasi : peralatan &amp; bahan Konstruksi pokok" yang diinput pada Laporan Harian.
                  </td>
                </tr>
              ) : (
                materialList.map((m, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                    <td className="p-3 font-bold text-slate-500">{idx + 1}</td>
                    <td className="p-3 font-bold text-slate-100">{m.nama_material}</td>
                    <td className="p-3 text-center font-bold text-emerald-400 text-sm">
                      {m.total_volume.toLocaleString('id-ID')}
                    </td>
                    <td className="p-3 text-slate-400">{m.satuan}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold text-[10px]">
                        {m.riwayat.length} Hari Laporan
                      </span>
                    </td>
                    <td className="p-3">
                      <div className="space-y-1 max-h-24 overflow-y-auto scrollbar-thin text-[10px]">
                        {m.riwayat.map((r, rIdx) => (
                          <div key={rIdx} className="p-1 rounded bg-slate-900/60 border border-slate-800/60 flex items-center justify-between gap-2">
                            <span className="text-slate-400">{r.tanggal}</span>
                            <span className="font-bold text-amber-300">+{r.volume} {m.satuan}</span>
                          </div>
                        ))}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
