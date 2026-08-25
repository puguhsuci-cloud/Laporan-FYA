import React, { useState, useEffect } from 'react';
import { ArrowLeft, Save, Building, Users } from 'lucide-react';
import { storage } from '../utils/storage';
import { ProjectProfile, LaporanMingguan, ProjectSigner, LaporanMingguanBOQ } from '../types';

interface Props {
  navigate: (route: string, id?: string) => void;
}

const DEFAULT_BOQ: LaporanMingguanBOQ[] = [
  { id: '1', divisi: 'I.', nama_pekerjaan: 'TAHAPAN PERSIAPAN', satuan: 'LS', bobot_mc0: 0.22, bobot_lalu: 0.10, bobot_minggu_ini: 0.03, bobot_kumulatif: 0.13 },
  { id: '2', divisi: 'II.', nama_pekerjaan: 'PEKERJAAN SISTEM MANAJEMEN KESELAMATAN KONSTRUKSI', satuan: 'LS', bobot_mc0: 0.93, bobot_lalu: 0.36, bobot_minggu_ini: 0.24, bobot_kumulatif: 0.60 },
  { id: '3', divisi: 'III.', nama_pekerjaan: 'PEKERJAAN TANAH', satuan: 'M3', bobot_mc0: 0.10, bobot_lalu: 0.00, bobot_minggu_ini: 0.00, bobot_kumulatif: 0.00 },
  { id: '4', divisi: 'IV.', nama_pekerjaan: 'PEKERJAAN BETON', satuan: 'M3', bobot_mc0: 19.62, bobot_lalu: 0.17, bobot_minggu_ini: 0.43, bobot_kumulatif: 0.60 },
  { id: '5', divisi: 'V.', nama_pekerjaan: 'PEKERJAAN PASANGAN', satuan: 'M2', bobot_mc0: 6.24, bobot_lalu: 0.00, bobot_minggu_ini: 0.00, bobot_kumulatif: 0.00 },
  { id: '6', divisi: 'VI.', nama_pekerjaan: 'PEKERJAAN PINTU DAN JENDELA', satuan: 'Unit', bobot_mc0: 5.86, bobot_lalu: 0.00, bobot_minggu_ini: 0.00, bobot_kumulatif: 0.00 },
  { id: '7', divisi: 'VII.', nama_pekerjaan: 'PEKERJAAN PLESTERAN DAN ACIAN', satuan: 'M2', bobot_mc0: 9.18, bobot_lalu: 0.00, bobot_minggu_ini: 0.00, bobot_kumulatif: 0.00 },
  { id: '8', divisi: 'VIII.', nama_pekerjaan: 'PEKERJAAN RANGKA DAN PENUTUP ATAP', satuan: 'M2', bobot_mc0: 15.13, bobot_lalu: 0.00, bobot_minggu_ini: 0.00, bobot_kumulatif: 0.00 },
  { id: '9', divisi: 'IX.', nama_pekerjaan: 'PEKERJAAN RANGKA DAN PENUTUP PLAFOND', satuan: 'M2', bobot_mc0: 8.30, bobot_lalu: 0.00, bobot_minggu_ini: 0.00, bobot_kumulatif: 0.00 },
  { id: '10', divisi: 'X.', nama_pekerjaan: 'PEKERJAAN INSTALASI LISTRIK', satuan: 'Titik', bobot_mc0: 5.14, bobot_lalu: 0.00, bobot_minggu_ini: 0.00, bobot_kumulatif: 0.00 },
  { id: '11', divisi: 'XI.', nama_pekerjaan: 'PEKERJAAN SANITASI', satuan: 'Unit', bobot_mc0: 2.44, bobot_lalu: 0.00, bobot_minggu_ini: 0.00, bobot_kumulatif: 0.00 },
  { id: '12', divisi: 'XII.', nama_pekerjaan: 'PEKERJAAN PENUTUP DINDING DAN LANTAI', satuan: 'M2', bobot_mc0: 14.96, bobot_lalu: 0.00, bobot_minggu_ini: 0.00, bobot_kumulatif: 0.00 },
  { id: '13', divisi: 'XIII.', nama_pekerjaan: 'PEKERJAAN PENGECATAN', satuan: 'M2', bobot_mc0: 4.43, bobot_lalu: 0.00, bobot_minggu_ini: 0.00, bobot_kumulatif: 0.00 },
  { id: '14', divisi: 'XIV.', nama_pekerjaan: 'PEKERJAAN LAIN-LAIN', satuan: 'LS', bobot_mc0: 7.46, bobot_lalu: 0.00, bobot_minggu_ini: 0.00, bobot_kumulatif: 0.00 },
];

