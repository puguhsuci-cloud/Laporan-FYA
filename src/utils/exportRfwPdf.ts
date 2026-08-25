import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { RequestForWork } from '../types';
import { storage } from './storage';

export function exportRfwPdf(rfw: RequestForWork) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 12;
  const contentWidth = pageWidth - marginX * 2; // 186mm
  const company = storage.getCompanySettings();

  let startY = 12;

  // 1. KOP SURAT
  if (company.kop_surat_image) {
    try {
      doc.addImage(company.kop_surat_image, 'JPEG', marginX, startY, contentWidth, 20, undefined, 'FAST');
      startY += 22;
    } catch {
      // Fallback
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(2, 132, 199);
      doc.text(company.nama_perusahaan || 'PT. FAIRA YUMN ATMAJAYA', 105, startY + 6, { align: 'center' });
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(71, 85, 105);
      doc.text(company.alamat || 'Jl. Raya Karangploso No. 88, Kab. Malang, Jawa Timur', 105, startY + 11, { align: 'center' });
      startY += 16;
    }
  } else {
    // Elegant Vector Kop Surat
    doc.setFillColor(2, 132, 199);
    doc.rect(marginX, startY, 14, 14, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.text('FYA', marginX + 7, startY + 9, { align: 'center' });

    doc.setTextColor(2, 132, 199);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(15);
    doc.text(company.nama_perusahaan || 'PT. FAIRA YUMN ATMAJAYA', marginX + 18, startY + 5);

    doc.setTextColor(15, 23, 42);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('GENERAL CONTRACTOR, SUPPLIER & ENGINEERING', marginX + 18, startY + 9);

    doc.setTextColor(71, 85, 105);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.text(`${company.alamat} | Telp: ${company.telepon}`, marginX + 18, startY + 13);

    startY += 16;
  }

  // Header Divider
  doc.setDrawColor(2, 132, 199);
  doc.setLineWidth(0.7);
  doc.line(marginX, startY, marginX + contentWidth, startY);
  startY += 4;

  // 2. DOCUMENT TITLE
  doc.setTextColor(0, 0, 0);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('REQUEST FOR WORK', 105, startY, { align: 'center' });
  startY += 4.5;
  doc.setFontSize(9);
  doc.text('(PERMOHONAN PENGAJUAN MEMULAI PEKERJAAN)', 105, startY, { align: 'center' });
  startY += 4;

  // 3. TOP CONTRACT INFO BOX (Full Width Table)
  autoTable(doc, {
    startY: startY,
    margin: { left: marginX },
    tableWidth: contentWidth,
    theme: 'grid',
    styles: {
      fontSize: 7,
      cellPadding: 1.2,
      textColor: [0, 0, 0],
      lineColor: [0, 0, 0],
      lineWidth: 0.2,
    },
    body: [
      [{ content: 'NAMA KONTRAK PEKERJAAN', styles: { fontStyle: 'bold', cellWidth: 52 } }, `: ${rfw.nama_kontrak || '-'}`],
      [{ content: 'NO. KONTRAK PELAKSANAAN', styles: { fontStyle: 'bold' } }, `: ${rfw.no_kontrak || '-'}`],
      [{ content: 'TGL. MULAI KONTRAK', styles: { fontStyle: 'bold' } }, `: ${rfw.tgl_mulai_kontrak || '-'}`],
      [{ content: 'MASA KONTRAK PELAKSANAAN', styles: { fontStyle: 'bold' } }, `: ${rfw.masa_kontrak || '-'}`],
      [{ content: 'LOKASI PEKERJAAN', styles: { fontStyle: 'bold' } }, `: ${rfw.lokasi_pekerjaan || '-'}`],
      [{ content: 'KONTRAKTOR PELAKSANA', styles: { fontStyle: 'bold' } }, `: ${rfw.kontraktor_pelaksana || 'PT. FAIRA YUMN ATMAJAYA'}`],
      [{ content: 'KONSULTAN PENGAWAS', styles: { fontStyle: 'bold' } }, `: ${rfw.konsultan_pengawas || '-'}`],
    ],
  });

  // 4. METADATA 2-COLUMN BOX
  const currentYAfterTop = (doc as any).lastAutoTable.finalY + 1.5;
  const halfWidth = (contentWidth - 2) / 2;

  // Left Meta
  autoTable(doc, {
    startY: currentYAfterTop,
    margin: { left: marginX },
    tableWidth: halfWidth,
    theme: 'grid',
    styles: { fontSize: 7, cellPadding: 1.2, textColor: [0, 0, 0], lineColor: [0, 0, 0], lineWidth: 0.2 },
    body: [
      [{ content: 'NO. REQUEST', styles: { fontStyle: 'bold', cellWidth: 28 } }, `: ${rfw.no_request || '-'}`],
      [{ content: 'TGL. REQUEST', styles: { fontStyle: 'bold' } }, `: ${rfw.tgl_request || '-'}`],
      [{ content: ' ', styles: { fontStyle: 'bold' } }, ` `],
    ],
  });

  // Right Meta
  autoTable(doc, {
    startY: currentYAfterTop,
    margin: { left: marginX + halfWidth + 2 },
    tableWidth: halfWidth,
    theme: 'grid',
    styles: { fontSize: 7, cellPadding: 1.2, textColor: [0, 0, 0], lineColor: [0, 0, 0], lineWidth: 0.2 },
    body: [
      [{ content: 'TGL. MULAI ITEM PEKERJAAN', styles: { fontStyle: 'bold', cellWidth: 42 } }, `: ${rfw.tgl_mulai_item || '-'}`],
      [{ content: 'ESTIMASI WAKTU PELAKS.', styles: { fontStyle: 'bold' } }, `: ${rfw.estimasi_waktu || '-'}`],
      [{ content: 'LOKASI PEKERJAAN', styles: { fontStyle: 'bold' } }, `: ${rfw.lokasi_item_pekerjaan || '-'}`],
    ],
  });

  // 5. ITEM PEKERJAAN TABLE
  const itemPekerjaanY = (doc as any).lastAutoTable.finalY + 2;
  const items = [...(rfw.items_pekerjaan || [])];
  while (items.length < 5) {
    items.push({ id: `emp-${items.length}`, no_mata_pembayaran: '', item_pekerjaan: '', volume: '', satuan: '' });
  }

  const itemsBody = items.map((it) => [
    it.no_mata_pembayaran || '',
    it.item_pekerjaan || '',
    it.volume || '',
    it.satuan || '',
  ]);

  autoTable(doc, {
    startY: itemPekerjaanY,
    margin: { left: marginX },
    tableWidth: contentWidth,
    theme: 'grid',
    styles: { fontSize: 7, cellPadding: 1.2, textColor: [0, 0, 0], lineColor: [0, 0, 0], lineWidth: 0.2 },
    head: [
      [
        { content: 'NO. MATA\nPEMBAYARAN', styles: { halign: 'center', fontStyle: 'bold', cellWidth: 26 } },
        { content: 'ITEM PEKERJAAN', styles: { halign: 'center', fontStyle: 'bold' } },
        { content: 'VOLUME', styles: { halign: 'center', fontStyle: 'bold', cellWidth: 20 } },
        { content: 'SATUAN', styles: { halign: 'center', fontStyle: 'bold', cellWidth: 18 } },
      ],
    ],
    headStyles: { fillColor: [230, 230, 230], textColor: [0, 0, 0] },
    body: itemsBody,
  });

  // 6. RESOURCE 3-COLUMN TABLE (Material, Peralatan, Tenaga Kerja)
  const resourceY = (doc as any).lastAutoTable.finalY + 2;
  const colW = contentWidth / 3;

  // Prepare equal length rows
  const maxRows = Math.max(
    rfw.materials?.length || 0,
    rfw.peralatan?.length || 0,
    rfw.tenaga_kerja?.length || 0,
    8
  );

  const materials = [...(rfw.materials || [])];
  while (materials.length < maxRows) {
    materials.push({ id: `m-${materials.length}`, material: '', volume: '', satuan: '' });
  }

  const peralatan = [...(rfw.peralatan || [])];
  while (peralatan.length < maxRows) {
    peralatan.push({ id: `p-${peralatan.length}`, peralatan: '', jumlah: '', satuan: '' });
  }

  const tenagaKerja = [...(rfw.tenaga_kerja || [])];
  while (tenagaKerja.length < maxRows) {
    tenagaKerja.push({ id: `t-${tenagaKerja.length}`, tenaga_kerja: '', jumlah: '', satuan: '' });
  }

  const resourceCombinedBody = [];
  for (let i = 0; i < maxRows; i++) {
    resourceCombinedBody.push([
      materials[i]?.material || '',
      materials[i]?.volume || '',
      materials[i]?.satuan || '',
      peralatan[i]?.peralatan || '',
      peralatan[i]?.jumlah || '',
      peralatan[i]?.satuan || '',
      tenagaKerja[i]?.tenaga_kerja || '',
      tenagaKerja[i]?.jumlah || '',
      tenagaKerja[i]?.satuan || '',
    ]);
  }

  autoTable(doc, {
    startY: resourceY,
    margin: { left: marginX },
    tableWidth: contentWidth,
    theme: 'grid',
    styles: { fontSize: 6.5, cellPadding: 1, textColor: [0, 0, 0], lineColor: [0, 0, 0], lineWidth: 0.2 },
    head: [
      [
        { content: 'MATERIAL YG DIGUNAKAN', styles: { halign: 'center', fontStyle: 'bold', cellWidth: 38 } },
        { content: 'VOLUME', styles: { halign: 'center', fontStyle: 'bold', cellWidth: 14 } },
        { content: 'SAT.', styles: { halign: 'center', fontStyle: 'bold', cellWidth: 10 } },
        { content: 'PERALATAN', styles: { halign: 'center', fontStyle: 'bold', cellWidth: 38 } },
        { content: 'JUMLAH', styles: { halign: 'center', fontStyle: 'bold', cellWidth: 14 } },
        { content: 'SAT.', styles: { halign: 'center', fontStyle: 'bold', cellWidth: 10 } },
        { content: 'TENAGA KERJA', styles: { halign: 'center', fontStyle: 'bold', cellWidth: 38 } },
        { content: 'JUMLAH', styles: { halign: 'center', fontStyle: 'bold', cellWidth: 14 } },
        { content: 'SAT.', styles: { halign: 'center', fontStyle: 'bold', cellWidth: 10 } },
      ],
    ],
    headStyles: { fillColor: [230, 230, 230], textColor: [0, 0, 0] },
    body: resourceCombinedBody,
  });

  // 7. BOTTOM SIDE-BY-SIDE: KETERANGAN MATERIAL & DOKUMEN PENDUKUNG
  const bottomBoxY = (doc as any).lastAutoTable.finalY + 2;
  const leftBoxW = 95;
  const rightBoxW = contentWidth - leftBoxW - 2;

  // Left: Keterangan Material
  autoTable(doc, {
    startY: bottomBoxY,
    margin: { left: marginX },
    tableWidth: leftBoxW,
    theme: 'grid',
    styles: { fontSize: 6.5, cellPadding: 1.2, textColor: [0, 0, 0], lineColor: [0, 0, 0], lineWidth: 0.2 },
    head: [
      [{ content: 'KETERANGAN MATERIAL', colSpan: 2, styles: { halign: 'center', fontStyle: 'bold', fillColor: [230, 230, 230] } }],
    ],
    body: [
      [{ content: 'SUMBER MATERIAL', styles: { fontStyle: 'bold', cellWidth: 30 } }, `: ${rfw.keterangan_material?.sumber_material || '-'}`],
      [{ content: 'POSISI MATERIAL', styles: { fontStyle: 'bold' } }, `: ${rfw.keterangan_material?.posisi_material || '-'}`],
      [{ content: 'KONDISI MATERIAL', styles: { fontStyle: 'bold' } }, `: ${rfw.keterangan_material?.kondisi_material || '-'}`],
    ],
  });

  // Right: Dokumen Pendukung
  const dp = rfw.dokumen_pendukung || { gambar_rencana: true, gambar_kerja: true, dokumen_lain: false };
  autoTable(doc, {
    startY: bottomBoxY,
    margin: { left: marginX + leftBoxW + 2 },
    tableWidth: rightBoxW,
    theme: 'grid',
    styles: { fontSize: 6.5, cellPadding: 1.2, textColor: [0, 0, 0], lineColor: [0, 0, 0], lineWidth: 0.2 },
    head: [
      [{ content: 'KETERANGAN KELENGKAPAN DOKUMEN PENDUKUNG )*', colSpan: 3, styles: { halign: 'center', fontStyle: 'bold', fillColor: [230, 230, 230] } }],
    ],
    body: [
      ['GAMBAR RENCANA', dp.gambar_rencana ? '[ V ] ADA' : '[   ] ADA', !dp.gambar_rencana ? '[ V ] TIDAK' : '[   ] TIDAK'],
      ['GAMBAR KERJA / SHOP DRAWING', dp.gambar_kerja ? '[ V ] ADA' : '[   ] ADA', !dp.gambar_kerja ? '[ V ] TIDAK' : '[   ] TIDAK'],
      [
        'DOKUMEN PENDUKUNG LAIN' + (dp.keterangan_dokumen_lain ? `\n(Ket: ${dp.keterangan_dokumen_lain})` : ''),
        dp.dokumen_lain ? '[ V ] ADA' : '[   ] ADA',
        !dp.dokumen_lain ? '[ V ] TIDAK' : '[   ] TIDAK',
      ],
    ],
  });

  // 8. CATATAN
  const catatanY = Math.max((doc as any).lastAutoTable.finalY, bottomBoxY + 20) + 1.5;
  autoTable(doc, {
    startY: catatanY,
    margin: { left: marginX },
    tableWidth: contentWidth,
    theme: 'grid',
    styles: { fontSize: 6, cellPadding: 1, textColor: [0, 0, 0], lineColor: [0, 0, 0], lineWidth: 0.2 },
    body: [
      [
        { content: 'CATATAN', styles: { fontStyle: 'bold', halign: 'center', cellWidth: 20 } },
        {
          content:
            '1. Pada bagian bertanda ")*", contreng untuk jawaban yang dipilih;\n' +
            '2. Request for Work (RFW) ini dibuat oleh Kontraktor Pelaksana SEBELUM item pekerjaan dimaksud dikerjakan;\n' +
            '3. Request for Work (RFW) ini disetujui berdasarkan keterangan yang diberikan diatas. Bila kemudian terjadi perubahan pada saat pelaksanaan dilapangan selain dari yang disampaikan dalam formulir ini, maka Pengguna Jasa dan/atau Konsultan Pengawas berhak menolak menerima hasil pekerjaan tersebut;\n' +
            '4. Setiap pengajuan Request for Work ini, HARUS disertai dengan SHOP DRAWING sebagai lampiran formulir ini.',
          styles: { fontStyle: 'italic' },
        },
      ],
    ],
  });

  // 9. SIGNATURES (3 PARTIES)
  let signY = (doc as any).lastAutoTable.finalY + 4;
  if (signY > 260) {
    signY = 250;
  }

  const signColWidth = contentWidth / 3;
  const signers = rfw.signers || {
    kontraktor_nama: 'Handrian Putra A.',
    kontraktor_jabatan: 'SITE MANAGER',
    konsultan_nama: 'Dedi Murdianto',
    konsultan_jabatan: 'CHIEF INSPECTOR',
    ppk_nama: 'Faisal Shodiq, SKM',
    ppk_nip: 'NIP. 198104302010011020',
    ppk_jabatan: 'PEJABAT PEMBUAT KOMITMEN (PPK)',
  };

  // Titles
  doc.setFontSize(7);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(0, 0, 0);

  const c1 = marginX + signColWidth * 0.5;
  const c2 = marginX + signColWidth * 1.5;
  const c3 = marginX + signColWidth * 2.5;

  doc.text('DIBUAT OLEH:', c1, signY, { align: 'center' });
  doc.text('KONTRAKTOR PELAKSANA', c1, signY + 3.5, { align: 'center' });

  doc.text('DIPERIKSA / DISETUJUI OLEH:', c2, signY, { align: 'center' });
  doc.text('KONSULTAN SUPERVISI', c2, signY + 3.5, { align: 'center' });

  doc.text('DIKETAHUI / DISETUJUI OLEH:', c3, signY, { align: 'center' });
  doc.text('PEJABAT PEMBUAT KOMITMEN (PPK)', c3, signY + 3.5, { align: 'center' });

  const nameY = signY + 20;

  // Signature 1
  doc.text(`( ${signers.kontraktor_nama || '........................................'} )`, c1, nameY, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.text(signers.kontraktor_jabatan || 'SITE MANAGER', c1, nameY + 3.5, { align: 'center' });

  // Signature 2
  doc.setFont('helvetica', 'bold');
  doc.text(`( ${signers.konsultan_nama || '........................................'} )`, c2, nameY, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.text(signers.konsultan_jabatan || 'CHIEF INSPECTOR', c2, nameY + 3.5, { align: 'center' });

  // Signature 3
  doc.setFont('helvetica', 'bold');
  doc.text(`( ${signers.ppk_nama || '........................................'} )`, c3, nameY, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.text(signers.ppk_nip ? `${signers.ppk_nip}` : 'NIP. ........................................', c3, nameY + 3.5, { align: 'center' });

  // 10. DOCUMENT FOOTER WITH OFFICIAL PT. FAIRA YUMN ATMAJAYA ADDRESS
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.4);
  doc.line(marginX, 287, marginX + contentWidth, 287);

  doc.setFontSize(6.5);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.text(`${company.nama_perusahaan} | General Contractor & Supplier`, marginX, 290.5);
  doc.setFont('helvetica', 'normal');
  doc.text(`Kantor: ${company.alamat} | Telp: ${company.telepon} | Email: ${company.email}`, marginX, 293.5);

  const safeFilename = `Request_For_Work_No_${(rfw.no_request || '001').replace(/[^a-z0-9]/gi, '_')}.pdf`;
  doc.save(safeFilename);
}
