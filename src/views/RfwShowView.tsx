import React, { useState } from 'react';
import {
  ArrowLeft,
  Printer,
  Edit2,
  FileText,
  CheckCircle2,
  Share2,
  Building,
  Upload,
  Paperclip,
} from 'lucide-react';
import { RequestForWork } from '../types';
import { storage } from '../utils/storage';
import { exportRfwPdf } from '../utils/exportRfwPdf';
import { exportRfwDocx } from '../utils/exportRfwDocx';
import { KopSuratHeader } from '../components/KopSuratHeader';
import { DocumentFooter } from '../components/DocumentFooter';
import { PdfAttachmentListCard } from '../components/PdfAttachmentListCard';

interface RfwShowViewProps {
  rfw: RequestForWork;
  navigate: (route: string, id?: string) => void;
}

export const RfwShowView: React.FC<RfwShowViewProps> = ({ rfw, navigate }) => {
  const currentUser = storage.getUser();
  const isViewerOnly = currentUser?.role === 'instansi' || currentUser?.role === 'konsultan';
  const [viewMode, setViewMode] = useState<'paper' | 'dashboard'>('paper');
  const [, setForceRefresh] = useState(0);

  const handlePrint = () => {
    window.print();
  };

  const signers = rfw.signers || {
    kontraktor_nama: 'Handrian Putra A.',
    kontraktor_jabatan: 'SITE MANAGER',
    konsultan_nama: 'Dedi Murdianto',
    konsultan_jabatan: 'CHIEF INSPECTOR',
    ppk_nama: 'Faisal Shodiq, SKM',
    ppk_nip: '198104302010011020',
    ppk_jabatan: 'PEJABAT PEMBUAT KOMITMEN (PPK)',
  };

  // Ensure 6-8 rows for item pekerjaan
  const displayItems = [...(rfw.items_pekerjaan || [])];
  while (displayItems.length < 6) {
    displayItems.push({
      id: `empty-it-${displayItems.length}`,
      no_mata_pembayaran: '',
      item_pekerjaan: '',
      volume: '',
      satuan: '',
    });
  }

  // Ensure equal rows for 3-column resource table
  const maxResourceRows = Math.max(
    rfw.materials?.length || 0,
    rfw.peralatan?.length || 0,
    rfw.tenaga_kerja?.length || 0,
    8
  );

  const displayMaterials = [...(rfw.materials || [])];
  while (displayMaterials.length < maxResourceRows) {
    displayMaterials.push({ id: `m-${displayMaterials.length}`, material: '', volume: '', satuan: '' });
  }

  const displayPeralatan = [...(rfw.peralatan || [])];
  while (displayPeralatan.length < maxResourceRows) {
    displayPeralatan.push({ id: `p-${displayPeralatan.length}`, peralatan: '', jumlah: '', satuan: '' });
  }

  const defaultStandardTenaga = [
    'SITE MANAGER',
    'PELAKSANA LAPANGAN',
    'SUPERVISOR PELAKS. K3',
    'KEPALA TUKANG',
    'MANDOR',
    'TUKANG AHLI',
    'PEKERJA / KENET',
  ];

  const displayTenaga = [...(rfw.tenaga_kerja || [])];
  while (displayTenaga.length < maxResourceRows) {
    const idx = displayTenaga.length;
    displayTenaga.push({
      id: `t-${idx}`,
      tenaga_kerja: defaultStandardTenaga[idx] || '',
      jumlah: '',
      satuan: 'Org.',
    });
  }

  const dp = rfw.dokumen_pendukung || {
    gambar_rencana: true,
    gambar_kerja: true,
    dokumen_lain: false,
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111827] p-3 rounded-xl border border-slate-800 shadow-md print:hidden">
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(isViewerOnly ? 'dashboard' : 'rfw.index')}
            className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-300 hover:text-white bg-slate-900 hover:bg-slate-800 border border-slate-700/80 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isViewerOnly ? 'KEMBALI KE DASHBOARD' : 'RIWAYAT RFW'}</span>
          </button>

          <div className="flex items-center bg-slate-900 p-0.5 rounded-lg border border-slate-800 text-xs font-mono">
            <button
              onClick={() => setViewMode('paper')}
              className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                viewMode === 'paper'
                  ? 'bg-sky-600 text-white font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Format Dokumen Resmi (Sesuai Form RFW)
            </button>
            <button
              onClick={() => setViewMode('dashboard')}
              className={`px-3 py-1 rounded-md transition-all cursor-pointer ${
                viewMode === 'dashboard'
                  ? 'bg-sky-600 text-white font-bold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Data Card View
            </button>
          </div>

          {rfw.lampiran_dokumen && rfw.lampiran_dokumen.length > 0 && (
            <span className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-rose-500/15 border border-rose-500/30 text-rose-300 text-[11px] font-mono font-semibold">
              <Paperclip className="w-3.5 h-3.5" />
              <span>{rfw.lampiran_dokumen.length} Lampiran PDF</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {!isViewerOnly && (
            <button
              onClick={() => navigate('rfw.edit', rfw.id)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-mono font-bold transition-all cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5" />
              <span>EDIT FORM</span>
            </button>
          )}

          <button
            onClick={() => exportRfwDocx(rfw)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-500/20 hover:bg-blue-500/30 text-blue-300 border border-blue-500/30 text-xs font-mono font-bold transition-all cursor-pointer"
          >
            <span className="font-black text-xs font-mono">W</span>
            <span>WORD DOCX</span>
          </button>

          <button
            onClick={() => exportRfwPdf(rfw)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30 text-xs font-mono font-bold transition-all cursor-pointer"
          >
            <span className="font-black text-xs font-mono">PDF</span>
            <span>DOWNLOAD PDF</span>
          </button>

          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold transition-all cursor-pointer shadow-md shadow-sky-950"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>CETAK / PRINT A4</span>
          </button>
        </div>
      </div>

      {/* VIEW MODE 1: OFFICIAL PAPER LAYOUT (Exact match to uploaded photo!) */}
      {viewMode === 'paper' ? (
        <div className="bg-white rounded-xl border border-slate-400 shadow-2xl p-6 sm:p-8 font-sans text-[10px] leading-tight text-slate-900 print:shadow-none print:border-none print:p-0 print:m-0 print:rounded-none">
          {/* 1. KOP SURAT (Custom Uploaded JPG or Standard Vector) */}
          <KopSuratHeader onKopUpdated={() => setForceRefresh((c) => c + 1)} />

          {/* 2. DOCUMENT TITLE */}
          <div className="text-center my-2">
            <h2 className="text-sm sm:text-base font-extrabold uppercase tracking-wide text-black">
              REQUEST FOR WORK
            </h2>
            <p className="text-[11px] font-bold text-black">
              (PERMOHONAN PENGAJUAN MEMULAI PEKERJAAN)
            </p>
          </div>

          {/* 3. TOP CONTRACT INFO BOX */}
          <div className="border border-black mb-2 overflow-hidden">
            <table className="w-full text-[10px] border-collapse">
              <tbody>
                <tr className="border-b border-black">
                  <td className="w-56 font-bold px-2 py-1 bg-slate-50 border-r border-black">
                    NAMA KONTRAK PEKERJAAN
                  </td>
                  <td className="px-2 py-1 font-semibold text-slate-900">
                    {rfw.nama_kontrak || '-'}
                  </td>
                </tr>
                <tr className="border-b border-black">
                  <td className="font-bold px-2 py-1 bg-slate-50 border-r border-black">
                    NO. KONTRAK PELAKSANAAN
                  </td>
                  <td className="px-2 py-1 font-mono text-slate-900">
                    {rfw.no_kontrak || '-'}
                  </td>
                </tr>
                <tr className="border-b border-black">
                  <td className="font-bold px-2 py-1 bg-slate-50 border-r border-black">
                    TGL. MULAI KONTRAK
                  </td>
                  <td className="px-2 py-1 text-slate-900">
                    {rfw.tgl_mulai_kontrak || '-'}
                  </td>
                </tr>
                <tr className="border-b border-black">
                  <td className="font-bold px-2 py-1 bg-slate-50 border-r border-black">
                    MASA KONTRAK PELAKSANAAN
                  </td>
                  <td className="px-2 py-1 text-slate-900">
                    {rfw.masa_kontrak || '-'}
                  </td>
                </tr>
                <tr className="border-b border-black">
                  <td className="font-bold px-2 py-1 bg-slate-50 border-r border-black">
                    LOKASI PEKERJAAN
                  </td>
                  <td className="px-2 py-1 text-slate-900">
                    {rfw.lokasi_pekerjaan || '-'}
                  </td>
                </tr>
                <tr className="border-b border-black">
                  <td className="font-bold px-2 py-1 bg-slate-50 border-r border-black">
                    KONTRAKTOR PELAKSANA
                  </td>
                  <td className="px-2 py-1 font-bold text-sky-800">
                    {rfw.kontraktor_pelaksana || 'PT. FAIRA YUMN ATMAJAYA'}
                  </td>
                </tr>
                <tr>
                  <td className="font-bold px-2 py-1 bg-slate-50 border-r border-black">
                    KONSULTAN PENGAWAS
                  </td>
                  <td className="px-2 py-1 font-semibold text-slate-900">
                    {rfw.konsultan_pengawas || '-'}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* 4. TWO-COLUMN METADATA BOX */}
          <div className="grid grid-cols-12 border border-black mb-2 text-[10px]">
            {/* Left Col */}
            <div className="col-span-5 border-r border-black">
              <table className="w-full">
                <tbody>
                  <tr className="border-b border-black">
                    <td className="w-28 font-bold px-2 py-1 bg-slate-50 border-r border-black">
                      NO. REQUEST
                    </td>
                    <td className="px-2 py-1 font-mono font-bold text-slate-900">
                      {rfw.no_request || '-'}
                    </td>
                  </tr>
                  <tr className="border-b border-black">
                    <td className="font-bold px-2 py-1 bg-slate-50 border-r border-black">
                      TGL. REQUEST
                    </td>
                    <td className="px-2 py-1 text-slate-900">
                      {rfw.tgl_request || '-'}
                    </td>
                  </tr>
                  <tr>
                    <td className="px-2 py-1 bg-slate-50 border-r border-black">&nbsp;</td>
                    <td className="px-2 py-1">&nbsp;</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Right Col */}
            <div className="col-span-7">
              <table className="w-full">
                <tbody>
                  <tr className="border-b border-black">
                    <td className="w-44 font-bold px-2 py-1 bg-slate-50 border-r border-black">
                      TGL. MULAI ITEM PEKERJAAN
                    </td>
                    <td className="px-2 py-1 text-slate-900 font-semibold">
                      {rfw.tgl_mulai_item || '-'}
                    </td>
                  </tr>
                  <tr className="border-b border-black">
                    <td className="font-bold px-2 py-1 bg-slate-50 border-r border-black">
                      ESTIMASI WAKTU PELAKS.
                    </td>
                    <td className="px-2 py-1 text-slate-900">
                      {rfw.estimasi_waktu || '-'}
                    </td>
                  </tr>
                  <tr>
                    <td className="font-bold px-2 py-1 bg-slate-50 border-r border-black">
                      LOKASI PEKERJAAN
                    </td>
                    <td className="px-2 py-1 text-slate-900">
                      {rfw.lokasi_item_pekerjaan || '-'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 5. ITEM PEKERJAAN TABLE */}
          <div className="border border-black mb-2">
            <table className="w-full text-[10px] border-collapse">
              <thead>
                <tr className="bg-slate-200 border-b border-black text-center font-bold text-black">
                  <th className="border-r border-black w-36 py-1 px-1">
                    NO. MATA PEMBAYARAN
                  </th>
                  <th className="border-r border-black py-1 px-2">ITEM PEKERJAAN</th>
                  <th className="border-r border-black w-24 py-1">VOLUME</th>
                  <th className="w-20 py-1">SATUAN</th>
                </tr>
              </thead>
              <tbody>
                {displayItems.map((item, idx) => (
                  <tr key={idx} className="border-b border-black last:border-b-0 h-5">
                    <td className="border-r border-black text-center font-mono px-1">
                      {item.no_mata_pembayaran}
                    </td>
                    <td className="border-r border-black px-2 font-medium">
                      {item.item_pekerjaan}
                    </td>
                    <td className="border-r border-black text-center font-mono font-medium">
                      {item.volume}
                    </td>
                    <td className="text-center font-mono">{item.satuan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 6. RESOURCE 3-COLUMN TABLE (Material, Peralatan, Tenaga Kerja) */}
          <div className="border border-black mb-2">
            <table className="w-full text-[9.5px] border-collapse">
              <thead>
                <tr className="bg-slate-200 border-b border-black text-center font-bold text-black">
                  {/* Col 1: Material */}
                  <th className="border-r border-black py-1 px-1 w-[20%]">
                    MATERIAL YG DIGUNAKAN
                  </th>
                  <th className="border-r border-black py-1 w-[7%]">VOLUME</th>
                  <th className="border-r border-black py-1 w-[6%]">SAT.</th>

                  {/* Col 2: Peralatan */}
                  <th className="border-r border-black py-1 px-1 w-[20%]">
                    PERALATAN
                  </th>
                  <th className="border-r border-black py-1 w-[7%]">JUMLAH</th>
                  <th className="border-r border-black py-1 w-[6%]">SAT.</th>

                  {/* Col 3: Tenaga Kerja */}
                  <th className="border-r border-black py-1 px-1 w-[21%]">
                    TENAGA KERJA
                  </th>
                  <th className="border-r border-black py-1 w-[7%]">JUMLAH</th>
                  <th className="py-1 w-[6%]">SAT.</th>
                </tr>
              </thead>
              <tbody>
                {Array.from({ length: maxResourceRows }).map((_, idx) => (
                  <tr key={idx} className="border-b border-black last:border-b-0 h-4.5">
                    {/* Material */}
                    <td className="border-r border-black px-1.5 font-medium truncate">
                      {displayMaterials[idx]?.material}
                    </td>
                    <td className="border-r border-black text-center font-mono">
                      {displayMaterials[idx]?.volume}
                    </td>
                    <td className="border-r border-black text-center font-mono">
                      {displayMaterials[idx]?.satuan}
                    </td>

                    {/* Peralatan */}
                    <td className="border-r border-black px-1.5 font-medium truncate">
                      {displayPeralatan[idx]?.peralatan}
                    </td>
                    <td className="border-r border-black text-center font-mono">
                      {displayPeralatan[idx]?.jumlah}
                    </td>
                    <td className="border-r border-black text-center font-mono">
                      {displayPeralatan[idx]?.satuan || (displayPeralatan[idx]?.peralatan ? 'Unit' : '')}
                    </td>

                    {/* Tenaga Kerja */}
                    <td className="border-r border-black px-1.5 font-semibold text-slate-900 truncate">
                      {displayTenaga[idx]?.tenaga_kerja}
                    </td>
                    <td className="border-r border-black text-center font-mono font-bold">
                      {displayTenaga[idx]?.jumlah}
                    </td>
                    <td className="text-center font-mono">
                      {displayTenaga[idx]?.satuan || (displayTenaga[idx]?.tenaga_kerja ? 'Org.' : '')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* 7. BOTTOM SIDE-BY-SIDE: KETERANGAN MATERIAL & DOKUMEN PENDUKUNG */}
          <div className="grid grid-cols-12 gap-2 mb-2">
            {/* Left Box: Keterangan Material */}
            <div className="col-span-6 border border-black">
              <div className="bg-slate-200 font-bold px-2 py-1 border-b border-black text-center text-[10px]">
                KETERANGAN MATERIAL
              </div>
              <table className="w-full text-[9.5px]">
                <tbody>
                  <tr className="border-b border-black">
                    <td className="w-32 font-bold px-2 py-1 bg-slate-50 border-r border-black">
                      SUMBER MATERIAL
                    </td>
                    <td className="px-2 py-1 text-slate-900 font-medium">
                      {rfw.keterangan_material?.sumber_material || '-'}
                    </td>
                  </tr>
                  <tr className="border-b border-black">
                    <td className="font-bold px-2 py-1 bg-slate-50 border-r border-black">
                      POSISI MATERIAL
                    </td>
                    <td className="px-2 py-1 text-slate-900">
                      {rfw.keterangan_material?.posisi_material || '-'}
                    </td>
                  </tr>
                  <tr>
                    <td className="font-bold px-2 py-1 bg-slate-50 border-r border-black">
                      KONDISI MATERIAL
                    </td>
                    <td className="px-2 py-1 text-slate-900 font-medium">
                      {rfw.keterangan_material?.kondisi_material || '-'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {/* Right Box: Keterangan Kelengkapan Dokumen Pendukung */}
            <div className="col-span-6 border border-black">
              <div className="bg-slate-200 font-bold px-2 py-1 border-b border-black text-center text-[10px]">
                KETERANGAN KELENGKAPAN DOKUMEN PENDUKUNG )*
              </div>
              <table className="w-full text-[9.5px]">
                <tbody>
                  <tr className="border-b border-black">
                    <td className="px-2 py-1 font-semibold border-r border-black">
                      GAMBAR RENCANA
                    </td>
                    <td className="w-20 px-2 py-1 text-center border-r border-black">
                      <span className="inline-flex items-center gap-1 font-bold">
                        <span className={`w-3.5 h-3.5 border border-black inline-flex items-center justify-center text-[9px] font-bold ${dp.gambar_rencana ? 'bg-black text-white' : ''}`}>
                          {dp.gambar_rencana ? '✓' : ''}
                        </span>
                        ADA
                      </span>
                    </td>
                    <td className="w-20 px-2 py-1 text-center">
                      <span className="inline-flex items-center gap-1 font-bold text-slate-700">
                        <span className={`w-3.5 h-3.5 border border-black inline-flex items-center justify-center text-[9px] font-bold ${!dp.gambar_rencana ? 'bg-black text-white' : ''}`}>
                          {!dp.gambar_rencana ? '✓' : ''}
                        </span>
                        TIDAK
                      </span>
                    </td>
                  </tr>
                  <tr className="border-b border-black">
                    <td className="px-2 py-1 font-semibold border-r border-black">
                      GAMBAR KERJA / SHOP DRAWING
                    </td>
                    <td className="px-2 py-1 text-center border-r border-black">
                      <span className="inline-flex items-center gap-1 font-bold">
                        <span className={`w-3.5 h-3.5 border border-black inline-flex items-center justify-center text-[9px] font-bold ${dp.gambar_kerja ? 'bg-black text-white' : ''}`}>
                          {dp.gambar_kerja ? '✓' : ''}
                        </span>
                        ADA
                      </span>
                    </td>
                    <td className="px-2 py-1 text-center">
                      <span className="inline-flex items-center gap-1 font-bold text-slate-700">
                        <span className={`w-3.5 h-3.5 border border-black inline-flex items-center justify-center text-[9px] font-bold ${!dp.gambar_kerja ? 'bg-black text-white' : ''}`}>
                          {!dp.gambar_kerja ? '✓' : ''}
                        </span>
                        TIDAK
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-2 py-1 font-semibold border-r border-black">
                      <div>DOKUMEN PENDUKUNG LAIN</div>
                      {dp.keterangan_dokumen_lain && (
                        <div className="text-[8.5px] font-normal text-slate-700 italic mt-0.5">
                          Ket: {dp.keterangan_dokumen_lain}
                        </div>
                      )}
                    </td>
                    <td className="px-2 py-1 text-center border-r border-black">
                      <span className="inline-flex items-center gap-1 font-bold">
                        <span className={`w-3.5 h-3.5 border border-black inline-flex items-center justify-center text-[9px] font-bold ${dp.dokumen_lain ? 'bg-black text-white' : ''}`}>
                          {dp.dokumen_lain ? '✓' : ''}
                        </span>
                        ADA
                      </span>
                    </td>
                    <td className="px-2 py-1 text-center">
                      <span className="inline-flex items-center gap-1 font-bold text-slate-700">
                        <span className={`w-3.5 h-3.5 border border-black inline-flex items-center justify-center text-[9px] font-bold ${!dp.dokumen_lain ? 'bg-black text-white' : ''}`}>
                          {!dp.dokumen_lain ? '✓' : ''}
                        </span>
                        TIDAK
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* 8. CATATAN */}
          <div className="border border-black p-2 mb-3 bg-slate-50/50">
            <div className="grid grid-cols-12 gap-2 text-[9px]">
              <div className="col-span-2 font-bold text-center border-r border-slate-400 flex items-center justify-center">
                CATATAN
              </div>
              <div className="col-span-10 space-y-0.5 text-slate-800 leading-tight">
                <p>1. Pada bagian bertanda &quot;)*&quot;, contreng untuk jawaban yang dipilih;</p>
                <p>2. Request for Work (RFW) ini dibuat oleh Kontraktor Pelaksana SEBELUM item pekerjaan dimaksud dikerjakan;</p>
                <p>3. Request for Work (RFW) ini disetujui berdasarkan keterangan yang diberikan diatas. Bila kemudian terjadi perubahan pada saat pelaksanaan dilapangan selain dari yang disampaikan dalam formulir ini, maka Pengguna Jasa dan/atau Konsultan Pengawas berhak menolak menerima hasil pekerjaan tersebut;</p>
                <p>4. Setiap pengajuan Request for Work ini, HARUS disertai dengan SHOP DRAWING sebagai lampiran formulir ini.</p>
              </div>
            </div>
          </div>

          {/* 9. SIGNATURES (3 PARTIES) */}
          <div className="grid grid-cols-3 gap-2 text-center text-[9.5px] pt-1">
            {/* Party 1: Kontraktor */}
            <div className="flex flex-col justify-between h-28">
              <div>
                <p className="font-bold">DIBUAT OLEH:</p>
                <p className="font-extrabold uppercase">{signers.diajukan_instansi || 'KONTRAKTOR PELAKSANA'}</p>
              </div>
              <div className="space-y-0.5">
                <p className="font-bold underline text-[10px]">
                  ( {signers.diajukan_nama || signers.kontraktor_nama || 'Handrian Putra A.'} )
                </p>
                <p className="font-semibold text-slate-700 uppercase">
                  {signers.diajukan_subjabatan || signers.diajukan_jabatan || signers.kontraktor_jabatan || 'SITE MANAGER'}
                </p>
              </div>
            </div>

            {/* Party 2: Konsultan */}
            <div className="flex flex-col justify-between h-28">
              <div>
                <p className="font-bold">DIPERIKSA / DISETUJUI OLEH:</p>
                <p className="font-extrabold uppercase">{signers.diperiksa_instansi || 'KONSULTAN SUPERVISI'}</p>
              </div>
              <div className="space-y-0.5">
                <p className="font-bold underline text-[10px]">
                  ( {signers.diperiksa_nama || signers.konsultan_nama || 'Dedi Murdianto'} )
                </p>
                <p className="font-semibold text-slate-700 uppercase">
                  {signers.diperiksa_subjabatan || signers.diperiksa_jabatan || signers.konsultan_jabatan || 'CHIEF INSPECTOR'}
                </p>
              </div>
            </div>

            {/* Party 3: PPK */}
            <div className="flex flex-col justify-between h-28">
              <div>
                <p className="font-bold">DIKETAHUI / DISETUJUI OLEH:</p>
                <p className="font-extrabold uppercase">{signers.menyetujui_jabatan || 'PEJABAT PEMBUAT KOMITMEN (PPK)'}</p>
              </div>
              <div className="space-y-0.5">
                <p className="font-bold underline text-[10px]">
                  ( {signers.menyetujui_nama || signers.ppk_nama || 'Faisal Shodiq, SKM'} )
                </p>
                <p className="font-mono text-[9px] text-slate-700">
                  {signers.menyetujui_nip || signers.ppk_nip ? `${signers.menyetujui_nip || signers.ppk_nip}` : 'NIP. 198104302010011020'}
                </p>
              </div>
            </div>
          </div>

          {/* 10. DOCUMENT FOOTER (PT. FAIRA YUMN ATMAJAYA ADDRESS) */}
          <DocumentFooter />

          {/* 11. LAMPIRAN DOKUMEN PDF (Embedded in Paper View) */}
          {rfw.lampiran_dokumen && rfw.lampiran_dokumen.length > 0 && (
            <div className="print:hidden">
              <PdfAttachmentListCard
                attachments={rfw.lampiran_dokumen}
                isPaperView={true}
                title="DOKUMEN LAMPIRAN PENDUKUNG (PDF)"
                subtitle="Berkas Shop Drawing, JMF, & Sertifikat Uji yang Terlampir pada Form RFW ini"
              />
            </div>
          )}
        </div>
      ) : (
        /* VIEW MODE 2: HIGH-DENSITY DATA CARDS */
        <div className="space-y-4 font-sans text-xs">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 text-slate-200">
            <div className="flex justify-between items-start">
              <div>
                <span className="text-sky-400 font-mono font-bold text-xs uppercase block">
                  NO. REQUEST: {rfw.no_request}
                </span>
                <h2 className="text-base font-bold text-white mt-1">
                  {rfw.nama_kontrak}
                </h2>
                <p className="text-slate-400 text-xs">
                  Kontrak: {rfw.no_kontrak} | Mulai: {rfw.tgl_mulai_item} ({rfw.estimasi_waktu})
                </p>
              </div>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 font-mono font-bold rounded-lg border border-emerald-500/30">
                STATUS DISETUJUI
              </span>
            </div>
          </div>

          {/* Lampiran Dokumen PDF in Dashboard View */}
          {rfw.lampiran_dokumen && rfw.lampiran_dokumen.length > 0 && (
            <PdfAttachmentListCard
              attachments={rfw.lampiran_dokumen}
              isPaperView={false}
              title="Lampiran Dokumen PDF Terlampir"
              subtitle="Berkas Shop Drawing, JMF, & Hasil Uji Laboratorium"
            />
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
              <h3 className="font-mono font-bold text-sky-400 text-xs uppercase">
                Item Pekerjaan ({rfw.items_pekerjaan?.length || 0})
              </h3>
              <div className="space-y-1.5">
                {rfw.items_pekerjaan?.map((it, i) => (
                  <div key={i} className="p-2 bg-slate-950/60 rounded border border-slate-800/80">
                    <p className="font-semibold text-slate-200 text-xs">{it.item_pekerjaan}</p>
                    <p className="text-slate-400 font-mono text-[11px]">{it.volume} {it.satuan} (Mata Pembayaran: {it.no_mata_pembayaran})</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
              <h3 className="font-mono font-bold text-amber-400 text-xs uppercase">
                Peralatan &amp; Material
              </h3>
              <div className="space-y-1.5">
                <p className="text-[11px] font-bold text-slate-400">Material:</p>
                {rfw.materials?.slice(0, 3).map((m, i) => (
                  <div key={i} className="text-[11px] text-slate-300 flex justify-between border-b border-slate-800 pb-1">
                    <span>{m.material}</span>
                    <span className="font-mono text-amber-300">{m.volume} {m.satuan}</span>
                  </div>
                ))}
                <p className="text-[11px] font-bold text-slate-400 pt-2">Alat:</p>
                {rfw.peralatan?.slice(0, 3).map((p, i) => (
                  <div key={i} className="text-[11px] text-slate-300 flex justify-between border-b border-slate-800 pb-1">
                    <span>{p.peralatan}</span>
                    <span className="font-mono text-amber-300">{p.jumlah} {p.satuan}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-2">
              <h3 className="font-mono font-bold text-emerald-400 text-xs uppercase">
                Tenaga Kerja ({rfw.tenaga_kerja?.length || 0})
              </h3>
              <div className="space-y-1">
                {rfw.tenaga_kerja?.map((t, i) => (
                  <div key={i} className="text-[11px] text-slate-300 flex justify-between py-0.5 border-b border-slate-800/60">
                    <span>{t.tenaga_kerja}</span>
                    <span className="font-mono font-bold text-emerald-400">{t.jumlah} {t.satuan}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
