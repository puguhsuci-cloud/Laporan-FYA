import {
  Document,
  Packer,
  Paragraph,
  Table,
  TableCell,
  TableRow,
  TextRun,
  AlignmentType,
  WidthType,
  BorderStyle,
} from 'docx';
import { saveAs } from 'file-saver';
import { RequestForWork } from '../types';
import { storage } from './storage';

export async function exportRfwDocx(rfw: RequestForWork) {
  const company = storage.getCompanySettings();

  const tableBorder = {
    top: { style: BorderStyle.SINGLE, size: 1, color: '000000' },
    bottom: { style: BorderStyle.SINGLE, size: 1, color: '000000' },
    left: { style: BorderStyle.SINGLE, size: 1, color: '000000' },
    right: { style: BorderStyle.SINGLE, size: 1, color: '000000' },
  };

  // Prepare Items
  const itemsRows = (rfw.items_pekerjaan || []).map(
    (it) =>
      new TableRow({
        children: [
          new TableCell({
            borders: tableBorder,
            children: [new Paragraph({ text: it.no_mata_pembayaran || '-', alignment: AlignmentType.CENTER })],
          }),
          new TableCell({
            borders: tableBorder,
            children: [new Paragraph({ text: it.item_pekerjaan || '-' })],
          }),
          new TableCell({
            borders: tableBorder,
            children: [new Paragraph({ text: it.volume || '-', alignment: AlignmentType.CENTER })],
          }),
          new TableCell({
            borders: tableBorder,
            children: [new Paragraph({ text: it.satuan || '-', alignment: AlignmentType.CENTER })],
          }),
        ],
      })
  );

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 720, right: 720, bottom: 720, left: 720 },
          },
        },
        children: [
          // Kop Surat
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: company.nama_perusahaan || 'PT. FAIRA YUMN ATMAJAYA',
                bold: true,
                size: 26,
                color: '0284c7',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: 'GENERAL CONTRACTOR, SUPPLIER & ENGINEERING',
                bold: true,
                size: 16,
                color: '0f172a',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: `${company.alamat} | Telp: ${company.telepon}`,
                size: 14,
                color: '475569',
              }),
            ],
          }),

          // Divider
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 100, after: 140 },
            children: [
              new TextRun({
                text: 'REQUEST FOR WORK',
                bold: true,
                size: 24,
                color: '000000',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 180 },
            children: [
              new TextRun({
                text: '(PERMOHONAN PENGAJUAN MEMULAI PEKERJAAN)',
                bold: true,
                size: 18,
                color: '000000',
              }),
            ],
          }),

          // Top Info Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    borders: tableBorder,
                    width: { size: 35, type: WidthType.PERCENTAGE },
                    children: [new Paragraph({ children: [new TextRun({ text: 'NAMA KONTRAK PEKERJAAN', bold: true })] })],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    width: { size: 65, type: WidthType.PERCENTAGE },
                    children: [new Paragraph({ text: `: ${rfw.nama_kontrak || '-'}` })],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({
                    borders: tableBorder,
                    children: [new Paragraph({ children: [new TextRun({ text: 'NO. KONTRAK PELAKSANAAN', bold: true })] })],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [new Paragraph({ text: `: ${rfw.no_kontrak || '-'}` })],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({
                    borders: tableBorder,
                    children: [new Paragraph({ children: [new TextRun({ text: 'TGL. MULAI KONTRAK', bold: true })] })],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [new Paragraph({ text: `: ${rfw.tgl_mulai_kontrak || '-'}` })],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({
                    borders: tableBorder,
                    children: [new Paragraph({ children: [new TextRun({ text: 'MASA KONTRAK PELAKSANAAN', bold: true })] })],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [new Paragraph({ text: `: ${rfw.masa_kontrak || '-'}` })],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({
                    borders: tableBorder,
                    children: [new Paragraph({ children: [new TextRun({ text: 'LOKASI PEKERJAAN', bold: true })] })],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [new Paragraph({ text: `: ${rfw.lokasi_pekerjaan || '-'}` })],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({
                    borders: tableBorder,
                    children: [new Paragraph({ children: [new TextRun({ text: 'KONTRAKTOR PELAKSANA', bold: true })] })],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [new Paragraph({ text: `: ${rfw.kontraktor_pelaksana || 'PT. FAIRA YUMN ATMAJAYA'}` })],
                  }),
                ],
              }),
              new TableRow({
                children: [
                  new TableCell({
                    borders: tableBorder,
                    children: [new Paragraph({ children: [new TextRun({ text: 'KONSULTAN PENGAWAS', bold: true })] })],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [new Paragraph({ text: `: ${rfw.konsultan_pengawas || '-'}` })],
                  }),
                ],
              }),
            ],
          }),

          new Paragraph({ text: '', spacing: { before: 100 } }),

          // Metadata Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    borders: tableBorder,
                    children: [
                      new Paragraph({ children: [new TextRun({ text: 'NO. REQUEST: ', bold: true }), new TextRun(rfw.no_request || '-')] }),
                      new Paragraph({ children: [new TextRun({ text: 'TGL. REQUEST: ', bold: true }), new TextRun(rfw.tgl_request || '-')] }),
                    ],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [
                      new Paragraph({ children: [new TextRun({ text: 'TGL. MULAI ITEM: ', bold: true }), new TextRun(rfw.tgl_mulai_item || '-')] }),
                      new Paragraph({ children: [new TextRun({ text: 'ESTIMASI WAKTU: ', bold: true }), new TextRun(rfw.estimasi_waktu || '-')] }),
                      new Paragraph({ children: [new TextRun({ text: 'LOKASI: ', bold: true }), new TextRun(rfw.lokasi_item_pekerjaan || '-')] }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          new Paragraph({ text: '', spacing: { before: 100 } }),

          // Item Pekerjaan Header
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    borders: tableBorder,
                    width: { size: 20, type: WidthType.PERCENTAGE },
                    children: [new Paragraph({ children: [new TextRun({ text: 'NO. MATA PEMBAYARAN', bold: true })], alignment: AlignmentType.CENTER })],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    width: { size: 50, type: WidthType.PERCENTAGE },
                    children: [new Paragraph({ children: [new TextRun({ text: 'ITEM PEKERJAAN', bold: true })], alignment: AlignmentType.CENTER })],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    width: { size: 15, type: WidthType.PERCENTAGE },
                    children: [new Paragraph({ children: [new TextRun({ text: 'VOLUME', bold: true })], alignment: AlignmentType.CENTER })],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    width: { size: 15, type: WidthType.PERCENTAGE },
                    children: [new Paragraph({ children: [new TextRun({ text: 'SATUAN', bold: true })], alignment: AlignmentType.CENTER })],
                  }),
                ],
              }),
              ...itemsRows,
            ],
          }),

          new Paragraph({ text: '', spacing: { before: 120 } }),

          // Notes & Signatures
          new Paragraph({
            children: [
              new TextRun({
                text: 'CATATAN:',
                bold: true,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun(
                '1. Pada bagian bertanda ")*", contreng untuk jawaban yang dipilih;\n' +
                '2. Request for Work (RFW) ini dibuat oleh Kontraktor Pelaksana SEBELUM item pekerjaan dimaksud dikerjakan;\n' +
                '3. Request for Work (RFW) ini disetujui berdasarkan keterangan yang diberikan diatas. Bila kemudian terjadi perubahan pada saat pelaksanaan dilapangan selain dari yang disampaikan dalam formulir ini, maka Pengguna Jasa dan/atau Konsultan Pengawas berhak menolak menerima hasil pekerjaan tersebut;\n' +
                '4. Setiap pengajuan Request for Work ini, HARUS disertai dengan SHOP DRAWING sebagai lampiran formulir ini.'
              ),
            ],
          }),

          new Paragraph({ text: '', spacing: { before: 200 } }),

          // 3-Party Signatures
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    borders: tableBorder,
                    children: [
                      new Paragraph({ children: [new TextRun({ text: 'DIBUAT OLEH:', bold: true })], alignment: AlignmentType.CENTER }),
                      new Paragraph({ children: [new TextRun({ text: 'KONTRAKTOR PELAKSANA', bold: true })], alignment: AlignmentType.CENTER }),
                      new Paragraph({ text: '', spacing: { before: 400 } }),
                      new Paragraph({ children: [new TextRun({ text: `( ${rfw.signers?.kontraktor_nama || 'Handrian Putra A.'} )`, bold: true })], alignment: AlignmentType.CENTER }),
                      new Paragraph({ children: [new TextRun(rfw.signers?.kontraktor_jabatan || 'SITE MANAGER')], alignment: AlignmentType.CENTER }),
                    ],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [
                      new Paragraph({ children: [new TextRun({ text: 'DIPERIKSA / DISETUJUI:', bold: true })], alignment: AlignmentType.CENTER }),
                      new Paragraph({ children: [new TextRun({ text: 'KONSULTAN SUPERVISI', bold: true })], alignment: AlignmentType.CENTER }),
                      new Paragraph({ text: '', spacing: { before: 400 } }),
                      new Paragraph({ children: [new TextRun({ text: `( ${rfw.signers?.konsultan_nama || 'Dedi Murdianto'} )`, bold: true })], alignment: AlignmentType.CENTER }),
                      new Paragraph({ children: [new TextRun(rfw.signers?.konsultan_jabatan || 'CHIEF INSPECTOR')], alignment: AlignmentType.CENTER }),
                    ],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [
                      new Paragraph({ children: [new TextRun({ text: 'DIKETAHUI / DISETUJUI:', bold: true })], alignment: AlignmentType.CENTER }),
                      new Paragraph({ children: [new TextRun({ text: 'PPK (DINAS KESEHATAN)', bold: true })], alignment: AlignmentType.CENTER }),
                      new Paragraph({ text: '', spacing: { before: 400 } }),
                      new Paragraph({ children: [new TextRun({ text: `( ${rfw.signers?.ppk_nama || 'Faisal Shodiq, SKM'} )`, bold: true })], alignment: AlignmentType.CENTER }),
                      new Paragraph({ children: [new TextRun(rfw.signers?.ppk_nip ? `${rfw.signers.ppk_nip}` : 'NIP. 198104302010011020')], alignment: AlignmentType.CENTER }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          // Footer
          new Paragraph({ text: '', spacing: { before: 200 } }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: `${company.nama_perusahaan} | Kantor: ${company.alamat} | Telp: ${company.telepon} | Email: ${company.email}`,
                size: 14,
                color: '64748b',
              }),
            ],
          }),
        ],
      },
    ],
  });

  const buffer = await Packer.toBlob(doc);
  const safeFilename = `Request_For_Work_${(rfw.no_request || '001').replace(/[^a-z0-9]/gi, '_')}.docx`;
  saveAs(buffer, safeFilename);
}
