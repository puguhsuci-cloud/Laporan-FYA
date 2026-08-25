import React from 'react';
import { ArrowLeft, Printer } from 'lucide-react';
import { BapDocument } from '../types';
import { storage } from '../utils/storage';
import { exportBapDocx } from '../utils/exportDocx';

interface BapShowViewProps {
  bap: BapDocument;
  navigate: (route: string, id?: string) => void;
}

export const BapShowView: React.FC<BapShowViewProps> = ({ bap, navigate }) => {
  const currentUser = storage.getUser();
  const isViewerOnly = currentUser?.role === 'instansi' || currentUser?.role === 'konsultan';
  const tanggalBap = new Date(bap.tanggal_bap);
  const days = [
    'Minggu',
    'Senin',
    'Selasa',
    'Rabu',
    'Kamis',
    'Jumat',
    'Sabtu',
  ];
  const months = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember',
  ];

  const hariBap = days[tanggalBap.getDay()] || 'Senin';
  const tglBapNum = tanggalBap.getDate() || 1;
  const blnBapStr = months[tanggalBap.getMonth()] || 'Januari';
  const thnBapNum = tanggalBap.getFullYear() || 2026;

  const tanggalSurat = new Date(bap.tanggal_surat_permohonan);
  const tglSuratNum = tanggalSurat.getDate() || 1;
  const blnSuratStr = months[tanggalSurat.getMonth()] || 'Januari';
  const thnSuratNum = tanggalSurat.getFullYear() || 2026;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Top Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111827] p-3 rounded-xl border border-slate-800 shadow-md print:hidden">
        <button
          onClick={() => navigate(isViewerOnly ? 'dashboard' : 'rfw.index')}
          className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{isViewerOnly ? 'KEMBALI KE DASHBOARD' : 'KE RIWAYAT RFW'}</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => exportBapDocx(bap)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 border border-sky-500/30 text-xs font-mono font-bold transition-all cursor-pointer"
          >
            <span className="font-black text-xs font-mono">W</span>
            <span>EXPORT WORD (.DOCX)</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold transition-all cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>PRINT BAP</span>
          </button>
        </div>
      </div>

      {/* Official BAP Paper Container */}
      <div className="bg-[#111827] rounded-xl border border-slate-800 shadow-md p-6 sm:p-12 text-slate-200 leading-relaxed print:shadow-none print:border-none print:p-0 print:bg-white print:text-slate-900">
        {/* Header Logo & Title */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6 print:border-b-2 print:border-slate-800">
          <div className="flex items-center gap-3">
            <img
              src="/logo.jpg"
              alt="Logo PT. FAIRA YUMN ATMAJAYA"
              className="w-10 h-10 object-contain rounded-lg border border-sky-200 bg-white p-0.5 shrink-0"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div>
              <div className="font-mono font-bold text-xs sm:text-sm text-slate-100 uppercase tracking-wider print:text-slate-900">
                PT. FAIRA YUMN ATMAJAYA
              </div>
              <div className="text-[10px] text-slate-400 font-mono">
                General Contractor &amp; Supplier
              </div>
            </div>
          </div>
          <div className="text-right text-[10px] text-slate-400 font-mono">
            <div>FORMULIR STANDAR OPERASIONAL</div>
            <div className="text-sky-400 font-bold">REF: BAP-PROYEK-01</div>
          </div>
        </div>

        {/* Title */}
        <div className="text-center space-y-1 my-6 font-mono">
          <h2 className="text-sm sm:text-base font-bold tracking-wide uppercase text-slate-100">
            BERITA ACARA PEMERIKSAAN
          </h2>
          <h3 className="text-xs font-semibold uppercase text-slate-300 font-sans">
            {bap.nama_pekerjaan || 'PEMERIKSAAN PROGRESS PEKERJAAN PROYEK'}
          </h3>
          <p className="text-xs font-bold text-sky-400 font-mono pt-1">
            NOMOR : {bap.nomor_bap}
          </p>
        </div>

        {/* Body Legal Text */}
        <div className="space-y-4 text-xs sm:text-sm text-justify">
          <p>
            Pada hari ini, <strong className="text-slate-100">{hariBap}</strong> tanggal{' '}
            <strong className="text-slate-100">{tglBapNum}</strong> bulan{' '}
            <strong className="text-slate-100">{blnBapStr}</strong> tahun{' '}
            <strong className="text-slate-100">{thnBapNum}</strong> ({tglBapNum}-
            {tanggalBap.getMonth() + 1}-{thnBapNum}), telah dilaksanakan pemeriksaan terhadap pekerjaan{' '}
            <strong className="text-slate-100">
              {bap.nama_pekerjaan || 'Pekerjaan Konstruksi'}
            </strong>{' '}
            oleh:
          </p>

          {/* Table Pihak Pertama */}
          <div className="pl-4">
            <table className="w-full text-xs sm:text-sm font-mono">
              <tbody>
                <tr>
                  <td className="w-32 py-1 text-slate-400 font-medium">Nama</td>
                  <td className="w-4">:</td>
                  <td className="font-bold text-slate-100 font-sans">
                    {bap.pihak_pertama_nama || 'Faisal Shodiq, SKM'}
                  </td>
                </tr>
                <tr>
                  <td className="py-1 text-slate-400 font-medium">Jabatan</td>
                  <td>:</td>
                  <td className="text-slate-300 font-sans">
                    {bap.pihak_pertama_jabatan || 'Pejabat Pembuat Komitmen / Tim Teknis'}
                  </td>
                </tr>
                <tr>
                  <td className="py-1 text-slate-400 font-medium">Instansi</td>
                  <td>:</td>
                  <td className="font-bold text-slate-200 font-sans">
                    {bap.pihak_pertama_perusahaan || 'DINAS KESEHATAN KAB. MALANG'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="italic text-slate-400">
            Selanjutnya disebut sebagai <strong className="text-slate-200">"Pihak Pertama"</strong>, dan
          </p>

          {/* Table Pihak Kedua */}
          <div className="pl-4">
            <table className="w-full text-xs sm:text-sm font-mono">
              <tbody>
                <tr>
                  <td className="w-32 py-1 text-slate-400 font-medium">Nama</td>
                  <td className="w-4">:</td>
                  <td className="font-bold text-slate-100 font-sans">
                    {bap.pihak_kedua_nama || 'Handrian Putra A.'}
                  </td>
                </tr>
                <tr>
                  <td className="py-1 text-slate-400 font-medium">Jabatan</td>
                  <td>:</td>
                  <td className="text-slate-300 font-sans">
                    {bap.pihak_kedua_jabatan || 'Direktur Utama'}
                  </td>
                </tr>
                <tr>
                  <td className="py-1 text-slate-400 font-medium">Perusahaan</td>
                  <td>:</td>
                  <td className="font-bold text-sky-400 font-sans">
                    {bap.pihak_kedua_perusahaan || 'PT. FAIRA YUMN ATMAJAYA'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="italic text-slate-400">
            Selanjutnya disebut sebagai <strong className="text-slate-200">"Pihak Kedua"</strong>.
          </p>

          <div className="pt-2 space-y-2">
            <p>Berita Acara ini dibuat berdasarkan:</p>
            <ol className="list-decimal pl-6 space-y-1.5 text-xs sm:text-sm text-slate-300">
              <li>
                Surat Perjanjian / Kontrak Nomor:{' '}
                <strong className="text-slate-100 font-mono">
                  {bap.nomor_spk || '602.1/22.02/Kontrak/35.07.103/2026'}
                </strong>{' '}
                tanggal {bap.tanggal_spk || '23 Juli 2026'};
              </li>
              <li>
                Surat dari {bap.pihak_kedua_perusahaan || 'PT. FAIRA YUMN ATMAJAYA'} Nomor:{' '}
                <strong className="text-slate-100 font-mono">{bap.nomor_surat_permohonan}</strong> tanggal{' '}
                {tglSuratNum} {blnSuratStr} {thnSuratNum} perihal Surat Permohonan Pemeriksaan Pekerjaan;
              </li>
              <li>
                Laporan Harian &amp; Hasil Pemeriksaan Lapangan oleh Konsultan Pengawas.
              </li>
            </ol>
          </div>

          <div className="pt-2 space-y-2">
            <p>
              Dan berdasarkan hasil pemeriksaan maka Pihak Pertama dan Pihak Kedua menyimpulkan/menyetujui hal-hal sebagai berikut:
            </p>
            <ol className="list-decimal pl-6 space-y-1.5 text-xs sm:text-sm text-slate-300">
              <li>
                Penyedia Jasa telah menyelesaikan item pekerjaan sesuai dengan spesifikasi teknis dalam kontrak.
              </li>
              <li>
                Penyedia Jasa berhak menerima pembayaran sebesar:{' '}
                <strong className="text-emerald-400 font-mono">
                  {bap.nominal || 'Rp. 8.900.000,-'} ({bap.nominal_terbilang || 'Delapan Juta Sembilan Ratus Ribu Rupiah'})
                </strong>
                , belum termasuk PPN dan pajak-pajak yang berlaku.
              </li>
            </ol>
          </div>

          <p className="pt-2 text-slate-300">
            Demikian Berita Acara ini dibuat rangkap 2 (dua) dan ditandatangani untuk dapat diketahui serta dipergunakan sebagaimana mestinya.
          </p>

          {/* Dual Signatures */}
          <div className="pt-8 grid grid-cols-2 gap-8 text-center text-xs sm:text-sm">
            <div className="space-y-1">
              <div className="font-bold text-sky-400">
                {bap.pihak_kedua_perusahaan || 'PT. FAIRA YUMN ATMAJAYA'}
              </div>
              <div className="text-slate-400 text-xs">
                {bap.pihak_kedua_jabatan || 'Direktur Utama'}
              </div>
              <div className="h-16 flex items-center justify-center">
                <span className="text-[10px] text-slate-500 italic font-mono">
                  (Tanda Tangan &amp; Cap)
                </span>
              </div>
              <div className="font-bold text-slate-100 underline">
                {bap.pihak_kedua_nama || 'Handrian Putra A.'}
              </div>
            </div>

            <div className="space-y-1">
              <div className="font-bold text-slate-200">
                {bap.pihak_pertama_perusahaan || 'DINAS KESEHATAN KAB. MALANG'}
              </div>
              <div className="text-slate-400 text-xs">
                {bap.pihak_pertama_jabatan || 'Pengawas / Tim Teknis'}
              </div>
              <div className="h-16 flex items-center justify-center">
                <span className="text-[10px] text-slate-500 italic font-mono">
                  (Tanda Tangan)
                </span>
              </div>
              <div className="font-bold text-slate-100 underline">
                {bap.pihak_pertama_nama || 'Faisal Shodiq, SKM'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
