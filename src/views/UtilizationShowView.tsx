import React from 'react';
import { ArrowLeft, Printer, FileSpreadsheet, Layers } from 'lucide-react';
import { UtilizationReport } from '../types';
import { exportUtilizationExcel } from '../utils/exportExcel';

interface UtilizationShowViewProps {
  utilization: UtilizationReport;
  navigate: (route: string, id?: string) => void;
}

export const UtilizationShowView: React.FC<UtilizationShowViewProps> = ({
  utilization,
  navigate,
}) => {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 bg-[#111827] p-3.5 rounded-xl border border-slate-800 shadow-md print:hidden">
        <button
          onClick={() => navigate('utilization.index')}
          className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-300 hover:text-white bg-slate-900 border border-slate-700/80 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>ESC // KEMBALI KE RIWAYAT</span>
        </button>

        <div className="flex items-center gap-2">
          <button
            onClick={() => exportUtilizationExcel(utilization)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-mono font-bold uppercase transition-all cursor-pointer"
          >
            <span className="font-mono font-black text-xs">E</span>
            <span>EXCEL (.XLSX)</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-mono font-bold uppercase transition-all cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>CETAK LAPORAN</span>
          </button>
        </div>
      </div>

      {/* Main Document Content */}
      <div className="bg-[#111827] rounded-xl border border-slate-800 shadow-md p-5 sm:p-8 space-y-6 print:shadow-none print:border-none print:p-0 print:bg-white print:text-black">
        {/* Document Header */}
        <div className="border-b-2 border-slate-700 pb-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-[11px] font-mono font-bold tracking-widest text-sky-400 uppercase">
                PT PGAS TELEKOMUNIKASI NUSANTARA
              </div>
              <h1 className="text-base sm:text-lg font-mono font-bold text-slate-100 mt-0.5 uppercase tracking-wide">
                {utilization.judul}
              </h1>
            </div>
            <div className="text-right">
              <span className="inline-block px-2.5 py-1 bg-slate-900 border border-slate-700 text-amber-300 text-xs font-mono font-bold rounded">
                PERIODE:{' '}
                {new Date(utilization.periode_mulai).toLocaleDateString(
                  'id-ID',
                  { day: 'numeric', month: 'short', year: 'numeric' }
                )}{' '}
                -{' '}
                {new Date(utilization.periode_selesai).toLocaleDateString(
                  'id-ID',
                  { day: 'numeric', month: 'short', year: 'numeric' }
                )}
              </span>
            </div>
          </div>
        </div>

        {/* Sections */}
        <div className="space-y-6">
          {utilization.sections.map((section, sIdx) => (
            <div key={section.id} className="space-y-3">
              {/* Section Header Box */}
              <div
                className="px-3.5 py-1.5 text-white font-mono font-bold text-xs uppercase rounded shadow-xs flex items-center justify-between"
                style={{ backgroundColor: section.warna_header || '#FFA500' }}
              >
                <span>{section.nama_section}</span>
                <span className="text-[10px] font-mono font-normal opacity-90">
                  SECTION #{sIdx + 1}
                </span>
              </div>

              {/* Items Grid (Graphs) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {section.items.map((item, iIdx) => (
                  <div
                    key={item.id}
                    className="border border-slate-800 rounded-lg overflow-hidden bg-slate-950/80 shadow-xs space-y-2 p-3"
                  >
                    {/* Graph Visual */}
                    <div className="h-40 bg-slate-900 rounded overflow-hidden flex items-center justify-center border border-slate-800">
                      {item.gambar_graph ? (
                        <img
                          src={item.gambar_graph}
                          alt={item.label}
                          className="max-h-full max-w-full object-contain"
                        />
                      ) : (
                        <div className="text-slate-500 text-xs font-mono">
                          (TIDAK ADA GAMBAR GRAFIK)
                        </div>
                      )}
                    </div>

                    {/* Label */}
                    <div className="font-mono font-bold text-xs text-slate-200 border-b border-slate-800 pb-1">
                      {item.label || `INTERFACE #${iIdx + 1}`}
                    </div>

                    {/* Traffic Stats Row */}
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                      <div className="bg-emerald-950/30 border border-emerald-500/30 p-1.5 rounded">
                        <span className="text-[9px] font-bold text-emerald-400 uppercase block">
                          INBOUND
                        </span>
                        <span className="font-bold text-emerald-300 font-mono text-xs">
                          {item.inbound_value.toLowerCase().includes('mbps') ||
                          item.inbound_value.toLowerCase().includes('gbps')
                            ? item.inbound_value
                            : `${item.inbound_value} Mbps`}
                        </span>
                      </div>
                      <div className="bg-sky-950/30 border border-sky-500/30 p-1.5 rounded">
                        <span className="text-[9px] font-bold text-sky-400 uppercase block">
                          OUTBOUND
                        </span>
                        <span className="font-bold text-sky-300 font-mono text-xs">
                          {item.outbound_value.toLowerCase().includes('mbps') ||
                          item.outbound_value.toLowerCase().includes('gbps')
                            ? item.outbound_value
                            : `${item.outbound_value} Mbps`}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Summaries Table */}
              {section.summaries && section.summaries.length > 0 && (
                <div className="pt-1">
                  <div className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1.5">
                    SUMMARY REKAPITULASI:
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse border border-slate-800 text-xs font-mono">
                      <thead>
                        <tr>
                          {section.summaries.map((sum) => (
                            <th
                              key={sum.id}
                              colSpan={2}
                              className="bg-amber-500/20 text-amber-300 font-bold p-1.5 text-center border border-slate-800 uppercase text-[11px]"
                            >
                              {sum.kategori}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          {section.summaries.map((sum) => (
                            <React.Fragment key={`in-${sum.id}`}>
                              <td className="p-1.5 bg-slate-900 font-semibold text-slate-400 border border-slate-800 w-24 text-[10px]">
                                INBOUND
                              </td>
                              <td className="p-1.5 font-bold text-emerald-400 border border-slate-800 text-center font-mono text-xs">
                                {sum.inbound_value}
                              </td>
                            </React.Fragment>
                          ))}
                        </tr>
                        <tr>
                          {section.summaries.map((sum) => (
                            <React.Fragment key={`out-${sum.id}`}>
                              <td className="p-1.5 bg-slate-900 font-semibold text-slate-400 border border-slate-800 w-24 text-[10px]">
                                OUTBOUND
                              </td>
                              <td className="p-1.5 font-bold text-sky-400 border border-slate-800 text-center font-mono text-xs">
                                {sum.outbound_value}
                              </td>
                            </React.Fragment>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-800 text-right text-[11px] font-mono text-slate-500">
          Laporan dibuat secara otomatis melalui Gasnet Utilization Report Engine •{' '}
          {new Date(utilization.created_at).toLocaleDateString('id-ID', {
            day: 'numeric',
            month: 'long',
            year: 'numeric',
          })}
        </div>
      </div>
    </div>
  );
};
