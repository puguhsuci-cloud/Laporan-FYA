import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { LaporanHarian } from '../types';
import { storage } from './storage';
import { splitVolSat } from './volSatHelper';

export function exportLaporanHarianPdf(report: LaporanHarian) {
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
  const project =
    storage.getProjects().find((p) => p.id === report.project_id) ||
    storage.getProjects().find((p) => p.is_default) ||
    storage.getProjects()[0];

  // -------------------------------------------------------------
  // PAGE 1: HEADER + SECTIONS A, B, C, D, E, F
  // -------------------------------------------------------------

  let headerBottomY = 22;

  // Check if custom uploaded JPG kop surat is available
  if (company.kop_surat_image) {
    try {
      doc.addImage(company.kop_surat_image, 'JPEG', marginX, 10, contentWidth, 18, undefined, 'FAST');
      headerBottomY = 30;
    } catch {
      // Fallback
      doc.setTextColor(2, 132, 199);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.text(company.nama_perusahaan || 'PT. FAIRA YUMN ATMAJAYA', marginX, 15);
      headerBottomY = 22;
    }
  } else {
    // Blue circle logo symbol
    doc.setFillColor(14, 165, 233); // #0ea5e9
    doc.ellipse(marginX + 8, 14, 6, 8, 'F');
    doc.setFillColor(2, 132, 199); // #0284c7
    doc.ellipse(marginX + 13, 14, 5, 7, 'F');
    doc.setFillColor(3, 105, 161); // #0369a1
    doc.ellipse(marginX + 17, 14, 4, 6, 'F');

    // Company Name
    doc.setTextColor(2, 132, 199);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(17);
    doc.text(company.nama_perusahaan || 'PT. FAIRA YUMN ATMAJAYA', marginX + 24, 13);

    // Slogan / Tagline
    doc.setTextColor(51, 65, 85);
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(9);
    doc.text('GENERAL CONTRACTOR, SUPPLIER & ENGINEERING', marginX + 24, 17.5);
  }

  // Divider line
  doc.setDrawColor(2, 132, 199);
  doc.setLineWidth(0.8);
  doc.line(marginX, headerBottomY, marginX + contentWidth, headerBottomY);

  // Title: LAPORAN HARIAN
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text('LAPORAN HARIAN', 105, headerBottomY + 5, { align: 'center' });

  // Project Info 2 Columns Table
  const leftColWidth = 100;
  const rightColWidth = contentWidth - leftColWidth;

  const infoY = headerBottomY + 8;
  doc.setFontSize(7.5);
  doc.setTextColor(15, 23, 42);

  // Left Column
  doc.setFont('helvetica', 'bold');
  doc.text('NAMA PAKET', marginX, infoY);
  doc.text('No. KONTRAK', marginX, infoY + 3.8);
  doc.text('Tgl. KONTRAK', marginX, infoY + 7.6);
  doc.text('NILAI KONTRAK', marginX, infoY + 11.4);
  doc.text('PENYEDIA JASA', marginX, infoY + 15.2);

  doc.setFont('helvetica', 'normal');
  doc.text(`: ${report.nama_paket || '-'}`, marginX + 26, infoY);
  doc.text(`: ${report.no_kontrak || '-'}`, marginX + 26, infoY + 3.8);
  doc.text(`: ${report.tanggal_kontrak || '-'}`, marginX + 26, infoY + 7.6);
  doc.text(`: ${report.nilai_kontrak || '-'}`, marginX + 26, infoY + 11.4);
  doc.text(`: ${report.penyedia_jasa || 'PT. FAIRA YUMN ATMAJAYA'}`, marginX + 26, infoY + 15.2);

  // Right Column
  const rightX = marginX + leftColWidth + 2;
  doc.setFont('helvetica', 'bold');
  doc.text('KONSULTAN PENGAWAS', rightX, infoY);
  doc.text('No. Urut', rightX, infoY + 7.6);
  doc.text('Hari, Tanggal', rightX, infoY + 11.4);

  doc.setFont('helvetica', 'normal');
  doc.text(`: ${report.konsultan_pengawas || '-'}`, rightX + 38, infoY);
  doc.text(`: ${report.no_urut || '001'}`, rightX + 38, infoY + 7.6);
  doc.text(`: ${report.hari_tanggal || '-'}`, rightX + 38, infoY + 11.4);

  let currentY = infoY + 18.5;

  // -------------------------------------------------------------
  // A. PEKERJAAN & B. TIBA / MUTASI (Side by Side Tables)
  // Left: Section A (width: 90mm)
  // Right: Section B (width: 94mm)
  // -------------------------------------------------------------
  
  // Section A Data
  const pekerjaanRows = (report.pekerjaan && report.pekerjaan.length > 0
    ? report.pekerjaan
    : [{ no: 1, no_mata_pembayaran: '', jenis_pekerjaan: '', volume: '', satuan: '', vol_sat: '', lokasi: '' }]
  ).map((p, i) => {
    const vol = p.volume !== undefined ? p.volume : splitVolSat(p.vol_sat).volume;
    const sat = p.satuan !== undefined ? p.satuan : splitVolSat(p.vol_sat).satuan;
    return [
      p.no || i + 1,
      p.no_mata_pembayaran || '',
      p.jenis_pekerjaan || '',
      vol,
      sat,
      p.lokasi || '',
    ];
  });

  // Ensure minimum 11 rows for official paper look
  while (pekerjaanRows.length < 11) {
    pekerjaanRows.push([pekerjaanRows.length + 1, '', '', '', '', '']);
  }

  // Section B Data
  const mutasiRows = (report.mutasi_bahan && report.mutasi_bahan.length > 0
    ? report.mutasi_bahan
    : [{ no: 1, jenis: '', volume: '', satuan: '', vol_sat: '', lokasi_asal: '', lokasi_tujuan: '' }]
  ).map((m, i) => {
    const vol = m.volume !== undefined ? m.volume : splitVolSat(m.vol_sat).volume;
    const sat = m.satuan !== undefined ? m.satuan : splitVolSat(m.vol_sat).satuan;
    return [
      m.no || i + 1,
      m.jenis || '',
      vol,
      sat,
      m.lokasi_asal || '',
      m.lokasi_tujuan || '',
    ];
  });

  while (mutasiRows.length < 5) {
    mutasiRows.push([mutasiRows.length + 1, '', '', '', '', '']);
  }

  // Section C Data (Pemakaian Peralatan)
  const alatRows = (report.peralatan && report.peralatan.length > 0
    ? report.peralatan
    : [{ no: 1, jenis_peralatan: '', jml: '', lokasi: '', rusak_no: 1, rusak_jenis: '' }]
  ).map((a, i) => [
    a.no || i + 1,
    a.jenis_peralatan || '',
    a.jml || '',
    a.lokasi || '',
    a.rusak_no || i + 1,
    a.rusak_jenis || '',
  ]);

  while (alatRows.length < 5) {
    alatRows.push([alatRows.length + 1, '', '', '', alatRows.length + 1, '']);
  }

  // Draw Section A: Pekerjaan
  autoTable(doc, {
    startY: currentY,
    margin: { left: marginX },
    tableWidth: 88,
    theme: 'grid',
    head: [
      [{ content: 'A. PEKERJAAN', colSpan: 6, styles: { halign: 'left', fontStyle: 'bold', fillColor: [241, 245, 249], textColor: [15, 23, 42] } }],
      ['No.', 'No. MP', 'Jenis Pekerjaan', 'Vol.', 'Sat.', 'Lokasi'],
    ],
    body: pekerjaanRows,
    headStyles: {
      fillColor: [186, 230, 253], // soft blue header
      textColor: [15, 23, 42],
      fontStyle: 'bold',
      halign: 'center',
      fontSize: 6.5,
      cellPadding: 1,
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 5, fontStyle: 'bold' },
      1: { cellWidth: 15 },
      2: { cellWidth: 34 },
      3: { halign: 'right', cellWidth: 10 },
      4: { halign: 'center', cellWidth: 8 },
      5: { cellWidth: 16 },
    },
    styles: {
      fontSize: 6,
      cellPadding: 0.8,
      lineColor: [51, 65, 85],
      lineWidth: 0.15,
      textColor: [15, 23, 42],
      minCellHeight: 4,
    },
  });

  const secAFinalY = (doc as any).lastAutoTable.finalY;

  // Draw Section B: Tiba / Mutasi Bahan (Top Right)
  autoTable(doc, {
    startY: currentY,
    margin: { left: marginX + 90 },
    tableWidth: 96,
    theme: 'grid',
    head: [
      [{ content: 'B. TIBA / MUTASI : PERALATAN & BAHAN KONSTRUKSI POKOK', colSpan: 6, styles: { halign: 'left', fontStyle: 'bold', fillColor: [241, 245, 249], textColor: [15, 23, 42] } }],
      ['No.', 'Jenis', 'Vol.', 'Sat.', 'Lokasi Asal', 'Lokasi Tujuan'],
    ],
    body: mutasiRows,
    headStyles: {
      fillColor: [186, 230, 253],
      textColor: [15, 23, 42],
      fontStyle: 'bold',
      halign: 'center',
      fontSize: 6.5,
      cellPadding: 1,
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 5, fontStyle: 'bold' },
      1: { cellWidth: 31 },
      2: { halign: 'right', cellWidth: 10 },
      3: { halign: 'center', cellWidth: 8 },
      4: { cellWidth: 21 },
      5: { cellWidth: 21 },
    },
    styles: {
      fontSize: 6,
      cellPadding: 0.8,
      lineColor: [51, 65, 85],
      lineWidth: 0.15,
      textColor: [15, 23, 42],
      minCellHeight: 4,
    },
  });

  const secBFinalY = (doc as any).lastAutoTable.finalY;

  // Draw Section C: Pemakaian Peralatan (Bottom Right below Section B)
  autoTable(doc, {
    startY: secBFinalY + 2,
    margin: { left: marginX + 90 },
    tableWidth: 96,
    theme: 'grid',
    head: [
      [{ content: 'C. PEMAKAIAN PERALATAN', colSpan: 6, styles: { halign: 'left', fontStyle: 'bold', fillColor: [241, 245, 249], textColor: [15, 23, 42] } }],
      ['No.', 'Jenis Peralatan', 'Jml', 'Lokasi', 'No.', 'Jenis Peralatan Rusak'],
    ],
    body: alatRows,
    headStyles: {
      fillColor: [186, 230, 253],
      textColor: [15, 23, 42],
      fontStyle: 'bold',
      halign: 'center',
      fontSize: 6.5,
      cellPadding: 1,
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 6, fontStyle: 'bold' },
      1: { cellWidth: 28 },
      2: { halign: 'center', cellWidth: 10 },
      3: { cellWidth: 18 },
      4: { halign: 'center', cellWidth: 6 },
      5: { cellWidth: 28 },
    },
    styles: {
      fontSize: 6,
      cellPadding: 0.8,
      lineColor: [51, 65, 85],
      lineWidth: 0.15,
      textColor: [15, 23, 42],
      minCellHeight: 4,
    },
  });

  const secCFinalY = (doc as any).lastAutoTable.finalY;
  const midBlockMaxY = Math.max(secAFinalY, secCFinalY) + 3;

  // -------------------------------------------------------------
  // D. PERSONIL & E. BENCANA ALAM / HAMBATAN (Side by Side)
  // Left: Section D (width: 72mm)
  // Right: Section E (width: 112mm)
  // -------------------------------------------------------------

  const personilRows = (report.personil && report.personil.length > 0
    ? report.personil
    : [
        { no: 1, tugas_jabatan: 'Pelaksana', cacah: '1', lokasi: 'Site' },
        { no: 2, tugas_jabatan: 'Drafter', cacah: '1', lokasi: 'Office' },
        { no: 3, tugas_jabatan: 'Surveyor', cacah: '1', lokasi: 'Site' },
        { no: 4, tugas_jabatan: 'Mandor', cacah: '2', lokasi: 'Site' },
        { no: 5, tugas_jabatan: 'Kepala Tukang', cacah: '2', lokasi: 'Site' },
        { no: 6, tugas_jabatan: 'Tukang', cacah: '10', lokasi: 'Site' },
        { no: 7, tugas_jabatan: 'Pekerja', cacah: '14', lokasi: 'Site' },
      ]
  ).map((p, i) => [
    p.no || i + 1,
    p.tugas_jabatan || '',
    p.cacah || '',
    p.lokasi || '',
  ]);

  const hambatanRows = (report.hambatan && report.hambatan.length > 0
    ? report.hambatan
    : [{ no: 1, jenis: '-', waktu: '-', lokasi: '-', tanggung_jawab: '-' }]
  ).map((h, i) => [
    h.no || i + 1,
    h.jenis || '',
    h.waktu || '',
    h.lokasi || '',
    h.tanggung_jawab || '',
  ]);

  while (hambatanRows.length < 7) {
    hambatanRows.push([hambatanRows.length + 1, '', '', '', '']);
  }

  // Draw Section D
  autoTable(doc, {
    startY: midBlockMaxY,
    margin: { left: marginX },
    tableWidth: 70,
    theme: 'grid',
    head: [
      [{ content: 'D. PERSONIL PELAKSANA LAPANGAN', colSpan: 4, styles: { halign: 'left', fontStyle: 'bold', fillColor: [241, 245, 249], textColor: [15, 23, 42] } }],
      ['No.', 'Tugas/Jabatan', 'Cacah', 'Lokasi'],
    ],
    body: personilRows,
    headStyles: {
      fillColor: [186, 230, 253],
      textColor: [15, 23, 42],
      fontStyle: 'bold',
      halign: 'center',
      fontSize: 6.5,
      cellPadding: 1,
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 6, fontStyle: 'bold' },
      1: { cellWidth: 28 },
      2: { halign: 'center', cellWidth: 14 },
      3: { cellWidth: 22 },
    },
    styles: {
      fontSize: 6,
      cellPadding: 0.8,
      lineColor: [51, 65, 85],
      lineWidth: 0.15,
      textColor: [15, 23, 42],
      minCellHeight: 4,
    },
  });

  const secDFinalY = (doc as any).lastAutoTable.finalY;

  // Draw Section E
  autoTable(doc, {
    startY: midBlockMaxY,
    margin: { left: marginX + 72 },
    tableWidth: 114,
    theme: 'grid',
    head: [
      [{ content: 'E. BENCANA ALAM / KEJADIAN PENGHAMBAT PEKERJAAN', colSpan: 5, styles: { halign: 'left', fontStyle: 'bold', fillColor: [241, 245, 249], textColor: [15, 23, 42] } }],
      ['No.', 'Jenis', 'Waktu', 'Lokasi', 'Tanggung Jawab\nPenyedia Jasa'],
    ],
    body: hambatanRows,
    headStyles: {
      fillColor: [186, 230, 253],
      textColor: [15, 23, 42],
      fontStyle: 'bold',
      halign: 'center',
      fontSize: 6.5,
      cellPadding: 1,
    },
    columnStyles: {
      0: { halign: 'center', cellWidth: 6, fontStyle: 'bold' },
      1: { cellWidth: 38 },
      2: { cellWidth: 22 },
      3: { cellWidth: 22 },
      4: { cellWidth: 26 },
    },
    styles: {
      fontSize: 6,
      cellPadding: 0.8,
      lineColor: [51, 65, 85],
      lineWidth: 0.15,
      textColor: [15, 23, 42],
      minCellHeight: 4,
    },
  });

  const secEFinalY = (doc as any).lastAutoTable.finalY;
  const bottomBlockY = Math.max(secDFinalY, secEFinalY) + 3;

  // -------------------------------------------------------------
  // F. USUL / PENGAJUAN / SARAN / INSTRUKSI
  // -------------------------------------------------------------
  const usulRows = [
    [
      'KONSULTAN PENGAWAS',
      report.usul_saran?.find((u) => u.dari.toUpperCase().includes('PENGAWAS'))?.uraian ||
        report.usul_saran?.[0]?.uraian ||
        '',
    ],
    [
      'DIREKSI LAPANGAN',
      report.usul_saran?.find((u) => u.dari.toUpperCase().includes('DIREKSI'))?.uraian ||
        report.usul_saran?.[1]?.uraian ||
        '',
    ],
  ];

  autoTable(doc, {
    startY: bottomBlockY,
    margin: { left: marginX },
    tableWidth: contentWidth,
    theme: 'grid',
    head: [
      [{ content: 'F. USUL / PENGAJUAN / SARAN / INSTRUKSI KESEPAKATAN / LAPORAN', colSpan: 2, styles: { halign: 'left', fontStyle: 'bold', fillColor: [241, 245, 249], textColor: [15, 23, 42] } }],
      ['DARI', 'URAIAN'],
    ],
    body: usulRows,
    headStyles: {
      fillColor: [186, 230, 253],
      textColor: [15, 23, 42],
      fontStyle: 'bold',
      halign: 'center',
      fontSize: 6.5,
      cellPadding: 1,
    },
    columnStyles: {
      0: { cellWidth: 42, fontStyle: 'bold', fillColor: [248, 250, 252] },
      1: { cellWidth: contentWidth - 42 },
    },
    styles: {
      fontSize: 6,
      cellPadding: 1.5,
      lineColor: [51, 65, 85],
      lineWidth: 0.15,
      textColor: [15, 23, 42],
      minCellHeight: 8,
    },
  });

  // Footer Page 1 (with official PT. FAIRA YUMN ATMAJAYA address)
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.3);
  doc.line(marginX, 287, marginX + contentWidth, 287);

  doc.setFontSize(6);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.text(`${company.nama_perusahaan} | General Contractor & Supplier`, marginX, 290.5);
  doc.setFont('helvetica', 'normal');
  doc.text(`Kantor: ${company.alamat} | Telp: ${company.telepon}`, marginX, 293.5);
  doc.setFont('helvetica', 'bold');
  doc.text('HALAMAN 1 DARI 2', marginX + contentWidth, 293.5, { align: 'right' });

  // -------------------------------------------------------------
  // PAGE 2: G. CUACA + H. DOKUMENTASI FOTO + 3-COLUMN SIGNATURES
  // -------------------------------------------------------------
  doc.addPage();

  let p2Y = 14;

  // Header Page 2 Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(2, 132, 199);
  doc.text('PT. FAIRA YUMN ATMAJAYA', marginX, p2Y);
  doc.setFontSize(7.5);
  doc.setTextColor(100, 116, 139);
  doc.text(`No. Urut: ${report.no_urut || '001'} | ${report.hari_tanggal || ''}`, marginX + contentWidth, p2Y, { align: 'right' });

  p2Y += 4;

  // G. CUACA Table
  autoTable(doc, {
    startY: p2Y,
    margin: { left: marginX },
    tableWidth: contentWidth,
    theme: 'grid',
    head: [
      [{ content: 'G. CUACA', colSpan: 2, styles: { halign: 'left', fontStyle: 'bold', fillColor: [241, 245, 249], textColor: [15, 23, 42] } }],
    ],
    body: [
      ['JAM KERJA', report.cuaca?.jam_kerja || '08:00 - 17:00 WIB'],
      ['KONDISI CUACA', report.cuaca?.kondisi_cuaca || 'Cerah / Berawan'],
    ],
    columnStyles: {
      0: { cellWidth: 42, fontStyle: 'bold', fillColor: [248, 250, 252] },
      1: { cellWidth: contentWidth - 42 },
    },
    styles: {
      fontSize: 6.5,
      cellPadding: 1.2,
      lineColor: [51, 65, 85],
      lineWidth: 0.15,
      textColor: [15, 23, 42],
    },
  });

  p2Y = (doc as any).lastAutoTable.finalY + 4;

  // H. DOKUMENTASI FOTO (Grid of 6 photo slots)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text('H. DOKUMENTASI FOTO', marginX, p2Y);

  p2Y += 3;

  const photoBoxWidth = 90;
  const photoBoxHeight = 52;
  const gapX = 6;
  const gapY = 4;

  const photos = report.photos || [];

  for (let row = 0; row < 3; row++) {
    for (let col = 0; col < 2; col++) {
      const slotIndex = row * 2 + col;
      const boxX = marginX + col * (photoBoxWidth + gapX);
      const boxY = p2Y + row * (photoBoxHeight + gapY);

      // Draw photo container border
      doc.setDrawColor(51, 65, 85);
      doc.setLineWidth(0.2);
      doc.setFillColor(248, 250, 252);
      doc.rect(boxX, boxY, photoBoxWidth, photoBoxHeight, 'FD');

      const photoItem = photos[slotIndex];

      if (photoItem && photoItem.photo_path) {
        // Try embedding image
        try {
          doc.addImage(
            photoItem.photo_path,
            'JPEG',
            boxX + 1.5,
            boxY + 1.5,
            photoBoxWidth - 3,
            photoBoxHeight - 11,
            undefined,
            'FAST'
          );
        } catch {
          // If svg or format error, fallback box
          doc.setFontSize(7);
          doc.setTextColor(100, 116, 139);
          doc.text(`[Foto Dokumentasi #${slotIndex + 1}]`, boxX + photoBoxWidth / 2, boxY + 20, { align: 'center' });
        }

        // Caption box at bottom
        doc.setFillColor(241, 245, 249);
        doc.rect(boxX, boxY + photoBoxHeight - 9, photoBoxWidth, 9, 'F');
        doc.setDrawColor(203, 213, 225);
        doc.line(boxX, boxY + photoBoxHeight - 9, boxX + photoBoxWidth, boxY + photoBoxHeight - 9);

        doc.setFont('helvetica', 'normal');
        doc.setFontSize(6.5);
        doc.setTextColor(30, 41, 59);
        const captionText = doc.splitTextToSize(photoItem.caption || `Dokumentasi Foto ${slotIndex + 1}`, photoBoxWidth - 4);
        doc.text(captionText, boxX + 2, boxY + photoBoxHeight - 4);
      } else {
        // Empty placeholder slot
        doc.setFont('helvetica', 'italic');
        doc.setFontSize(6.5);
        doc.setTextColor(148, 163, 184);
        doc.text(`Foto Dokumentasi ${slotIndex + 1}`, boxX + photoBoxWidth / 2, boxY + 24, { align: 'center' });
      }
    }
  }

  p2Y += 3 * (photoBoxHeight + gapY) + 6;

  // -------------------------------------------------------------
  // 3-COLUMN SIGNATURE BLOCK
  // Kolom 1: Menyetujui (Pejabat Pembuat Komitmen (PPK) DINAS KESEHATAN KAB. MALANG)
  // Kolom 2: Diperiksa (Direktur CV. ROYAL CONSULTANT)
  // Kolom 3: Diajukan Oleh (Direktur PT. FAIRA YUMN ATMAJAYA)
  // -------------------------------------------------------------
  const signers = report.signers || {
    menyetujui_jabatan: 'Pejabat Pembuat Komitmen (PPK)',
    menyetujui_instansi: project?.pengawas_teknis || 'DINAS KESEHATAN KAB. MALANG',
    menyetujui_nama: project?.pejabat_pembuat_komitmen || 'Faisal Shodiq, SKM',
    menyetujui_nip: project?.ppk_nip || 'NIP 198104302010011020',

    diperiksa_jabatan: 'Direktur',
    diperiksa_instansi: project?.konsultan_pengawas || 'CV. ROYAL CONSULTANT',
    diperiksa_nama: 'Dedi Murdianto',
    diperiksa_subjabatan: 'Direktur',

    diajukan_jabatan: 'Direktur',
    diajukan_instansi: project?.penyedia_jasa || 'PT. FAIRA YUMN ATMAJAYA',
    diajukan_nama: 'Handrian Putra A.',
    diajukan_subjabatan: 'Direktur',
  };

  const colWidth = contentWidth / 3;

  // Header text for each signature column
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(15, 23, 42);

  // Column 1
  const col1X = marginX + colWidth * 0.5;
  doc.text('Menyetujui :', col1X, p2Y, { align: 'center' });
  doc.text(signers.menyetujui_jabatan || 'Pejabat Pembuat Komitmen (PPK)', col1X, p2Y + 3.5, { align: 'center' });
  doc.text(signers.menyetujui_instansi || 'DINAS KESEHATAN KAB. MALANG', col1X, p2Y + 7, { align: 'center' });

  // Column 2
  const col2X = marginX + colWidth * 1.5;
  doc.text('Diperiksa :', col2X, p2Y, { align: 'center' });
  doc.text(signers.diperiksa_jabatan || 'Direktur', col2X, p2Y + 3.5, { align: 'center' });
  doc.text(signers.diperiksa_instansi || 'CV. ROYAL CONSULTANT', col2X, p2Y + 7, { align: 'center' });

  // Column 3
  const col3X = marginX + colWidth * 2.5;
  doc.text('Diajukan Oleh :', col3X, p2Y, { align: 'center' });
  doc.text(signers.diajukan_jabatan || 'Direktur', col3X, p2Y + 3.5, { align: 'center' });
  doc.text(signers.diajukan_instansi || 'PT. FAIRA YUMN ATMAJAYA', col3X, p2Y + 7, { align: 'center' });

  // Names & Sub-labels (bottom of signature)
  const signNameY = p2Y + 28;

  // Col 1 Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(signers.menyetujui_nama || 'Faisal Shodiq, SKM', col1X, signNameY, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  if (signers.menyetujui_nip) {
    doc.text(`NIP. ${signers.menyetujui_nip.replace(/NIP\.?\s*/i, '')}`, col1X, signNameY + 3.5, { align: 'center' });
  }

  // Col 2 Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(signers.diperiksa_nama || 'Dedi Murdianto', col2X, signNameY, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.text(signers.diperiksa_subjabatan || 'Direktur', col2X, signNameY + 3.5, { align: 'center' });

  // Col 3 Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text(signers.diajukan_nama || 'Handrian Putra A.', col3X, signNameY, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.text(signers.diajukan_subjabatan || 'Direktur', col3X, signNameY + 3.5, { align: 'center' });

  // Footer Page 2 (with official PT. FAIRA YUMN ATMAJAYA address)
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.3);
  doc.line(marginX, 287, marginX + contentWidth, 287);

  doc.setFontSize(6);
  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'bold');
  doc.text(`${company.nama_perusahaan} | General Contractor & Supplier`, marginX, 290.5);
  doc.setFont('helvetica', 'normal');
  doc.text(`Kantor: ${company.alamat} | Telp: ${company.telepon}`, marginX, 293.5);
  doc.setFont('helvetica', 'bold');
  doc.text('HALAMAN 2 DARI 2', marginX + contentWidth, 293.5, { align: 'right' });

  // Save PDF
  const safeFilename = `Laporan_Harian_No_${(report.no_urut || '001').replace(/[^a-z0-9]/gi, '_')}_${(report.nama_paket || 'Proyek').replace(/[^a-z0-9]/gi, '_')}.pdf`;
  doc.save(safeFilename);
}

// Backward-compatibility alias
export const exportReportKegiatanPdf = exportLaporanHarianPdf;