export const LaporanMingguanCreateView: React.FC<Props> = ({ navigate }) => {
  const projects = storage.getProjects();
  const defaultProj = storage.getDefaultProject();
  
  const [projectId, setProjectId] = useState(defaultProj?.id || '');
  const [mingguKe, setMingguKe] = useState('II (DUA)');
  const [periodeStart, setPeriodeStart] = useState('');
  const [periodeEnd, setPeriodeEnd] = useState('');
  
  const [waktuPelaksanaan, setWaktuPelaksanaan] = useState('120');
  const [waktuBerjalan, setWaktuBerjalan] = useState('11');
  const [rencanaPrestasi, setRencanaPrestasi] = useState('0.87');
  
  const [boqItems, setBoqItems] = useState<LaporanMingguanBOQ[]>(DEFAULT_BOQ);
  
  const totalRealisasi = boqItems.reduce((acc, curr) => acc + curr.bobot_kumulatif, 0);

  const [signers, setSigners] = useState<ProjectSigner>(() => {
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

  const handleProjectSelect = (pId: string) => {
    setProjectId(pId);
    const p = projects.find(x => x.id === pId);
    if (p) {
      setSigners({
        menyetujui_jabatan: p.signers?.menyetujui_jabatan || 'Pejabat Pembuat Komitmen (PPK)',
        menyetujui_instansi: p.signers?.menyetujui_instansi || p.pengawas_teknis || '',
        menyetujui_nama: p.pejabat_pembuat_komitmen || p.signers?.menyetujui_nama || '',
        menyetujui_nip: p.ppk_nip || p.signers?.menyetujui_nip || '',

        diperiksa_jabatan: p.signers?.diperiksa_jabatan || 'Konsultan Pengawas',
        diperiksa_instansi: p.signers?.diperiksa_instansi || p.konsultan_pengawas || '',
        diperiksa_nama: p.direktur_konsultan || p.signers?.diperiksa_nama || '',
        diperiksa_subjabatan: p.signers?.diperiksa_subjabatan || 'Direktur',

        diajukan_jabatan: p.signers?.diajukan_jabatan || 'Penyedia',
        diajukan_instansi: p.signers?.diajukan_instansi || p.penyedia_jasa || '',
        diajukan_nama: p.direktur_penyedia || p.signers?.diajukan_nama || '',
        diajukan_subjabatan: p.signers?.diajukan_subjabatan || 'Direktur',
      });
    }
  };
  
  const handleBoqChange = (index: number, field: keyof LaporanMingguanBOQ, value: string) => {
    const updated = [...boqItems];
    const numVal = parseFloat(value) || 0;
    (updated[index] as any)[field] = numVal;
    
    // Auto calculate kumulatif
    if (field === 'bobot_lalu' || field === 'bobot_minggu_ini') {
      updated[index].bobot_kumulatif = updated[index].bobot_lalu + updated[index].bobot_minggu_ini;
    }
    
    setBoqItems(updated);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const rep: LaporanMingguan = {
      id: `lapmin-${Date.now()}`,
      project_id: projectId,
      minggu_ke: mingguKe,
      periode_start: periodeStart,
      periode_end: periodeEnd,
      waktu_pelaksanaan: parseInt(waktuPelaksanaan) || 120,
      waktu_berjalan: parseInt(waktuBerjalan) || 0,
      rencana_prestasi: parseFloat(rencanaPrestasi) || 0,
      realisasi_prestasi: totalRealisasi,
      signers,
      boq_items: boqItems,
      created_at: new Date().toISOString()
    };
    storage.saveLaporanMingguan(rep);
    navigate('laporan-mingguan.show', rep.id);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4 text-slate-100 pb-12">
      <div className="flex items-center justify-between bg-[#111827] p-3 rounded-xl border border-slate-800 shadow-md">
        <button
          type="button"
          onClick={() => navigate('laporan-mingguan.index')}
          className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-all"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <span className="font-bold text-sm text-sky-400">BUAT LAPORAN MINGGUAN BARU</span>
        <button
          onClick={handleSave}
          className="flex items-center gap-1.5 bg-sky-600 hover:bg-sky-500 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-lg"
        >
          <Save className="w-3.5 h-3.5" /> SIMPAN
        </button>
      </div>

      <form className="space-y-4">
        {/* INFO UTAMA */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
            <Building className="w-4 h-4 text-sky-400" />
            <h2 className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider">
              1. INFO LAPORAN & PROYEK
            </h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">Pilih Proyek (Autofill Pejabat)</label>
              <select
                value={projectId}
                onChange={(e) => handleProjectSelect(e.target.value)}
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 outline-none"
              >
                {projects.map(p => (
                  <option key={p.id} value={p.id}>{p.nama_proyek}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">Minggu Ke-</label>
              <input
                type="text"
                value={mingguKe}
                onChange={e => setMingguKe(e.target.value)}
                placeholder="Contoh: II (DUA)"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">Tanggal Mulai (Periode)</label>
              <input
                type="text"
                value={periodeStart}
                onChange={e => setPeriodeStart(e.target.value)}
                placeholder="04 Agustus 2026"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-mono text-slate-400 mb-1">Tanggal Akhir (Periode)</label>
              <input
                type="text"
                value={periodeEnd}
                onChange={e => setPeriodeEnd(e.target.value)}
                placeholder="10 Agustus 2026"
                className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-slate-200 outline-none"
              />
            </div>
          </div>
        </div>

        {/* PROGRES WAKTU & RENCANA */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 space-y-4">
          <h2 className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider border-b border-slate-800 pb-2">
            2. STATUS WAKTU & PRESTASI RENCANA
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[10px] text-slate-400">Total Waktu Pelaksanaan (Hari)</label>
              <input type="number" value={waktuPelaksanaan} onChange={e => setWaktuPelaksanaan(e.target.value)} className="w-full px-2 py-1.5 rounded bg-slate-900 border border-slate-700 text-slate-200" />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400">Waktu Sudah Berjalan (Hari)</label>
              <input type="number" value={waktuBerjalan} onChange={e => setWaktuBerjalan(e.target.value)} className="w-full px-2 py-1.5 rounded bg-slate-900 border border-slate-700 text-slate-200" />
            </div>
            <div>
              <label className="block text-[10px] text-slate-400">Target Prestasi Rencana (%)</label>
              <input type="number" step="0.01" value={rencanaPrestasi} onChange={e => setRencanaPrestasi(e.target.value)} className="w-full px-2 py-1.5 rounded bg-slate-900 border border-slate-700 text-slate-200" />
            </div>
          </div>
        </div>

        {/* SUMMARY BOQ */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 space-y-4">
          <h2 className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider border-b border-slate-800 pb-2">
            3. REKAPITULASI PROGRES FISIK (MOCKUP)
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-900 text-slate-300 font-mono text-[10px] uppercase">
                  <th className="p-2 border border-slate-700">Divisi</th>
                  <th className="p-2 border border-slate-700">Pekerjaan</th>
                  <th className="p-2 border border-slate-700 w-16 text-center">MC0 (%)</th>
                  <th className="p-2 border border-slate-700 w-16 text-center">Lalu (%)</th>
                  <th className="p-2 border border-slate-700 w-20 text-center">Ini (%)</th>
                  <th className="p-2 border border-slate-700 w-16 text-center">Kum. (%)</th>
                </tr>
              </thead>
              <tbody className="bg-slate-950/50 text-[11px]">
                {boqItems.map((item, idx) => (
                  <tr key={item.id}>
                    <td className="p-2 border border-slate-800 font-bold">{item.divisi}</td>
                    <td className="p-2 border border-slate-800 text-slate-400">{item.nama_pekerjaan}</td>
                    <td className="p-2 border border-slate-800 text-center font-mono">{item.bobot_mc0.toFixed(2)}</td>
                    <td className="p-0 border border-slate-800 text-center">
                      <input 
                        type="number" step="0.01" 
                        value={item.bobot_lalu}
                        onChange={(e) => handleBoqChange(idx, 'bobot_lalu', e.target.value)}
                        className="w-full bg-transparent text-center px-1 py-2 focus:bg-slate-800 outline-none"
                      />
                    </td>
                    <td className="p-0 border border-slate-800 text-center">
                      <input 
                        type="number" step="0.01" 
                        value={item.bobot_minggu_ini}
                        onChange={(e) => handleBoqChange(idx, 'bobot_minggu_ini', e.target.value)}
                        className="w-full bg-slate-900/50 text-sky-300 font-bold text-center px-1 py-2 focus:bg-slate-800 outline-none"
                      />
                    </td>
                    <td className="p-2 border border-slate-800 text-center font-mono font-bold text-emerald-400">
                      {item.bobot_kumulatif.toFixed(2)}
                    </td>
                  </tr>
                ))}
                <tr className="bg-slate-900 font-bold font-mono text-[11px]">
                  <td colSpan={5} className="p-2 border border-slate-700 text-right text-sky-400">TOTAL REALISASI (%)</td>
                  <td className="p-2 border border-slate-700 text-center text-emerald-400">
                    {totalRealisasi.toFixed(2)}%
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-[10px] text-slate-500 italic mt-2">* Pada versi full, rincian ini bisa di-import dari Excel Master BoQ atau terkoneksi langsung ke Laporan Harian.</p>
        </div>

        {/* SIGNERS */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
            <Users className="w-4 h-4 text-sky-400" />
            <h2 className="text-xs font-bold text-sky-400 uppercase font-mono tracking-wider">
              4. PENANDATANGAN DOKUMEN
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Menyetujui */}
            <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2">
              <span className="font-bold text-amber-400 block text-[11px]">1. MENYETUJUI (PPK)</span>
              <input value={signers.menyetujui_jabatan} onChange={e => setSigners({...signers, menyetujui_jabatan: e.target.value})} className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px]" />
              <input value={signers.menyetujui_instansi} onChange={e => setSigners({...signers, menyetujui_instansi: e.target.value})} className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px]" />
              <input value={signers.menyetujui_nama} onChange={e => setSigners({...signers, menyetujui_nama: e.target.value})} className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px]" />
              <input value={signers.menyetujui_nip} onChange={e => setSigners({...signers, menyetujui_nip: e.target.value})} className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px]" />
            </div>
            {/* Diperiksa */}
            <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2">
              <span className="font-bold text-amber-400 block text-[11px]">2. DIPERIKSA (KONSULTAN)</span>
              <input value={signers.diperiksa_jabatan} onChange={e => setSigners({...signers, diperiksa_jabatan: e.target.value})} className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px]" />
              <input value={signers.diperiksa_instansi} onChange={e => setSigners({...signers, diperiksa_instansi: e.target.value})} className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px]" />
              <input value={signers.diperiksa_nama} onChange={e => setSigners({...signers, diperiksa_nama: e.target.value})} className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px]" />
              <input value={signers.diperiksa_subjabatan} onChange={e => setSigners({...signers, diperiksa_subjabatan: e.target.value})} className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px]" />
            </div>
            {/* Diajukan */}
            <div className="p-3 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2">
              <span className="font-bold text-amber-400 block text-[11px]">3. DIAJUKAN OLEH (PENYEDIA)</span>
              <input value={signers.diajukan_jabatan} onChange={e => setSigners({...signers, diajukan_jabatan: e.target.value})} className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px]" />
              <input value={signers.diajukan_instansi} onChange={e => setSigners({...signers, diajukan_instansi: e.target.value})} className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px]" />
              <input value={signers.diajukan_nama} onChange={e => setSigners({...signers, diajukan_nama: e.target.value})} className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px]" />
              <input value={signers.diajukan_subjabatan} onChange={e => setSigners({...signers, diajukan_subjabatan: e.target.value})} className="w-full px-2 py-1.5 rounded bg-slate-950 border border-slate-700 text-[11px]" />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};
