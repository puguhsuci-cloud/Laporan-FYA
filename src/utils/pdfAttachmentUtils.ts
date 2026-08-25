import { jsPDF } from 'jspdf';
import { DocumentAttachment } from '../types';

/**
 * Reads a File object and converts it to a Base64 data URL
 */
export const readFileAsBase64 = (file: File): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (err) => reject(err);
    reader.readAsDataURL(file);
  });
};

/**
 * Creates a DocumentAttachment object from a File and Base64 string
 */
export const createAttachmentFromFile = (
  file: File,
  dataUrl: string,
  category: string = 'DOKUMEN_LAIN',
  keterangan?: string
): DocumentAttachment => {
  return {
    id: `att-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    file_name: file.name,
    file_size: file.size,
    file_type: file.type || 'application/pdf',
    data_url: dataUrl,
    tipe_dokumen: category,
    keterangan: keterangan || file.name.replace(/\.[^/.]+$/, ''),
    uploaded_at: new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
};

/**
 * Generates a standard sample PDF for Shop Drawing (Gambar Kerja)
 */
export const generateSampleShopDrawingPdf = (
  projectName: string = 'PEKERJAAN PENGEMBANGAN PUSKESMAS KARANGPLOSO',
  itemDesc: string = 'Shop Drawing Pembesian & Bekisting Kolom Lantai 1 As A-D'
): DocumentAttachment => {
  const doc = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
  const w = 297;
  const h = 210;

  // Background and Outer Border
  doc.setDrawColor(15, 23, 42);
  doc.setLineWidth(0.8);
  doc.rect(10, 10, w - 20, h - 20);

  // Title Box on Bottom Right (Kop Gambar Kerja / Shop Drawing)
  const kopW = 100;
  const kopH = 50;
  const kopX = w - 10 - kopW;
  const kopY = h - 10 - kopH;

  doc.setFillColor(248, 250, 252);
  doc.rect(kopX, kopY, kopW, kopH, 'FD');
  doc.setLineWidth(0.4);
  doc.line(kopX, kopY + 12, kopX + kopW, kopY + 12);
  doc.line(kopX, kopY + 24, kopX + kopW, kopY + 24);
  doc.line(kopX, kopY + 36, kopX + kopW, kopY + 36);
  doc.line(kopX + 50, kopY + 24, kopX + 50, kopY + kopH);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(2, 132, 199);
  doc.text('PT. FAIRA YUMN ATMAJAYA', kopX + 4, kopY + 6);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(71, 85, 105);
  doc.text('KONSULTAN PENGAWAS: CV. ROYAL CONSULTANT', kopX + 4, kopY + 10);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(15, 23, 42);
  doc.text(projectName, kopX + 4, kopY + 17);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.text(`JUDUL GAMBAR: ${itemDesc}`, kopX + 4, kopY + 21);

  doc.text('SKALA: 1 : 25', kopX + 4, kopY + 30);
  doc.text('LEMBAR: 01 / 04', kopX + 54, kopY + 30);
  doc.text('DISIAPKAN: Pelaksana', kopX + 4, kopY + 42);
  doc.text('DISETUJUI: Site Engineer', kopX + 54, kopY + 42);

  // Drawing Content (Structural schematic drawing)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(15, 23, 42);
  doc.text('GAMBAR KERJA / SHOP DRAWING STRUKTUR', 20, 25);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(100, 116, 139);
  doc.text(`Lampiran Dokumen Resmi RFW • Tanggal: ${new Date().toLocaleDateString('id-ID')}`, 20, 32);

  // Draw Structural Grid / Column Reinforcement Detail
  doc.setDrawColor(2, 132, 199);
  doc.setLineWidth(0.6);
  doc.rect(40, 50, 80, 100);

  doc.setDrawColor(239, 68, 68);
  doc.setLineWidth(0.4);
  // Rebar links (begel)
  for (let y = 60; y <= 140; y += 15) {
    doc.line(40, y, 120, y);
  }

  // Main vertical rebars (D13)
  doc.setFillColor(30, 41, 59);
  const rebarPositions = [
    [45, 55],
    [80, 55],
    [115, 55],
    [45, 100],
    [115, 100],
    [45, 145],
    [80, 145],
    [115, 145],
  ];
  rebarPositions.forEach(([rx, ry]) => {
    doc.circle(rx, ry, 2.5, 'FD');
  });

  // Cross section callout
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(15, 23, 42);
  doc.text('DETAIL KOLOM UTAMA K1 (300 x 300 mm)', 40, 160);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7);
  doc.text('• Tulangan Utama: 8 - D13 (BjTS 420)', 40, 166);
  doc.text('• Sengkang/Begel: Ø8 - 100 mm (Tumpuan) / 150 mm (Lapangan)', 40, 171);
  doc.text('• Selimut Beton: 30 mm', 40, 176);
  doc.text('• Mutu Beton: f\'c 20 MPa (K-250)', 40, 181);

  // Additional detail notes on the right
  doc.setDrawColor(203, 213, 225);
  doc.setFillColor(248, 250, 252);
  doc.rect(140, 50, 120, 75, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(2, 132, 199);
  doc.text('CATATAN PELAKSANAAN LAPANGAN:', 145, 58);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(51, 65, 85);
  doc.text('1. Panjang penyaluran tulangan minimum 40 x diameter tulangan (52 cm).', 145, 66);
  doc.text('2. Sambungan lewatan harus diselang-seling dan diikat kawat bendrat kuat.', 145, 73);
  doc.text('3. Gunakan beton decking (tahu beton) tebal 3 cm untuk menjaga selimut beton.', 145, 80);
  doc.text('4. Pembersihan dasar kolom dari serpihan kayu sebelum penutupan bekisting.', 145, 87);
  doc.text('5. Pemadatan beton menggunakan vibrator mekanis merata tanpa mengenai bekisting.', 145, 94);

  const dataUri = doc.output('datauristring');

  return {
    id: `att-sample-sd-${Date.now()}`,
    file_name: 'Shop_Drawing_Pembesian_Kolom_Lt1.pdf',
    file_size: 145800,
    file_type: 'application/pdf',
    data_url: dataUri,
    tipe_dokumen: 'GAMBAR_KERJA',
    keterangan: 'Shop Drawing Pembesian & Bekisting Kolom Lantai 1 (As A-D)',
    uploaded_at: new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
};

/**
 * Generates a standard sample PDF for Job Mix Formula (JMF) & Lab Test Report
 */
export const generateSampleJmfPdf = (
  projectName: string = 'PEKERJAAN PENGEMBANGAN PUSKESMAS KARANGPLOSO'
): DocumentAttachment => {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const w = 210;

  // Header
  doc.setFillColor(3, 105, 161);
  doc.rect(15, 15, w - 30, 20, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('LABORATORIUM BAHAN & STRUKTUR TEKNIK SIPIL', w / 2, 23, { align: 'center' });
  doc.setFontSize(8);
  doc.setFont('helvetica', 'normal');
  doc.text('LAPORAN HASIL PENGUJIAN JOB MIX FORMULA (JMF) & UJI TARIK BAJA', w / 2, 29, { align: 'center' });

  let y = 45;
  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('DATA UMUM PENGUJIAN', 15, y);
  y += 5;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`Proyek: ${projectName}`, 15, y);
  y += 5;
  doc.text('Kontraktor: PT. FAIRA YUMN ATMAJAYA', 15, y);
  y += 5;
  doc.text('Konsultan: CV. ROYAL CONSULTANT', 15, y);
  y += 5;
  doc.text(`Tanggal Uji: ${new Date().toLocaleDateString('id-ID')}`, 15, y);
  y += 8;

  // Table JMF
  doc.setFont('helvetica', 'bold');
  doc.text('1. JOB MIX FORMULA BETON MUTU K-250 (f\'c 20 MPa) - Per 1 m3', 15, y);
  y += 5;

  doc.setFillColor(241, 245, 249);
  doc.rect(15, y, w - 30, 7, 'F');
  doc.setFontSize(7.5);
  doc.text('MATERIAL / KOMPONEN', 20, y + 4.5);
  doc.text('SPESIFIKASI / MERK', 80, y + 4.5);
  doc.text('KOMPOSISI / M3', 150, y + 4.5);
  y += 7;

  const jmfData = [
    ['Semen Portland', 'Semen Gresik PPC Type 1', '384 kg'],
    ['Pasir Cor (Agregat Halus)', 'Pasir Lumajang (Lolos Sieve #4)', '692 kg'],
    ['Split Cor (Agregat Kasar 1-2)', 'Batu Pecah Mesin 10-20 mm', '1.040 kg'],
    ['Air Bersih', 'Air Sumur Proyek (Bebas Asam)', '195 Liter'],
    ['Water Cement Ratio (w/c)', 'Standar SNI 03-2834-2000', '0.51'],
    ['Slump Target', 'Kerucut Abrams', '100 ± 25 mm'],
  ];

  doc.setFont('helvetica', 'normal');
  jmfData.forEach(([mat, spec, comp]) => {
    doc.rect(15, y, w - 30, 6);
    doc.text(mat, 20, y + 4.2);
    doc.text(spec, 80, y + 4.2);
    doc.text(comp, 150, y + 4.2);
    y += 6;
  });

  y += 6;
  doc.setFont('helvetica', 'bold');
  doc.text('2. HASIL PENGUJIAN UJI TARIK BAJA TULANGAN SNI 2052:2017', 15, y);
  y += 5;

  doc.setFillColor(241, 245, 249);
  doc.rect(15, y, w - 30, 7, 'F');
  doc.setFontSize(7.5);
  doc.text('SAMPEL BESI', 20, y + 4.5);
  doc.text('KUAT LELEH (fy)', 80, y + 4.5);
  doc.text('KUAT TARIK (fu)', 125, y + 4.5);
  doc.text('KESIMPULAN', 165, y + 4.5);
  y += 7;

  const bajaData = [
    ['Besi Ulir BjTS D13', '432.5 MPa (Syarat > 420)', '585.0 MPa', 'MEMENUHI SYARAT SNI'],
    ['Besi Ulir BjTS D10', '428.0 MPa (Syarat > 420)', '578.2 MPa', 'MEMENUHI SYARAT SNI'],
    ['Besi Polos BjTP Ø8', '295.4 MPa (Syarat > 280)', '430.1 MPa', 'MEMENUHI SYARAT SNI'],
  ];

  doc.setFont('helvetica', 'normal');
  bajaData.forEach(([sampel, fy, fu, res]) => {
    doc.rect(15, y, w - 30, 6);
    doc.text(sampel, 20, y + 4.2);
    doc.text(fy, 80, y + 4.2);
    doc.text(fu, 125, y + 4.2);
    doc.setFont('helvetica', 'bold');
    doc.setTextColor(22, 101, 52);
    doc.text(res, 165, y + 4.2);
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(15, 23, 42);
    y += 6;
  });

  y += 12;
  // Signatures
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('Kepala Laboratorium Uji', 30, y);
  doc.text('Quality Control (QC) Engineer', 130, y);
  y += 20;
  doc.text('( Ir. H. Mulyono, M.T. )', 30, y);
  doc.text('( Bagus Santoso, S.T. )', 130, y);

  const dataUri = doc.output('datauristring');

  return {
    id: `att-sample-jmf-${Date.now()}`,
    file_name: 'JMF_Pengecoran_K250_dan_Uji_Tarik_Baja.pdf',
    file_size: 168400,
    file_type: 'application/pdf',
    data_url: dataUri,
    tipe_dokumen: 'JMF_PENGECORAN',
    keterangan: 'Job Mix Formula (JMF) Pengecoran K-250 & Sertifikat Uji Tarik Baja Tulangan',
    uploaded_at: new Date().toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  };
};
