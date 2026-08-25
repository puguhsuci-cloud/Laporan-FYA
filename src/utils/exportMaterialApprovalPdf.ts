import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { MaterialApproval, CompanySettings } from '../types';
import { storage } from './storage';

export const exportMaterialApprovalPdf = async (
  approval: MaterialApproval,
  customSettings?: CompanySettings
): Promise<void> => {
  const settings = customSettings || storage.getCompanySettings();
  const project =
    storage.getProjects().find((p) => p.id === approval.project_id) ||
    storage.getProjects().find((p) => p.is_default) ||
    storage.getProjects()[0];

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const marginX = 12;
  const contentWidth = pageWidth - marginX * 2; // 186 mm
  let startY = 10;

  // -------------------------------------------------------------
  // 1. KOP SURAT RESMI (SESUAI PREVIEW)
  // -------------------------------------------------------------
  if (settings.kop_surat_image) {
    try {
      doc.addImage(settings.kop_surat_image, 'JPEG', marginX, startY, contentWidth, 22, undefined, 'FAST');
      startY += 24;
    } catch {
      startY = renderDefaultKop(doc, settings, marginX, startY, contentWidth, pageWidth);
    }
  } else {
    startY = renderDefaultKop(doc, settings, marginX, startY, contentWidth, pageWidth);
  }

  // Double divider line under Kop Surat
  doc.setDrawColor(2, 132, 199);
  doc.setLineWidth(0.7);
  doc.line(marginX, startY, marginX + contentWidth, startY);
  startY += 3;

  // -------------------------------------------------------------
  // 2. DOCUMENT TITLE (PERSETUJUAN MATERIAL / MATERIAL APPROVAL)
  // -------------------------------------------------------------
  const titleBoxHeight = 11;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.3);
  doc.rect(marginX, startY, contentWidth, titleBoxHeight, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('PERSETUJUAN MATERIAL (MATERIAL APPROVAL)', pageWidth / 2, startY + 5, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`NO: ${approval.nomor_approval || '-'}`, pageWidth / 2, startY + 9, { align: 'center' });

  startY += titleBoxHeight + 3;

  // -------------------------------------------------------------
  // 3. TABEL METADATA 4-KOLOM
  // -------------------------------------------------------------
  const statusLabel = formatStatusLabel(approval.status);

  const diajukanOlehNama =
    project?.signers?.diajukan_nama ||
    approval.diajukan_kontraktor_nama ||
    approval.dibuat_oleh_nama ||
    'Handrian Putra A.';
  const diajukanOlehJabatan =
    project?.signers?.diajukan_subjabatan ||
    project?.signers?.diajukan_jabatan ||
    approval.dibuat_oleh_jabatan ||
    'Pelaksana Lapangan';

  const checkedDisiplin =
    [
      approval.checked_by?.struktur ? 'STRUKTUR' : '',
      approval.checked_by?.arsitektur ? 'ARSITEKTUR' : '',
      approval.checked_by?.mekanikal ? 'MEKANIKAL' : '',
      approval.checked_by?.elektrikal ? 'ELEKTRIKAL' : '',
    ]
      .filter(Boolean)
      .join(', ') || 'STRUKTUR';

  const metaRows: any[] = [
    [
      { content: 'NAMA PROYEK', styles: { fontStyle: 'bold' as const, fillColor: [241, 245, 249] } },
      { content: approval.nama_proyek || '-', styles: { fontStyle: 'normal' as const } },
      { content: 'TANGGAL PENGAJUAN', styles: { fontStyle: 'bold' as const, fillColor: [241, 245, 249] } },
      { content: approval.tanggal || '-', styles: { fontStyle: 'normal' as const } },
    ],
    [
      { content: 'NAMA MATERIAL', styles: { fontStyle: 'bold' as const, fillColor: [241, 245, 249] } },
      { content: approval.nama_material || '-', styles: { fontStyle: 'bold' as const, textColor: [3, 105, 161] } },
      { content: 'STATUS APPROVAL', styles: { fontStyle: 'bold' as const, fillColor: [241, 245, 249] } },
      {
        content: `[ ${statusLabel} ]`,
        styles: {
          fontStyle: 'bold' as const,
          textColor: getStatusTextColor(approval.status),
        },
      },
    ],
    [
      { content: 'LINGKUP PEKERJAAN', styles: { fontStyle: 'bold' as const, fillColor: [241, 245, 249] } },
      { content: approval.lingkup_pekerjaan || '-', styles: { fontStyle: 'normal' as const } },
      { content: 'LAMPIRAN DOKUMEN', styles: { fontStyle: 'bold' as const, fillColor: [241, 245, 249] } },
      { content: approval.no_mata_pembayaran || (approval.lampiran_dokumen && approval.lampiran_dokumen.length > 0 ? `${approval.lampiran_dokumen.length} Berkas PDF Lampiran` : 'Brosur & Dokumen Teknis Terlampir'), styles: { fontStyle: 'bold' as const, textColor: [15, 23, 42] } },
    ],
  ];

  autoTable(doc, {
    startY: startY,
    margin: { left: marginX, right: marginX },
    tableWidth: contentWidth,
    theme: 'grid',
    body: metaRows,
    styles: {
      fontSize: 7,
      cellPadding: 1.6,
      lineColor: [148, 163, 184],
      lineWidth: 0.25,
      textColor: [15, 23, 42],
    },
    columnStyles: {
      0: { cellWidth: 42 },
      1: { cellWidth: 51 },
      2: { cellWidth: 42 },
      3: { cellWidth: 51 },
    },
  });

  // @ts-ignore
  startY = doc.lastAutoTable.finalY + 3.5;

  // -------------------------------------------------------------
  // 4. BAGIAN A: SPESIFIKASI & FOTO SAMPEL MATERIAL (SIDE-BY-SIDE)
  // -------------------------------------------------------------
  const sectionHeaderHeight = 6.5;

  // Header Bar Section A
  doc.setFillColor(224, 242, 254); // bg-sky-100
  doc.setDrawColor(148, 163, 184);
  doc.setLineWidth(0.25);
  doc.rect(marginX, startY, contentWidth, sectionHeaderHeight, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('A. SPESIFIKASI & FOTO SAMPEL MATERIAL YANG DIAJUKAN', marginX + 3, startY + 4.5);

  if (approval.no_mata_pembayaran) {
    doc.setTextColor(3, 105, 161);
    doc.setFontSize(7);
    doc.setFont('helvetica', 'normal');
    doc.text(`Mata Pembayaran: ${approval.no_mata_pembayaran}`, marginX + contentWidth - 3, startY + 4.5, {
      align: 'right',
    });
  }

  startY += sectionHeaderHeight;

  // Content Box Section A (2 Equal Columns: Left = Spec, Right = Photo)
  const halfColWidth = contentWidth / 2;
  const sectionABoxHeight = 72;

  // Outer border & middle divider
  doc.setDrawColor(148, 163, 184);
  doc.setFillColor(255, 255, 255);
  doc.rect(marginX, startY, contentWidth, sectionABoxHeight, 'S');
  doc.line(marginX + halfColWidth, startY, marginX + halfColWidth, startY + sectionABoxHeight);

  // Left Column: Spesifikasi Teknis & Merk
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(51, 65, 85);
  doc.text('URAIAN SPESIFIKASI TEKNIS & MERK:', marginX + 3, startY + 5);

  // Inner sub-box for specification text
  const innerSpecWidth = halfColWidth - 6;
  const innerSpecHeight = sectionABoxHeight - 10;
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.rect(marginX + 3, startY + 7, innerSpecWidth, innerSpecHeight, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(15, 23, 42);
  const specLines = doc.splitTextToSize(
    approval.spesifikasi_material || 'Tidak ada uraian spesifikasi.',
    innerSpecWidth - 5
  );
  doc.text(specLines, marginX + 5.5, startY + 12);

  // Right Column: Foto Sampel Material
  const rightColX = marginX + halfColWidth;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(51, 65, 85);
  doc.text('FOTO SAMPEL MATERIAL:', rightColX + 3, startY + 5);

  // Photo container box
  const photoFrameWidth = halfColWidth - 6;
  const photoFrameHeight = sectionABoxHeight - 17;
  const photoFrameX = rightColX + 3;
  const photoFrameY = startY + 7;

  doc.setFillColor(15, 23, 42); // slate-900 dark background frame like screenshot
  doc.setDrawColor(203, 213, 225);
  doc.rect(photoFrameX, photoFrameY, photoFrameWidth, photoFrameHeight, 'FD');

  let imageDrawn = false;
  if (approval.foto_material) {
    try {
      doc.addImage(
        approval.foto_material,
        'JPEG',
        photoFrameX + 1,
        photoFrameY + 1,
        photoFrameWidth - 2,
        photoFrameHeight - 2,
        undefined,
        'FAST'
      );
      imageDrawn = true;
    } catch {
      imageDrawn = false;
    }
  }

  if (!imageDrawn) {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7);
    doc.setTextColor(148, 163, 184);
    doc.text('(Foto sampel material)', photoFrameX + photoFrameWidth / 2, photoFrameY + photoFrameHeight / 2, {
      align: 'center',
    });
  }

  // Photo Caption under photo box
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(6.5);
  doc.setTextColor(71, 85, 105);
  const captionText = approval.foto_keterangan || '2 Foto stockpile pasir cor di lapangan';
  doc.text(captionText, photoFrameX + photoFrameWidth / 2, startY + sectionABoxHeight - 4, { align: 'center' });

  startY += sectionABoxHeight + 3.5;

  // -------------------------------------------------------------
  // 5. BAGIAN B: CATATAN / REKOMENDASI KONSULTAN & DIREKSI
  // -------------------------------------------------------------
  // Header Bar Section B
  doc.setFillColor(224, 242, 254);
  doc.setDrawColor(148, 163, 184);
  doc.rect(marginX, startY, contentWidth, sectionHeaderHeight, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('B. CATATAN / REKOMENDASI KONSULTAN PENGAWAS & DIREKSI', marginX + 3, startY + 4.5);

  startY += sectionHeaderHeight;

  // Box Content Section B
  const sectionBHeight = 18;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(148, 163, 184);
  doc.rect(marginX, startY, contentWidth, sectionBHeight, 'FD');

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(15, 23, 42);
  const remarkText =
    approval.catatan_remark ||
    'Kadar lumpur di bawah 5%, gradasi butiran sesuai spesifikasi teknis campuran beton mutu K-250.';
  const remarkLines = doc.splitTextToSize(remarkText, contentWidth - 6);
  doc.text(remarkLines, marginX + 3, startY + 5.5);

  startY += sectionBHeight + 3.5;

  // -------------------------------------------------------------
  // 6. BAGIAN C: LEMBAR PERSETUJUAN (SIGNATURE SHEET)
  // -------------------------------------------------------------
  // Header Bar Section C
  doc.setFillColor(224, 242, 254);
  doc.setDrawColor(148, 163, 184);
  doc.rect(marginX, startY, contentWidth, sectionHeaderHeight, 'FD');

  doc.setTextColor(15, 23, 42);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('C. LEMBAR PERSETUJUAN (SIGNATURE SHEET)', pageWidth / 2, startY + 4.5, { align: 'center' });

  startY += sectionHeaderHeight;

  // 3 Columns Signature Box
  const sigBoxHeight = 36;
  const colWidth = contentWidth / 3;

  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(148, 163, 184);
  doc.rect(marginX, startY, contentWidth, sigBoxHeight, 'FD');
  doc.line(marginX + colWidth, startY, marginX + colWidth, startY + sigBoxHeight);
  doc.line(marginX + colWidth * 2, startY, marginX + colWidth * 2, startY + sigBoxHeight);

  // Signer Data Resolution matching Paper View exactly
  const kontraktorInstansi =
    approval.signers?.diajukan_instansi ||
    approval.kontraktor_perusahaan ||
    project?.penyedia_jasa ||
    'PT. FAIRA YUMN ATMA JAYA';
  const kontraktorNama =
    approval.signers?.diajukan_nama ||
    approval.diajukan_kontraktor_nama ||
    project?.signers?.diajukan_nama ||
    project?.direktur_penyedia ||
    'PUGUH SUCIYONO';
  const kontraktorJabatan =
    approval.signers?.diajukan_subjabatan ||
    approval.signers?.diajukan_jabatan ||
    approval.diajukan_kontraktor_jabatan ||
    'DIREKTUR UTAMA';

  const konsultanInstansi =
    approval.signers?.diperiksa_instansi ||
    approval.konsultan_perusahaan ||
    project?.konsultan_pengawas ||
    'CV. ROYAL CONSULTANT';
  const konsultanNama =
    approval.signers?.diperiksa_nama ||
    approval.disetujui_konsultan_nama ||
    project?.signers?.diperiksa_nama ||
    project?.direktur_konsultan ||
    'ANDRA DERI WIRASTO, S.T.';
  const konsultanJabatan =
    approval.signers?.diperiksa_subjabatan ||
    approval.signers?.diperiksa_jabatan ||
    approval.disetujui_konsultan_jabatan ||
    'DIREKTUR KONSULTAN';

  const ppkInstansi =
    approval.signers?.menyetujui_instansi ||
    approval.pemkab_instansi ||
    project?.pengawas_teknis ||
    'DINAS KESEHATAN KABUPATEN MALANG';
  const ppkJabatan =
    approval.signers?.menyetujui_jabatan ||
    'PEJABAT PEMBUAT KOMITMEN (PPK)';
  const ppkNama =
    approval.signers?.menyetujui_nama ||
    approval.mengetahui_ppk_nama ||
    project?.pejabat_pembuat_komitmen ||
    'drg. WIYANTO WIJOYO. M.M.Kes,';
  const ppkNip =
    approval.signers?.menyetujui_nip ||
    approval.mengetahui_ppk_nip ||
    project?.ppk_nip ||
    '197904302003121000';

  // --- Kolom 1: Kontraktor ---
  const col1CenterX = marginX + colWidth / 2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(71, 85, 105);
  doc.text('DIAJUKAN OLEH:', col1CenterX, startY + 4.5, { align: 'center' });
  doc.setTextColor(15, 23, 42);
  doc.text('KONTRAKTOR PELAKSANA', col1CenterX, startY + 8, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(71, 85, 105);
  doc.text(kontraktorInstansi, col1CenterX, startY + 11.5, { align: 'center' });

  // Tanda tangan & Nama
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(15, 23, 42);
  const kontraktorText = `( ${kontraktorNama.toUpperCase()} )`;
  doc.text(kontraktorText, col1CenterX, startY + sigBoxHeight - 6, { align: 'center' });
  // Underline
  const kw = doc.getTextWidth(kontraktorText);
  doc.setLineWidth(0.2);
  doc.line(col1CenterX - kw / 2, startY + sigBoxHeight - 5.3, col1CenterX + kw / 2, startY + sigBoxHeight - 5.3);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(71, 85, 105);
  doc.text(kontraktorJabatan.toUpperCase(), col1CenterX, startY + sigBoxHeight - 2.5, { align: 'center' });

  // --- Kolom 2: Konsultan ---
  const col2CenterX = marginX + colWidth + colWidth / 2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(71, 85, 105);
  doc.text('DISETUJUI OLEH:', col2CenterX, startY + 4.5, { align: 'center' });
  doc.setTextColor(15, 23, 42);
  doc.text('KONSULTAN PENGAWAS', col2CenterX, startY + 8, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(71, 85, 105);
  doc.text(konsultanInstansi, col2CenterX, startY + 11.5, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(15, 23, 42);
  const konsultanText = `( ${konsultanNama.toUpperCase()} )`;
  doc.text(konsultanText, col2CenterX, startY + sigBoxHeight - 6, { align: 'center' });
  // Underline
  const ksw = doc.getTextWidth(konsultanText);
  doc.line(col2CenterX - ksw / 2, startY + sigBoxHeight - 5.3, col2CenterX + ksw / 2, startY + sigBoxHeight - 5.3);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(71, 85, 105);
  doc.text(konsultanJabatan.toUpperCase(), col2CenterX, startY + sigBoxHeight - 2.5, { align: 'center' });

  // --- Kolom 3: PPK / Instansi ---
  const col3CenterX = marginX + colWidth * 2 + colWidth / 2;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7);
  doc.setTextColor(71, 85, 105);
  doc.text('MENGETAHUI:', col3CenterX, startY + 4.5, { align: 'center' });
  doc.setTextColor(15, 23, 42);
  doc.text(ppkJabatan, col3CenterX, startY + 8, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(71, 85, 105);
  doc.text(ppkInstansi, col3CenterX, startY + 11.5, { align: 'center' });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(15, 23, 42);
  const ppkText = `( ${ppkNama} )`;
  doc.text(ppkText, col3CenterX, startY + sigBoxHeight - 6, { align: 'center' });
  // Underline
  const ppw = doc.getTextWidth(ppkText);
  doc.line(col3CenterX - ppw / 2, startY + sigBoxHeight - 5.3, col3CenterX + ppw / 2, startY + sigBoxHeight - 5.3);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(71, 85, 105);
  doc.text(`NIP. ${ppkNip}`, col3CenterX, startY + sigBoxHeight - 2.5, { align: 'center' });

  // -------------------------------------------------------------
  // 7. FOOTER RESMI (SESUAI PREVIEW)
  // -------------------------------------------------------------
  const footerY = pageHeight - 18;
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.3);
  doc.line(marginX, footerY, marginX + contentWidth, footerY);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.8);
  doc.setTextColor(3, 105, 161);
  doc.text(settings.nama_perusahaan || 'PT. FAIRA YUMN ATMAJAYA', marginX, footerY + 4);

  doc.setFont('helvetica', 'normal');
  doc.setTextColor(100, 116, 139);
  doc.text(' — general contractor & supplier', marginX + doc.getTextWidth(settings.nama_perusahaan || 'PT. FAIRA YUMN ATMAJAYA') + 1, footerY + 4);

  doc.setFontSize(6.2);
  doc.setTextColor(100, 116, 139);
  doc.text(
    `Kantor / Workshop: ${settings.alamat || 'Jl. Raya Karangploso No. 88, Girimoyo, Kec. Karangploso, Kab. Malang, Jawa Timur 65152'}`,
    marginX,
    footerY + 7.5
  );
  doc.text(
    `Telp: ${settings.telepon || '(0341) 5082123 / 0812-3344-5566'} | Email: ${settings.email || 'fairayumnatmajaya@gmail.com / info@fairayumn.co.id'}`,
    marginX,
    footerY + 11
  );

  const cleanNum = (approval.nomor_approval || 'approval').replace(/[\/\\]/g, '-');
  doc.save(`Persetujuan_Material_${cleanNum}.pdf`);
};

// Helper: Render Default Official Kop Surat (Vector + Logo)
function renderDefaultKop(
  doc: jsPDF,
  settings: CompanySettings,
  marginX: number,
  startY: number,
  contentWidth: number,
  pageWidth: number
): number {
  // Logo placeholder circle or icon
  doc.setFillColor(3, 105, 161);
  doc.roundedRect(marginX, startY, 13, 13, 2, 2, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('FYA', marginX + 6.5, startY + 8.5, { align: 'center' });

  // Company Name & Info
  doc.setTextColor(3, 105, 161);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(settings.nama_perusahaan || 'PT. FAIRA YUMN ATMAJAYA', marginX + 16, startY + 4.5);

  doc.setTextColor(51, 65, 85);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.text('GENERAL CONTRACTOR, SUPPLIER & ENGINEERING', marginX + 16, startY + 8.5);

  doc.setTextColor(100, 116, 139);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(6.5);
  doc.text(
    `${settings.alamat || 'Jl. Raya Karangploso No. 88, Girimoyo, Kec. Karangploso, Kab. Malang, Jawa Timur 65152'} | Telp: ${settings.telepon || '(0341) 5082123 / 0812-3344-5566'}`,
    marginX + 16,
    startY + 12
  );

  // Right Side Badge Box
  const badgeWidth = 48;
  const badgeHeight = 6;
  const badgeX = marginX + contentWidth - badgeWidth;
  const badgeY = startY + 1;

  doc.setFillColor(240, 249, 255);
  doc.setDrawColor(186, 230, 253);
  doc.roundedRect(badgeX, badgeY, badgeWidth, badgeHeight, 1, 1, 'FD');

  doc.setTextColor(3, 105, 161);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(6.8);
  doc.text('LEMBAR PERSETUJUAN MATERIAL', badgeX + badgeWidth / 2, badgeY + 4.2, { align: 'center' });

  doc.setTextColor(148, 163, 184);
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(6);
  doc.text('Kop Resmi PT. FYA', badgeX + badgeWidth, badgeY + 10.5, { align: 'right' });

  return startY + 15;
}

function formatStatusLabel(status?: string): string {
  switch (status) {
    case 'APPROVED':
      return 'APPROVED';
    case 'APPROVED_WITH_NOTE':
      return 'APPROVED WITH NOTE';
    case 'REVISED_AND_RESUBMITTED':
      return 'REVISED AND RESUBMITTED';
    case 'REJECTED':
      return 'REJECTED';
    case 'PENDING':
    default:
      return 'PENDING REVIEW';
  }
}

function getStatusTextColor(status?: string): [number, number, number] {
  switch (status) {
    case 'APPROVED':
      return [22, 101, 52]; // green-800
    case 'APPROVED_WITH_NOTE':
      return [180, 83, 9]; // amber-700
    case 'REVISED_AND_RESUBMITTED':
      return [194, 65, 12]; // orange-700
    case 'REJECTED':
      return [185, 28, 28]; // red-700
    case 'PENDING':
    default:
      return [100, 116, 139]; // slate-500
  }
}

