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
import { LaporanHarian, BapDocument } from '../types';
import { splitVolSat } from './volSatHelper';

export async function exportLaporanHarianDocx(report: LaporanHarian) {
  const tableBorder = {
    top: { style: BorderStyle.SINGLE, size: 1, color: '334155' },
    bottom: { style: BorderStyle.SINGLE, size: 1, color: '334155' },
    left: { style: BorderStyle.SINGLE, size: 1, color: '334155' },
    right: { style: BorderStyle.SINGLE, size: 1, color: '334155' },
  };

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 720, right: 720, bottom: 720, left: 720 },
          },
        },
        children: [
          // Header Brand
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: 'PT. FAIRA YUMN ATMAJAYA',
                bold: true,
                size: 28,
                color: '0284c7',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: 'Quality, Safety, Reliability, Every Time',
                italics: true,
                size: 18,
                color: '475569',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { before: 120, after: 180 },
            children: [
              new TextRun({
                text: 'LAPORAN HARIAN',
                bold: true,
                size: 24,
                color: '0f172a',
              }),
            ],
          }),

          // Metadata Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    borders: tableBorder,
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'NAMA PAKET: ', bold: true }),
                          new TextRun(report.nama_paket || '-'),
                        ],
                      }),
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'No. KONTRAK: ', bold: true }),
                          new TextRun(report.no_kontrak || '-'),
                        ],
                      }),
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Tgl. KONTRAK: ', bold: true }),
                          new TextRun(report.tanggal_kontrak || '-'),
                        ],
                      }),
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'NILAI KONTRAK: ', bold: true }),
                          new TextRun(report.nilai_kontrak || '-'),
                        ],
                      }),
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'PENYEDIA JASA: ', bold: true }),
                          new TextRun(report.penyedia_jasa || 'PT. FAIRA YUMN ATMAJAYA'),
                        ],
                      }),
                    ],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'KONSULTAN PENGAWAS: ', bold: true }),
                          new TextRun(report.konsultan_pengawas || '-'),
                        ],
                      }),
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'No. Urut: ', bold: true }),
                          new TextRun(report.no_urut || '001'),
                        ],
                      }),
                      new Paragraph({
                        children: [
                          new TextRun({ text: 'Hari, Tanggal: ', bold: true }),
                          new TextRun(report.hari_tanggal || '-'),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          new Paragraph({ spacing: { before: 180 } }),

          // Section A Title
          new Paragraph({
            children: [
              new TextRun({ text: 'A. PEKERJAAN', bold: true, size: 20 }),
            ],
          }),
          // Section A Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'No', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'No. Mata Pembayaran', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Jenis Pekerjaan', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Volume', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Sat.', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Lokasi', bold: true })] })] }),
                ],
              }),
              ...(report.pekerjaan || []).map(
                (p, i) => {
                  const vol = p.volume !== undefined ? p.volume : splitVolSat(p.vol_sat).volume;
                  const sat = p.satuan !== undefined ? p.satuan : splitVolSat(p.vol_sat).satuan;
                  return new TableRow({
                    children: [
                      new TableCell({ borders: tableBorder, children: [new Paragraph(String(p.no || i + 1))] }),
                      new TableCell({ borders: tableBorder, children: [new Paragraph(p.no_mata_pembayaran || '-')] }),
                      new TableCell({ borders: tableBorder, children: [new Paragraph(p.jenis_pekerjaan || '')] }),
                      new TableCell({ borders: tableBorder, children: [new Paragraph(vol || '')] }),
                      new TableCell({ borders: tableBorder, children: [new Paragraph(sat || '')] }),
                      new TableCell({ borders: tableBorder, children: [new Paragraph(p.lokasi || '')] }),
                    ],
                  });
                }
              ),
            ],
          }),

          new Paragraph({ spacing: { before: 180 } }),

          // Section B Title
          new Paragraph({
            children: [
              new TextRun({ text: 'B. TIBA / MUTASI : PERALATAN & BAHAN KONSTRUKSI POKOK', bold: true, size: 20 }),
            ],
          }),
          // Section B Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'No', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Jenis Bahan / Alat', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Volume', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Sat.', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Lokasi Asal', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Lokasi Tujuan', bold: true })] })] }),
                ],
              }),
              ...(report.mutasi_bahan || []).map(
                (m, i) => {
                  const vol = m.volume !== undefined ? m.volume : splitVolSat(m.vol_sat).volume;
                  const sat = m.satuan !== undefined ? m.satuan : splitVolSat(m.vol_sat).satuan;
                  return new TableRow({
                    children: [
                      new TableCell({ borders: tableBorder, children: [new Paragraph(String(m.no || i + 1))] }),
                      new TableCell({ borders: tableBorder, children: [new Paragraph(m.jenis || '')] }),
                      new TableCell({ borders: tableBorder, children: [new Paragraph(vol || '')] }),
                      new TableCell({ borders: tableBorder, children: [new Paragraph(sat || '')] }),
                      new TableCell({ borders: tableBorder, children: [new Paragraph(m.lokasi_asal || '')] }),
                      new TableCell({ borders: tableBorder, children: [new Paragraph(m.lokasi_tujuan || '')] }),
                    ],
                  });
                }
              ),
            ],
          }),

          new Paragraph({ spacing: { before: 180 } }),

          // Section D Title
          new Paragraph({
            children: [
              new TextRun({ text: 'D. PERSONIL PELAKSANA LAPANGAN', bold: true, size: 20 }),
            ],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'No', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Tugas / Jabatan', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Cacah', bold: true })] })] }),
                  new TableCell({ borders: tableBorder, children: [new Paragraph({ children: [new TextRun({ text: 'Lokasi', bold: true })] })] }),
                ],
              }),
              ...(report.personil || []).map(
                (p, i) =>
                  new TableRow({
                    children: [
                      new TableCell({ borders: tableBorder, children: [new Paragraph(String(p.no || i + 1))] }),
                      new TableCell({ borders: tableBorder, children: [new Paragraph(p.tugas_jabatan || '')] }),
                      new TableCell({ borders: tableBorder, children: [new Paragraph(String(p.cacah || ''))] }),
                      new TableCell({ borders: tableBorder, children: [new Paragraph(p.lokasi || '')] }),
                    ],
                  })
              ),
            ],
          }),

          new Paragraph({ spacing: { before: 180 } }),

          // Section G: Cuaca
          new Paragraph({
            children: [
              new TextRun({ text: 'G. CUACA & JAM KERJA', bold: true, size: 20 }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: 'Jam Kerja: ', bold: true }),
              new TextRun(report.cuaca?.jam_kerja || '08:00 - 17:00 WIB'),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({ text: 'Kondisi Cuaca: ', bold: true }),
              new TextRun(report.cuaca?.kondisi_cuaca || 'Cerah / Berawan'),
            ],
          }),

          new Paragraph({ spacing: { before: 240 } }),

          // 3 Column Signatures Table
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [
              new TableRow({
                children: [
                  new TableCell({
                    borders: tableBorder,
                    children: [
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Menyetujui :', bold: true })] }),
                      new Paragraph({ alignment: AlignmentType.CENTER, text: report.signers?.menyetujui_jabatan || 'Pejabat Pembuat Komitmen (PPK)' }),
                      new Paragraph({ alignment: AlignmentType.CENTER, text: report.signers?.menyetujui_instansi || 'DINAS KESEHATAN KAB. MALANG' }),
                      new Paragraph({ spacing: { before: 600 } }),
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: report.signers?.menyetujui_nama || 'Faisal Shodiq, SKM', bold: true })] }),
                      new Paragraph({ alignment: AlignmentType.CENTER, text: report.signers?.menyetujui_nip || 'NIP 198104302010011020' }),
                    ],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Diperiksa :', bold: true })] }),
                      new Paragraph({ alignment: AlignmentType.CENTER, text: report.signers?.diperiksa_jabatan || 'Direktur' }),
                      new Paragraph({ alignment: AlignmentType.CENTER, text: report.signers?.diperiksa_instansi || 'CV. ROYAL CONSULTANT' }),
                      new Paragraph({ spacing: { before: 600 } }),
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: report.signers?.diperiksa_nama || 'Dedi Murdianto', bold: true })] }),
                      new Paragraph({ alignment: AlignmentType.CENTER, text: report.signers?.diperiksa_subjabatan || 'Direktur' }),
                    ],
                  }),
                  new TableCell({
                    borders: tableBorder,
                    children: [
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'Diajukan Oleh :', bold: true })] }),
                      new Paragraph({ alignment: AlignmentType.CENTER, text: report.signers?.diajukan_jabatan || 'Direktur' }),
                      new Paragraph({ alignment: AlignmentType.CENTER, text: report.signers?.diajukan_instansi || 'PT. FAIRA YUMN ATMAJAYA' }),
                      new Paragraph({ spacing: { before: 600 } }),
                      new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: report.signers?.diajukan_nama || 'Handrian Putra A.', bold: true })] }),
                      new Paragraph({ alignment: AlignmentType.CENTER, text: report.signers?.diajukan_subjabatan || 'Direktur' }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const filename = `Laporan_Harian_No_${(report.no_urut || '001')}.docx`;
  saveAs(blob, filename);
}

// BAP DOCX export
export async function exportBapDocx(bap: BapDocument) {
  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: { top: 720, right: 720, bottom: 720, left: 720 },
          },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: 'BERITA ACARA PEMERIKSAAN',
                bold: true,
                size: 26,
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [
              new TextRun({
                text: `NOMOR: ${bap.nomor_bap}`,
                bold: true,
                size: 20,
              }),
            ],
          }),
          new Paragraph({ spacing: { before: 180 } }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Pekerjaan: ${bap.nama_pekerjaan || 'Pekerjaan Lapangan'}`,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Pihak Pertama: ${bap.pihak_pertama_nama || ''} (${bap.pihak_pertama_perusahaan || ''})`,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Pihak Kedua: ${bap.pihak_kedua_nama || ''} (${bap.pihak_kedua_perusahaan || 'PT. FAIRA YUMN ATMAJAYA'})`,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Nominal: ${bap.nominal || ''} (${bap.nominal_terbilang || ''})`,
              }),
            ],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  const filename = `BAP_${bap.nomor_bap.replace(/[^a-z0-9]/gi, '_')}.docx`;
  saveAs(blob, filename);
}
