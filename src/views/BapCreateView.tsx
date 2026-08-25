import React, { useState } from 'react';
import { ArrowLeft, Save, Info, FileCheck2, Calendar, FileText } from 'lucide-react';
import { BapDocument } from '../types';

interface BapCreateViewProps {
  navigate: (route: string, id?: string) => void;
  onSaveBap: (bap: BapDocument) => void;
}

export const BapCreateView: React.FC<BapCreateViewProps> = ({
  navigate,
  onSaveBap,
}) => {
  const [tanggalBap, setTanggalBap] = useState(
    new Date().toISOString().slice(0, 10)
  );
  const [nomorBap, setNomorBap] = useState('000100.BA/OP.01.00/NOR/2026');
  const [nomorSuratPermohonan, setNomorSuratPermohonan] = useState(
    '1017/PAB/SK/XI/25'
  );
  const [tanggalSuratPermohonan, setTanggalSuratPermohonan] = useState(
    new Date().toISOString().slice(0, 10)
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nomorBap.trim() || !nomorSuratPermohonan.trim()) {
      alert('Mohon lengkapi nomor BAP dan nomor surat permohonan.');
      return;
    }

    const newBap: BapDocument = {
      id: `rfw-${Date.now()}`,
      nama_kontrak: 'PENGEMBANGAN PUSKESMAS KARANGPLOSO',
      no_kontrak: '000.3.2/ 267 /TD/35.07.302/2026',
      tgl_mulai_kontrak: '20 Juli 2026',
      masa_kontrak: '120 Hari Kalender',
      lokasi_pekerjaan: 'Kec. Karangploso, Kab. Malang',
      kontraktor_pelaksana: 'PT. FAIRA YUMN ATMAJAYA',
      konsultan_pengawas: 'CV. ROYAL CONSULTANT',
      no_request: nomorBap,
      tgl_request: tanggalBap,
      tgl_mulai_item: tanggalSuratPermohonan,
      estimasi_waktu: '7 Hari Kerja',
      lokasi_item_pekerjaan: 'Area Proyek',
      nomor_rfw: nomorBap,
      jenis_pekerjaan: 'Pekerjaan Lapangan',
      lokasi_sta: 'STA 0+000 - 0+100',
      items_pekerjaan: [
        {
          id: '1',
          no_mata_pembayaran: '1.1',
          item_pekerjaan: 'Pekerjaan Persiapan Lapangan',
          volume: '1.00',
          satuan: 'Ls',
        },
      ],
      materials: [
        {
          id: '1',
          material: 'Semen PC',
          volume: '50',
          satuan: 'Zak',
        },
      ],
      peralatan: [
        {
          id: '1',
          peralatan: 'Molen / Concrete Mixer',
          jumlah: '1',
          satuan: 'Unit',
        },
      ],
      tenaga_kerja: [
        {
          id: '1',
          tenaga_kerja: 'PELAKSANA LAPANGAN',
          jumlah: 1,
          satuan: 'Org.',
        },
      ],
      keterangan_material: {
        sumber_material: 'Supplier Resmi',
        posisi_material: 'Gudang Site Proyek',
        kondisi_material: 'Baik / Memenuhi Spesifikasi',
      },
      dokumen_pendukung: {
        gambar_rencana: true,
        gambar_kerja: true,
        dokumen_lain: false,
      },
      signers: {
        kontraktor_nama: 'Handrian Putra A.',
        kontraktor_jabatan: 'SITE MANAGER',
        konsultan_nama: 'Dedi Murdianto',
        konsultan_jabatan: 'CHIEF INSPECTOR',
        ppk_nama: 'Faisal Shodiq, SKM',
        ppk_nip: '198104302010011020',
        ppk_jabatan: 'PEJABAT PEMBUAT KOMITMEN (PPK)',
      },
      tanggal_bap: tanggalBap,
      nomor_bap: nomorBap,
      nomor_surat_permohonan: nomorSuratPermohonan,
      tanggal_surat_permohonan: tanggalSuratPermohonan,
      nama_pekerjaan: 'Pekerjaan Lapangan Konstruksi',
      pihak_pertama_nama: 'Faisal Shodiq, SKM',
      pihak_pertama_jabatan: 'Pejabat Pembuat Komitmen',
      pihak_pertama_perusahaan: 'DINAS KESEHATAN KAB. MALANG',
      pihak_kedua_nama: 'Handrian Putra A.',
      pihak_kedua_jabatan: 'Pelaksana Lapangan',
      pihak_kedua_perusahaan: 'PT. FAIRA YUMN ATMAJAYA',
      nomor_spk: '000.3.2/ 267 /TD/35.07.302/2026',
      tanggal_spk: '20 Juli 2026',
      nominal: 'Rp. 1.586.170.079,-',
      nominal_terbilang: 'Satu Milyar Lima Ratus Delapan Puluh Enam Juta Seratus Tujuh Puluh Ribu Tujuh Puluh Sembilan Rupiah',
      created_at: new Date().toISOString(),
    };

    onSaveBap(newBap);
    navigate('bap.show', newBap.id);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('bap.index')}
          className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-300 hover:text-white bg-[#111827] border border-slate-800 px-3 py-1.5 rounded-lg shadow-xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>ESC // KEMBALI</span>
        </button>
        <h2 className="text-sm font-mono font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
          <FileCheck2 className="w-4 h-4 text-sky-400" />
          <span>BUAT BERITA ACARA PEMERIKSAAN (BAP)</span>
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Fixed Info Summary Banner */}
        <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 sm:p-5 space-y-3 text-xs font-mono">
          <div className="flex items-center gap-2 font-bold text-sky-400 text-xs uppercase tracking-wider">
            <Info className="w-4 h-4 text-sky-400" />
            <span>INFORMASI TETAP PEKERJAAN (SESUAI SPK)</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950/70 p-3.5 rounded-lg border border-slate-800">
            <div>
              <span className="text-slate-500 text-[10px] uppercase font-bold block">
                NAMA PEKERJAAN:
              </span>
              <strong className="text-slate-200 text-xs font-sans">
                Jasa Instalasi dan Managed Service Access Point (AP) PGNMAS site
                GS8 &amp; Kebonwaru
              </strong>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] uppercase font-bold block">NOMOR SPK:</span>
              <strong className="text-slate-200 text-xs font-mono">
                152600.SPK/LG.01.03/UT/2025 (01 Okt 2025)
              </strong>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] uppercase font-bold block">
                PIHAK PERTAMA:
              </span>
              <strong className="text-slate-200 text-xs font-sans">
                Angga Galih Perdana (PT Telemedia Dinamika Sarana)
              </strong>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] uppercase font-bold block">
                PIHAK KEDUA:
              </span>
              <strong className="text-slate-200 text-xs font-sans">
                Nini Jaya (PT Telemedia Mitra Elektrotama)
              </strong>
            </div>
            <div className="sm:col-span-2 pt-2 border-t border-slate-800 flex items-center justify-between">
              <span className="text-slate-400 text-[11px]">
                NOMINAL PEMBAYARAN:
              </span>
              <span className="text-xs font-mono font-bold text-emerald-400">
                Rp. 8.900.000,- (Delapan Juta Sembilan Ratus Ribu Rupiah)
              </span>
            </div>
          </div>
        </div>

        {/* Input Parameters Card */}
        <div className="bg-[#111827] rounded-xl border border-slate-800 shadow-md p-4 sm:p-5 space-y-4">
          <div className="border-b border-slate-800 pb-2.5">
            <h3 className="font-mono font-bold text-slate-200 text-xs uppercase tracking-wider">
              INPUT TANGGAL &amp; NOMOR ADMINISTRASI BAP
            </h3>
            <p className="text-[11px] text-slate-400 font-mono">
              Sesuaikan nomor surat dan tanggal dokumen BAP yang akan diterbitkan
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">
                TANGGAL BAP <span className="text-rose-400">*</span>
              </label>
              <input
                type="date"
                value={tanggalBap}
                onChange={(e) => setTanggalBap(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-950/70 text-xs font-mono text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">
                NOMOR BAP <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={nomorBap}
                onChange={(e) => setNomorBap(e.target.value)}
                placeholder="Contoh: 000100.BA/OP.01.00/NOR/2026"
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-950/70 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">
                NOMOR SURAT PERMOHONAN <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={nomorSuratPermohonan}
                onChange={(e) => setNomorSuratPermohonan(e.target.value)}
                placeholder="Contoh: 1017/PAB/SK/XI/25"
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-950/70 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">
                TANGGAL SURAT PERMOHONAN <span className="text-rose-400">*</span>
              </label>
              <input
                type="date"
                value={tanggalSuratPermohonan}
                onChange={(e) => setTanggalSuratPermohonan(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-950/70 text-xs font-mono text-slate-200 focus:outline-none focus:ring-1 focus:ring-sky-500 focus:border-sky-500"
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={() => navigate('bap.index')}
            className="px-4 py-2 rounded-lg border border-slate-700 text-xs font-mono font-bold text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            BATAL
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-md shadow-sky-950 transition-all cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>SIMPAN &amp; TAMPILKAN BAP</span>
          </button>
        </div>
      </form>
    </div>
  );
};
