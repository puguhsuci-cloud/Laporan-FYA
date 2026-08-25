import React, { useEffect, useState } from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { storage } from '../utils/storage';
import { LaporanMingguan, ProjectProfile } from '../types';

interface Props {
  id: string;
  navigate: (route: string, id?: string) => void;
}

export const LaporanMingguanShowView: React.FC<Props> = ({ id, navigate }) => {
  const [report, setReport] = useState<LaporanMingguan | null>(null);
  const [project, setProject] = useState<ProjectProfile | null>(null);

  useEffect(() => {
    const rep = storage.getLaporanMingguanById(id);
    if (rep) {
      setReport(rep);
      const proj = storage.getProjectById(rep.project_id);
      if (proj) setProject(proj);
    }
  }, [id]);

  if (!report || !project) {
    return <div className="p-8 text-white">Loading...</div>;
  }

  const deviasi = report.realisasi_prestasi - report.rencana_prestasi;
  const isCepat = deviasi >= 0;

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      {/* Top Action Bar (No Print) */}
      <div className="print:hidden flex flex-col sm:flex-row items-center justify-between bg-slate-900 p-4 rounded-xl border border-slate-800 shadow-md gap-4">
        <button
          onClick={() => navigate('laporan-mingguan.index')}
          className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> KEMBALI
        </button>
        <div className="text-center">
          <h2 className="text-sm font-bold text-sky-400">Preview Laporan Mingguan (A4)</h2>
          <p className="text-[10px] text-slate-500">Sesuaikan margin "None" dan aktifkan "Background graphics" saat mencetak.</p>
        </div>
        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-lg"
        >
          <Printer className="w-4 h-4" /> CETAK PDF
        </button>
      </div>

      {/* A4 PRINT CONTAINER */}
      <div className="bg-slate-500/10 p-4 sm:p-8 flex flex-col items-center print:p-0 print:bg-transparent">
        
        {/* --- PAGE 1: COVER --- */}
        <div className="bg-white w-[210mm] min-h-[297mm] text-black shadow-2xl print:shadow-none mx-auto relative break-after-page border-[8px] border-black p-10 flex flex-col items-center text-center">
          
          <div className="mt-10 mb-4 w-28 h-32 border border-dashed border-gray-400 flex items-center justify-center text-xs text-gray-400">
            [LOGO KABUPATEN]
          </div>
          
          <h1 className="text-lg font-bold mt-2 leading-tight">PEMERINTAH KABUPATEN MALANG</h1>
          <h1 className="text-3xl font-extrabold mb-1 tracking-wide">DINAS KESEHATAN</h1>
          <p className="text-sm">
            Jalan Panji Nomor 120 Kepanjen, Kabupaten Malang, Jawa Timur<br/>
            Telepon (0341) 393730, Faksimile (0341) 393731<br/>
            Laman : http://dinkes.malangkab.go.id<br/>
            Pos-el : <span className="text-blue-600 underline">dinkes@malangkab.go.id</span>, Kode Pos 65163
          </p>

          <div className="mt-20 w-full border-t border-b border-black py-8">
            <h1 className="text-3xl font-bold tracking-widest leading-normal">
              LAPORAN MINGGUAN<br/>
              MINGGU {report.minggu_ke}
            </h1>
          </div>
          
          <div className="mt-12 space-y-8 font-bold text-sm">
            <div>
              <p>Periode :</p>
              <p>{report.periode_start} s/d {report.periode_end}</p>
            </div>
            
            <div>
              <p className="mb-1">PEKERJAAN :</p>
              <p>{project.nama_proyek}</p>
              <p className="text-xs font-normal">No. Kontrak : {project.no_kontrak}</p>
              <p className="text-xs font-normal">Tanggal : {project.tanggal_kontrak}</p>
              <p className="text-xs font-normal">No. SPMK : {project.no_spmk || '-'}</p>
              <p className="text-xs font-normal">Tanggal : {project.tanggal_spmk || '-'}</p>
              <p className="text-xs font-normal">Nilai Kontrak : {project.nilai_kontrak}</p>
            </div>
            
            <div>
              <p>LOKASI :</p>
              <p>{project.lokasi_proyek || 'KECAMATAN KARANGPLOSO\nKABUPATEN MALANG'}</p>
            </div>
            
            <div>
              <p>TAHUN ANGGARAN :</p>
              <p>{project.tahun_anggaran || '2026'}</p>
            </div>
          </div>
          
          <div className="mt-auto mb-10 w-full flex items-center justify-center gap-4">
            <div className="w-16 h-16 rounded-full border border-dashed border-gray-400 flex items-center justify-center text-[10px] text-gray-400">
              [LOGO PT]
            </div>
            <div className="text-left text-blue-600">
              <h2 className="text-2xl font-bold">{project.penyedia_jasa}</h2>
              <p className="text-sm font-serif italic text-gray-600 border-t border-gray-400 mt-1 pt-1">Quality, Safety, Reliability, Every Time</p>
            </div>
          </div>
          
        </div>

        {/* --- PAGE 2: DATA KEGIATAN --- */}
        <div className="bg-white w-[210mm] min-h-[297mm] text-black shadow-2xl print:shadow-none mx-auto break-after-page border border-black p-12 text-sm mt-8 print:mt-0">
          <div className="border-2 border-black p-1 text-center font-bold tracking-[0.3em] text-lg mb-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            DATA KEGIATAN
          </div>
          
          <table className="w-full border-collapse border border-black">
            <tbody>
              <tr className="border-b border-black">
                <td className="w-8 p-3 border-r border-black font-semibold">1.</td>
                <td className="w-48 p-3 font-semibold">INSTANSI</td>
                <td className="p-3">: {project.pengawas_teknis || 'DINAS KESEHATAN KABUPATEN MALANG'}<br/>
                  Jl. Panji No. 120 Kepanjen, Malang<br/>
                  Telp. (0341) 393730 Fax. (0341) 393736
                </td>
              </tr>
              <tr className="border-b border-black">
                <td className="w-8 p-3 border-r border-black font-semibold">2.</td>
                <td className="p-3 font-semibold">PEKERJAAN</td>
                <td className="p-3">: {project.nama_proyek}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="w-8 p-3 border-r border-black font-semibold">3.</td>
                <td className="p-3 font-semibold">LOKASI</td>
                <td className="p-3">: {project.lokasi_proyek}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="w-8 p-3 border-r border-black font-semibold">4.</td>
                <td className="p-3 font-semibold">SUMBER DANA</td>
                <td className="p-3">: Dana DBHCHT</td>
              </tr>
              <tr className="border-b border-black">
                <td className="w-8 p-3 border-r border-black font-semibold">5.</td>
                <td className="p-3 font-semibold">TAHUN</td>
                <td className="p-3">: TAHUN ANGGARAN {project.tahun_anggaran}</td>
              </tr>
              <tr className="border-b border-black">
                <td className="w-8 p-3 border-r border-black font-semibold align-top">6.</td>
                <td className="p-3 font-semibold align-top">KONTRAKTOR PELAKSANA</td>
                <td className="p-3">
                  <div className="grid grid-cols-[110px_auto] gap-x-2">
                    <span>: {project.penyedia_jasa}</span><br/>
                    <span>Alamat</span><span>: -</span>
                    <span>No. Kontrak</span><span>: {project.no_kontrak}</span>
                    <span>Tanggal</span><span>: {project.tanggal_kontrak}</span>
                    <span>Nilai Kontrak</span><span>: {project.nilai_kontrak}</span>
                    <span className="col-span-2 italic text-xs mb-2">Terbilang (Satu Milyar...)</span>
                    <span>No. SPMK</span><span>: {project.no_spmk || '-'}</span>
                    <span>Tanggal</span><span>: {project.tanggal_spmk || '-'}</span>
                    <span>No. Addendum</span><span>: -</span>
                  </div>
                </td>
              </tr>
              <tr className="border-b border-black">
                <td className="w-8 p-3 border-r border-black font-semibold align-top">7.</td>
                <td className="p-3 font-semibold align-top">KONSULTAN PENGAWAS</td>
                <td className="p-3">
                  <div className="grid grid-cols-[110px_auto] gap-x-2">
                    <span>: {project.konsultan_pengawas}</span><br/>
                    <span>Alamat</span><span>: -</span>
                    <span>No. Kontrak</span><span>: {project.no_kontrak_konsultan || '-'}</span>
                    <span>Tanggal</span><span>: {project.tanggal_kontrak_konsultan || '-'}</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="w-8 p-3 border-r border-black font-semibold align-top">8.</td>
                <td className="p-3 font-semibold align-top">KEMAJUAN FISIK PEKERJAAN</td>
                <td className="p-3">
                  <div className="grid grid-cols-[200px_10px_auto] gap-y-1">
                    <span>Waktu Pelaksanaan</span><span>:</span><span>{report.waktu_pelaksanaan} Hari Kalender</span>
                    <span>Waktu Yang Sudah Berjalan</span><span>:</span><span>{report.waktu_berjalan} Hari Kalender</span>
                    <span className="mb-2">Sisa Waktu</span><span className="mb-2">:</span><span className="mb-2">{report.waktu_pelaksanaan - report.waktu_berjalan} Hari Kalender</span>
                    
                    <span>Rencana Prestasi Pekerjaan</span><span>:</span><span>{report.rencana_prestasi.toFixed(2)} %</span>
                    <span>Prestasi Nyata s/d Minggu ini</span><span>:</span><span>{report.realisasi_prestasi.toFixed(2)} %</span>
                    <span className="font-bold mt-1">Tingkat Kemajuan Pekerjaan</span>
                    <span className="font-bold mt-1">:</span>
                    <span className={`font-bold mt-1 ${!isCepat ? 'text-red-600' : 'text-emerald-600'}`}>
                      {deviasi > 0 ? '+' : ''}{deviasi.toFixed(2)} % &nbsp; 
                      <span className="italic">{!isCepat ? 'LAMBAT' : 'CEPAT'}</span>
                    </span>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
          <div className="mt-8 text-center text-xs">Page 2 of 9</div>
        </div>

        {/* --- PAGE 3: REKAPITULASI PROGRES FISIK --- */}
        <div className="bg-white w-[297mm] min-h-[210mm] text-black shadow-2xl print:shadow-none mx-auto break-after-page border border-black p-10 text-[11px] mt-8 print:mt-0 landscape-page">
          <style>{`@media print { @page { size: A4 landscape; margin: 0; } .landscape-page { transform: none; } }`}</style>
          
          <h2 className="font-bold text-sm mb-4">I. REKAPITULASI LAPORAN PROGRES FISIK</h2>
          
          <table className="w-full border-collapse border-[2px] border-black">
            <thead>
              <tr className="border-b-[2px] border-black font-bold">
                <th colSpan={2} className="border-r border-black p-3 text-center tracking-[0.2em]">LAPORAN MINGGUAN</th>
                <th colSpan={4} className="p-3 text-center">
                  MINGGU {report.minggu_ke}<br/>
                  Tanggal : {report.periode_start} s/d {report.periode_end}
                </th>
              </tr>
              <tr className="border-b-[2px] border-black text-[10px] text-center bg-gray-100">
                <th className="border-r border-black p-2 w-8">No.</th>
                <th className="border-r border-black p-2">Item Pekerjaan</th>
                <th className="border-r border-black p-2 w-20">Bobot Thd<br/>Seluruh<br/>Pekerjaan</th>
                <th className="border-r border-black p-2 w-20">Prestasi<br/>S/d<br/>Minggu ini</th>
                <th className="border-r border-black p-2 w-20">Bobot<br/>Menurut<br/>Schedulle</th>
                <th className="p-0">
                  <div className="border-b border-black p-1">PRESTASI</div>
                  <div className="grid grid-cols-2">
                    <div className="border-r border-black p-1">Cepat<br/>%</div>
                    <div className="p-1">Lambat<br/>%</div>
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {report.boq_items.map((item, idx) => {
                const cepat = item.bobot_kumulatif > item.bobot_mc0 ? (item.bobot_kumulatif - item.bobot_mc0).toFixed(2) : '0,00';
                const lambat = item.bobot_kumulatif < item.bobot_mc0 ? (item.bobot_mc0 - item.bobot_kumulatif).toFixed(2) : '0,00';
                return (
                  <tr key={idx} className="border-b border-black text-center h-6 hover:bg-gray-50">
                    <td className="border-r border-black px-2">{item.divisi.replace('.', '')}</td>
                    <td className="border-r border-black px-2 text-left">{item.nama_pekerjaan}</td>
                    <td className="border-r border-black px-2">{item.bobot_mc0.toFixed(2)}%</td>
                    <td className="border-r border-black px-2">{item.bobot_kumulatif.toFixed(2)}%</td>
                    <td className="border-r border-black px-2">{item.bobot_mc0.toFixed(2)}%</td>
                    <td className="p-0 grid grid-cols-2 h-full">
                      <div className="border-r border-black h-full flex items-center justify-center">{cepat}%</div>
                      <div className="h-full flex items-center justify-center">{lambat}%</div>
                    </td>
                  </tr>
                );
              })}
              <tr className="border-b-[2px] border-black border-t-[2px] font-bold h-8">
                <td colSpan={2} className="border-r border-black text-center">Jumlah</td>
                <td className="border-r border-black text-center">100,00%</td>
                <td className="border-r border-black text-center">{report.realisasi_prestasi.toFixed(2)}%</td>
                <td className="border-r border-black text-center">{report.rencana_prestasi.toFixed(2)}%</td>
                <td className="text-center bg-gray-100" colSpan={1}>
                  <div className={`w-full text-center ${deviasi < 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                    {deviasi.toFixed(2)}%
                  </div>
                </td>
              </tr>
            </tbody>
          </table>

          <div className="mt-8 flex justify-between">
            <div className="w-[300px]">
              <div className="font-bold underline mb-2">KEMAJUAN PEKERJAAN SEBESAR</div>
              <div className="grid grid-cols-[180px_10px_auto]">
                <span>RENCANA PRESTASI</span><span>=</span><span>{report.rencana_prestasi.toFixed(2)}%</span>
                <span>PRESTASI NYATA S/D MINGGU INI</span><span>=</span><span>{report.realisasi_prestasi.toFixed(2)}%</span>
                <span className="font-bold mt-1">TINGKAT KEMAJUAN PEKERJAAN</span><span className="font-bold mt-1">=</span>
                <span className={`font-bold mt-1 ${deviasi < 0 ? 'text-red-600 italic' : 'text-emerald-600'}`}>
                  {deviasi.toFixed(2)}% &nbsp; {deviasi < 0 ? 'LAMBAT' : 'CEPAT'}
                </span>
              </div>
            </div>
          </div>

          {/* SIGNATURE BLOCK */}
          <div className="mt-8 grid grid-cols-3 gap-4 text-center">
            <div>
              <p>Diperiksa Oleh :</p>
              <p className="font-bold">{report.signers.diperiksa_jabatan}</p>
              <p className="font-bold">{report.signers.diperiksa_instansi}</p>
              <div className="h-20"></div>
              <p className="font-bold underline uppercase">{report.signers.diperiksa_nama}</p>
              <p>{report.signers.diperiksa_subjabatan}</p>
            </div>
            <div className="pt-20">
              <p>Disetujui Oleh :</p>
              <p className="font-bold">{report.signers.menyetujui_jabatan}</p>
              <p className="font-bold">{report.signers.menyetujui_instansi}</p>
              <div className="h-20"></div>
              <p className="font-bold underline uppercase">{report.signers.menyetujui_nama}</p>
              <p>{report.signers.menyetujui_nip}</p>
            </div>
            <div>
              <p>Malang, {report.periode_end}</p>
              <p>Diajukan Oleh :</p>
              <p className="font-bold">{report.signers.diajukan_jabatan}</p>
              <p className="font-bold">{report.signers.diajukan_instansi}</p>
              <div className="h-20"></div>
              <p className="font-bold underline uppercase">{report.signers.diajukan_nama}</p>
              <p>{report.signers.diajukan_subjabatan}</p>
            </div>
          </div>
          
          <div className="mt-8 text-center text-xs">Page 3 of 9</div>
        </div>

      </div>
    </div>
  );
};
