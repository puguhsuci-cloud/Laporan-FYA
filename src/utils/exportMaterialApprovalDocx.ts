import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  WidthType,
  AlignmentType,
  BorderStyle,
} from 'docx';
import { saveAs } from 'file-saver';
import { MaterialApproval, CompanySettings } from '../types';
import { storage } from './storage';

export const exportMaterialApprovalDocx = async (
  approval: MaterialApproval,
  customSettings?: CompanySettings
): Promise<void> => {
  const settings = customSettings || storage.getCompanySettings();

  const tableBorder = {
    top: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
    bottom: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
    left: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
    right: { style: BorderStyle.SINGLE, size: 1, color: 'CBD5E1' },
  };

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720,
              bottom: 720,
              left: 720,
              right: 720,
            },
          },
        },
        children: [
          // Header
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: (approval.kontraktor_perusahaan || 'PT. FAIRA YUMN ATMAJAYA').toUpperCase(),
                bold: true,
                size: 24,
                color: '0F172A',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: `Konsultan: ${approval.konsultan_perusahaan || 'CV. ROYAL CONSULTANT'} | Instansi: ${approval.pemkab_instansi || 'DINAS KESEHATAN KABUPATEN MALANG'}`,
                size: 16,
                color: '64748B',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 120, after: 180 },
            children: [
              new TextRun({
                text: 'LEMBAR PERSETUJUAN MATERIAL (MATERIAL APPROVAL)',
                bold: true,
                size: 22,
                color: '0284C7',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 200 },
            children: [
              new TextRun({
                text: `No. Approval: ${approval.nomor_approval || '-'}`,
                bold: true,
                size: 18,
              }),
            ],
          }),

          // Metadata Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({ borders: tableBorder, width: { size: 25, type: WidthType.PERCENTAGE }, children: [new Paragraph({ children: [new TextRun({ text: 'Nama Proyek', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, width: { size: 75, type: WidthType.PERCENTAGE }, children: [new Paragraph(approval.nama_proyek || '-')] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Nama Material', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: approval.nama_material || '-', bold: true, color: '0284C7' })] })] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Lingkup Pekerjaan', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph(approval.lingkup_pekerjaan || '-')] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Lampiran Dokumen', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: approval.no_mata_pembayaran || 'Brosur & Dokumen Teknis Terlampir', bold: true })] })] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Tanggal Pengajuan', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph(approval.tanggal || '-')] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Status Approval', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: approval.status || 'APPROVED', bold: true, color: approval.status === 'APPROVED' ? '16A34A' : 'DC2626' })] })] }),
                ],
              }),
            ],
          }),

          new Paragraph({ spacing: { before: 240 } }),

          // Section A: Spesifikasi Material
          new Paragraph({
            children: [
              new TextRun({ text: 'A. URAIAN SPESIFIKASI MATERIAL & MERK', bold: true, size: 20, color: '0284C7' }),
            ],
          }),
          new Paragraph({
            spacing: { before: 100, after: 200 },
            children: [
              new TextRun({
                text: approval.spesifikasi_material || 'Tidak ada spesifikasi.',
                size: 18,
              }),
            ],
          }),

          // Section B: Catatan Konsultan
          new Paragraph({
            children: [
              new TextRun({ text: 'B. CATATAN / REKOMENDASI KONSULTAN & DIREKSI', bold: true, size: 20, color: '0284C7' }),
            ],
          }),
          new Paragraph({
            spacing: { before: 100, after: 240 },
            children: [
              new TextRun({
                text: approval.catatan_remark || 'Disetujui untuk digunakan di lapangan.',
                size: 18,
              }),
            ],
          }),

          // Section C: Lembar Persetujuan 3 Pihak
          new Paragraph({
            children: [
              new TextRun({ text: 'C. LEMBAR PERSETUJUAN (SIGNATURE SHEET)', bold: true, size: 20, color: '0284C7' }),
            ],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Diajukan Oleh:\nKONTRAKTOR PELAKSANA', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Disetujui Oleh:\nKONSULTAN PENGAWAS', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Mengetahui:\nPEJABAT PEMBUAT KOMITMEN', bold: true })] })] }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({
                    borders: tableBorder,
                    children: [
                      new Paragraph({ text: '' }),
                      new Paragraph({ text: '' }),
                      new Paragraph({ text: '' }),
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `( ${approval.diajukan_kontraktor_nama || 'HANDRIAN PUTRA A.'} )`, bold: true })] }),
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: approval.diajukan_kontraktor_jabatan || 'Pelaksana Lapangan', size: 16 })] }),
                    ],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [
                      new Paragraph({ text: '' }),
                      new Paragraph({ text: '' }),
                      new Paragraph({ text: '' }),
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `( ${approval.disetujui_konsultan_nama || 'DEDI MURDIANTO'} )`, bold: true })] }),
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: approval.disetujui_konsultan_jabatan || 'Inspector', size: 16 })] }),
                    ],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [
                      new Paragraph({ text: '' }),
                      new Paragraph({ text: '' }),
                      new Paragraph({ text: '' }),
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: `( ${approval.mengetahui_ppk_nama || 'Faisal Shodiq, SKM'} )`, bold: true })] }),
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: approval.mengetahui_ppk_nip ? 'NIP. ' + approval.mengetahui_ppk_nip : '', size: 16 })] }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          // Footer
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 400 },
            children: [
              new TextRun({
                text: settings.footer_alamat || 'PT. FAIRA YUMN ATMAJAYA • Jl. Danau Sentani Tengah H2 B32, Sawojajar, Kota Malang',
                size: 14,
                color: '94A3B8',
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const cleanNum = (approval.nomor_approval || 'approval').replace(/[\/\\]/g, '-');
  saveAs(blob, `Material_Approval_${cleanNum}.docx`);
};
