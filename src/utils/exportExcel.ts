import * as XLSX from 'xlsx';
import { UtilizationReport } from '../types';

export function exportUtilizationExcel(util: UtilizationReport) {
  const wb = XLSX.utils.book_new();

  // Prepare sheet rows
  const rows: any[][] = [];

  // Title
  rows.push([util.judul.toUpperCase()]);
  rows.push([
    `Periode: ${new Date(util.periode_mulai).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })} - ${new Date(util.periode_selesai).toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })}`,
  ]);
  rows.push([]); // blank line

  util.sections.forEach((section, sIdx) => {
    rows.push([`SECTION: ${section.nama_section}`]);
    rows.push([]);

    // Graph items
    rows.push(['No', 'Label Interface', 'Trafik INBOUND', 'Trafik OUTBOUND']);
    section.items.forEach((item, iIdx) => {
      rows.push([
        iIdx + 1,
        item.label || '-',
        item.inbound_value.toLowerCase().includes('mbps') || item.inbound_value.toLowerCase().includes('gbps')
          ? item.inbound_value
          : `${item.inbound_value} Mbps`,
        item.outbound_value.toLowerCase().includes('mbps') || item.outbound_value.toLowerCase().includes('gbps')
          ? item.outbound_value
          : `${item.outbound_value} Mbps`,
      ]);
    });

    rows.push([]);

    // Summaries
    if (section.summaries && section.summaries.length > 0) {
      rows.push(['SUMMARY TABEL']);
      const headerRow = section.summaries.flatMap((sum) => [sum.kategori, '']);
      const inRow = section.summaries.flatMap((sum) => ['INBOUND', sum.inbound_value]);
      const outRow = section.summaries.flatMap((sum) => ['OUTBOUND', sum.outbound_value]);

      rows.push(headerRow);
      rows.push(inRow);
      rows.push(outRow);
    }

    rows.push([]);
    rows.push([]);
  });

  const ws = XLSX.utils.aoa_to_sheet(rows);

  // Set column widths
  ws['!cols'] = [
    { wch: 8 },
    { wch: 35 },
    { wch: 25 },
    { wch: 25 },
  ];

  XLSX.utils.book_append_sheet(wb, ws, 'Utilization Report');

  const filename = `Utilization_Report_${util.judul.replace(/[^a-z0-9]/gi, '_')}.xlsx`;
  XLSX.writeFile(wb, filename);
}
