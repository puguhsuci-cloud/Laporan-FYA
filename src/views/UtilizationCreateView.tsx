import React, { useState } from 'react';
import {
  ArrowLeft,
  Save,
  Plus,
  Trash2,
  Upload,
  Activity,
  Layers,
  Palette,
  Image as ImageIcon,
} from 'lucide-react';
import {
  UtilizationReport,
  UtilizationSection,
  UtilizationItem,
  UtilizationSummary,
} from '../types';

interface UtilizationCreateViewProps {
  navigate: (route: string, id?: string) => void;
  onSaveUtilization: (report: UtilizationReport) => void;
}

export const UtilizationCreateView: React.FC<UtilizationCreateViewProps> = ({
  navigate,
  onSaveUtilization,
}) => {
  const [judul, setJudul] = useState(
    'LAPORAN UTILISASI TRAFFIC LINK BACKBONE BULANAN'
  );
  const [periodeMulai, setPeriodeMulai] = useState(
    new Date(new Date().getFullYear(), new Date().getMonth(), 1)
      .toISOString()
      .slice(0, 10)
  );
  const [periodeSelesai, setPeriodeSelesai] = useState(
    new Date(new Date().getFullYear(), new Date().getMonth() + 1, 0)
      .toISOString()
      .slice(0, 10)
  );

  const [sections, setSections] = useState<UtilizationSection[]>([
    {
      id: `sec-${Date.now()}-1`,
      nama_section: 'CYBER DATA CENTER - JAKARTA',
      warna_header: '#FFA500',
      urutan: 0,
      items: [
        {
          id: `item-${Date.now()}-1`,
          label: 'IPTR (Transit Global)',
          inbound_value: '2500 Mbps',
          outbound_value: '967 Mbps',
          urutan: 0,
        },
      ],
      summaries: [
        {
          id: `sum-${Date.now()}-1`,
          kategori: 'TOTAL PGAS-IX',
          inbound_value: '2500 Mbps',
          outbound_value: '967 Mbps',
        },
      ],
    },
  ]);

  // Section handlers
  const handleAddSection = () => {
    setSections((prev) => [
      ...prev,
      {
        id: `sec-${Date.now()}`,
        nama_section: 'NAMA POP / SITE BARU',
        warna_header: '#0284C7',
        urutan: prev.length,
        items: [
          {
            id: `item-${Date.now()}`,
            label: 'Interface Port 1',
            inbound_value: '1000 Mbps',
            outbound_value: '500 Mbps',
            urutan: 0,
          },
        ],
        summaries: [
          {
            id: `sum-${Date.now()}`,
            kategori: 'TOTAL SUMMARY',
            inbound_value: '1000 Mbps',
            outbound_value: '500 Mbps',
          },
        ],
      },
    ]);
  };

  const handleRemoveSection = (sIdx: number) => {
    if (sections.length <= 1) return;
    setSections((prev) => prev.filter((_, idx) => idx !== sIdx));
  };

  const handleSectionChange = (
    sIdx: number,
    field: keyof UtilizationSection,
    value: any
  ) => {
    setSections((prev) => {
      const copy = [...prev];
      copy[sIdx] = { ...copy[sIdx], [field]: value };
      return copy;
    });
  };

  // Item handlers
  const handleAddItem = (sIdx: number) => {
    setSections((prev) => {
      const copy = [...prev];
      const targetSec = copy[sIdx];
      const newItems = [
        ...targetSec.items,
        {
          id: `item-${Date.now()}`,
          label: 'Interface Baru',
          inbound_value: '0 Mbps',
          outbound_value: '0 Mbps',
          urutan: targetSec.items.length,
        },
      ];
      copy[sIdx] = { ...targetSec, items: newItems };
      return copy;
    });
  };

  const handleRemoveItem = (sIdx: number, iIdx: number) => {
    setSections((prev) => {
      const copy = [...prev];
      const targetSec = copy[sIdx];
      if (targetSec.items.length <= 1) return prev;
      const newItems = targetSec.items.filter((_, idx) => idx !== iIdx);
      copy[sIdx] = { ...targetSec, items: newItems };
      return copy;
    });
  };

  const handleItemChange = (
    sIdx: number,
    iIdx: number,
    field: keyof UtilizationItem,
    value: any
  ) => {
    setSections((prev) => {
      const copy = [...prev];
      const targetSec = copy[sIdx];
      const newItems = [...targetSec.items];
      newItems[iIdx] = { ...newItems[iIdx], [field]: value };
      copy[sIdx] = { ...targetSec, items: newItems };
      return copy;
    });
  };

  // Item Graph Image Upload Handler
  const handleItemImageUpload = (
    sIdx: number,
    iIdx: number,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const dataUrl = ev.target?.result as string;
      if (dataUrl) {
        handleItemChange(sIdx, iIdx, 'gambar_graph', dataUrl);
      }
    };
    reader.readAsDataURL(file);
  };

  // Summary handlers
  const handleAddSummary = (sIdx: number) => {
    setSections((prev) => {
      const copy = [...prev];
      const targetSec = copy[sIdx];
      const newSummaries = [
        ...targetSec.summaries,
        {
          id: `sum-${Date.now()}`,
          kategori: 'KATEGORI BARU',
          inbound_value: '0 Mbps',
          outbound_value: '0 Mbps',
        },
      ];
      copy[sIdx] = { ...targetSec, summaries: newSummaries };
      return copy;
    });
  };

  const handleRemoveSummary = (sIdx: number, sumIdx: number) => {
    setSections((prev) => {
      const copy = [...prev];
      const targetSec = copy[sIdx];
      const newSummaries = targetSec.summaries.filter(
        (_, idx) => idx !== sumIdx
      );
      copy[sIdx] = { ...targetSec, summaries: newSummaries };
      return copy;
    });
  };

  const handleSummaryChange = (
    sIdx: number,
    sumIdx: number,
    field: keyof UtilizationSummary,
    value: any
  ) => {
    setSections((prev) => {
      const copy = [...prev];
      const targetSec = copy[sIdx];
      const newSummaries = [...targetSec.summaries];
      newSummaries[sumIdx] = { ...newSummaries[sumIdx], [field]: value };
      copy[sIdx] = { ...targetSec, summaries: newSummaries };
      return copy;
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!judul.trim()) {
      alert('Mohon isi judul laporan.');
      return;
    }

    const newReport: UtilizationReport = {
      id: `util-${Date.now()}`,
      judul: judul,
      periode_mulai: periodeMulai,
      periode_selesai: periodeSelesai,
      sections: sections,
      created_at: new Date().toISOString(),
    };

    onSaveUtilization(newReport);
    navigate('utilization.show', newReport.id);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-4">
      {/* Top Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate('utilization.index')}
          className="flex items-center gap-1.5 text-xs font-mono font-semibold text-slate-300 hover:text-white bg-[#111827] border border-slate-800 px-3 py-1.5 rounded-lg shadow-xs transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>ESC // KEMBALI</span>
        </button>
        <h2 className="text-sm font-mono font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
          <Activity className="w-4 h-4 text-amber-400" />
          <span>BUAT UTILIZATION REPORT BARU</span>
        </h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Section 1: Data Laporan */}
        <div className="bg-[#111827] rounded-xl border border-slate-800 shadow-md p-4 sm:p-5 space-y-4">
          <div className="border-b border-slate-800 pb-2.5">
            <h3 className="font-mono font-bold text-slate-200 text-xs uppercase tracking-wider">
              1. INFORMASI LAPORAN &amp; PERIODE
            </h3>
            <p className="text-[11px] text-slate-400 font-mono">
              Isi judul laporan statistik utilisasi trafik dan rentang periode
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <div className="sm:col-span-3">
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">
                JUDUL LAPORAN <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                placeholder="Contoh: LAPORAN UTILISASI TRAFFIC LINK BACKBONE BULANAN"
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-950/70 text-xs font-mono text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500 uppercase"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">
                PERIODE MULAI <span className="text-rose-400">*</span>
              </label>
              <input
                type="date"
                value={periodeMulai}
                onChange={(e) => setPeriodeMulai(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-950/70 text-xs font-mono text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>

            <div>
              <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider mb-1">
                PERIODE SELESAI <span className="text-rose-400">*</span>
              </label>
              <input
                type="date"
                value={periodeSelesai}
                onChange={(e) => setPeriodeSelesai(e.target.value)}
                required
                className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-950/70 text-xs font-mono text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500 focus:border-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Dynamic Sections & Graph Items */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-mono font-bold text-slate-200 text-xs uppercase tracking-wider flex items-center gap-2">
              <Layers className="w-4 h-4 text-amber-400" />
              <span>DAFTAR SECTION &amp; GRAFIK TRAFIK</span>
            </h3>
            <button
              type="button"
              onClick={handleAddSection}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/30 text-xs font-mono font-bold uppercase transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ TAMBAH SECTION</span>
            </button>
          </div>

          {sections.map((section, sIdx) => (
            <div
              key={section.id}
              className="bg-[#111827] rounded-xl border border-slate-800 shadow-md p-4 sm:p-5 space-y-4 relative"
            >
              {/* Section Header Editor */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
                <div className="flex items-center gap-2.5 flex-1 min-w-[240px]">
                  <div
                    className="w-5 h-5 rounded shadow-xs border border-slate-700 shrink-0"
                    style={{ backgroundColor: section.warna_header }}
                  />
                  <input
                    type="text"
                    value={section.nama_section}
                    onChange={(e) =>
                      handleSectionChange(sIdx, 'nama_section', e.target.value)
                    }
                    placeholder="Nama Section (misal: CYBER DATA CENTER - JAKARTA)"
                    required
                    className="flex-1 font-mono font-bold text-xs text-slate-100 px-3 py-1.5 rounded-lg border border-slate-700 bg-slate-950/70 focus:outline-none focus:ring-1 focus:ring-amber-500 uppercase"
                  />
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                    <Palette className="w-3.5 h-3.5 text-slate-500" />
                    <span>COLOR:</span>
                    <input
                      type="color"
                      value={section.warna_header}
                      onChange={(e) =>
                        handleSectionChange(
                          sIdx,
                          'warna_header',
                          e.target.value
                        )
                      }
                      className="w-6 h-6 rounded cursor-pointer border border-slate-700 bg-transparent p-0"
                    />
                  </div>

                  {sections.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSection(sIdx)}
                      className="p-1 rounded border border-rose-500/30 text-rose-400 hover:bg-rose-500/20 transition-colors"
                      title="Hapus Section Ini"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Items / Graphs under this section */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                    GRAFIK INTERFACE TRAFIK ({section.items.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAddItem(sIdx)}
                    className="flex items-center gap-1 text-[11px] font-mono font-semibold text-sky-400 hover:text-sky-300 bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/20 px-2 py-1 rounded transition-colors cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>TAMBAH GRAFIK</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                  {section.items.map((item, iIdx) => (
                    <div
                      key={item.id}
                      className="bg-slate-950/70 rounded-lg border border-slate-800 p-3.5 space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-slate-400 uppercase">
                          INTERFACE #{iIdx + 1}
                        </span>
                        {section.items.length > 1 && (
                          <button
                            type="button"
                            onClick={() => handleRemoveItem(sIdx, iIdx)}
                            className="text-slate-500 hover:text-rose-400 p-0.5"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>

                      {/* Graph Image Upload or Preview */}
                      <div className="h-32 rounded-lg border border-dashed border-slate-700 bg-slate-900 overflow-hidden relative flex items-center justify-center">
                        {item.gambar_graph ? (
                          <>
                            <img
                              src={item.gambar_graph}
                              alt={item.label}
                              className="w-full h-full object-contain"
                            />
                            <label className="absolute bottom-2 right-2 bg-slate-950/80 border border-slate-700 text-slate-200 text-[10px] font-mono font-bold px-2 py-1 rounded cursor-pointer hover:bg-slate-900 transition-colors">
                              GANTI GAMBAR
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                  handleItemImageUpload(sIdx, iIdx, e)
                                }
                                className="hidden"
                              />
                            </label>
                          </>
                        ) : (
                          <label className="flex flex-col items-center justify-center cursor-pointer p-4 text-center">
                            <Upload className="w-5 h-5 text-slate-500 mb-1" />
                            <span className="text-[11px] font-mono font-bold text-amber-400">
                              UPLOAD GAMBAR GRAFIK TRAFIK
                            </span>
                            <span className="text-[10px] font-mono text-slate-500">
                              Format Cacti / MRTG / NMS screenshot
                            </span>
                            <input
                              type="file"
                              accept="image/*"
                              onChange={(e) =>
                                handleItemImageUpload(sIdx, iIdx, e)
                              }
                              className="hidden"
                            />
                          </label>
                        )}
                      </div>

                      <div>
                        <label className="block text-[10px] font-mono font-bold text-slate-400 uppercase mb-1">
                          LABEL INTERFACE
                        </label>
                        <input
                          type="text"
                          value={item.label}
                          onChange={(e) =>
                            handleItemChange(
                              sIdx,
                              iIdx,
                              'label',
                              e.target.value
                            )
                          }
                          placeholder="misal: IPTR (Transit Global)"
                          className="w-full px-2.5 py-1.5 rounded border border-slate-700 bg-slate-900 text-xs font-mono text-slate-200 focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-mono font-bold text-emerald-400 uppercase mb-1">
                            INBOUND
                          </label>
                          <input
                            type="text"
                            value={item.inbound_value}
                            onChange={(e) =>
                              handleItemChange(
                                sIdx,
                                iIdx,
                                'inbound_value',
                                e.target.value
                              )
                            }
                            placeholder="2500 Mbps"
                            className="w-full px-2.5 py-1.5 rounded border border-slate-700 bg-slate-900 text-xs font-mono text-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono font-bold text-sky-400 uppercase mb-1">
                            OUTBOUND
                          </label>
                          <input
                            type="text"
                            value={item.outbound_value}
                            onChange={(e) =>
                              handleItemChange(
                                sIdx,
                                iIdx,
                                'outbound_value',
                                e.target.value
                              )
                            }
                            placeholder="967 Mbps"
                            className="w-full px-2.5 py-1.5 rounded border border-slate-700 bg-slate-900 text-xs font-mono text-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-500"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Summaries under this section */}
              <div className="pt-3 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                    SUMMARY SECTION
                  </span>
                  <button
                    type="button"
                    onClick={() => handleAddSummary(sIdx)}
                    className="flex items-center gap-1 text-[11px] font-mono font-semibold text-amber-400 hover:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 px-2 py-1 rounded transition-colors cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                    <span>+ SUMMARY</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                  {section.summaries.map((summary, sumIdx) => (
                    <div
                      key={summary.id}
                      className="p-3 bg-slate-950/70 rounded-lg border border-slate-800 space-y-2 relative"
                    >
                      <button
                        type="button"
                        onClick={() => handleRemoveSummary(sIdx, sumIdx)}
                        className="absolute top-2 right-2 text-slate-500 hover:text-rose-400 p-0.5"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>

                      <div>
                        <label className="block text-[10px] font-mono font-bold text-amber-400 uppercase">
                          KATEGORI
                        </label>
                        <input
                          type="text"
                          value={summary.kategori}
                          onChange={(e) =>
                            handleSummaryChange(
                              sIdx,
                              sumIdx,
                              'kategori',
                              e.target.value
                            )
                          }
                          className="w-full px-2 py-1 rounded border border-slate-700 bg-slate-900 text-xs font-mono font-bold text-slate-200 uppercase focus:outline-none focus:ring-1 focus:ring-amber-500"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                        <div>
                          <label className="block text-[10px] text-emerald-400">
                            IN:
                          </label>
                          <input
                            type="text"
                            value={summary.inbound_value}
                            onChange={(e) =>
                              handleSummaryChange(
                                sIdx,
                                sumIdx,
                                'inbound_value',
                                e.target.value
                              )
                            }
                            className="w-full px-2 py-1 rounded border border-slate-700 bg-slate-900 font-mono text-xs text-emerald-400 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] text-sky-400">
                            OUT:
                          </label>
                          <input
                            type="text"
                            value={summary.outbound_value}
                            onChange={(e) =>
                              handleSummaryChange(
                                sIdx,
                                sumIdx,
                                'outbound_value',
                                e.target.value
                              )
                            }
                            className="w-full px-2 py-1 rounded border border-slate-700 bg-slate-900 font-mono text-xs text-sky-400 focus:outline-none focus:ring-1 focus:ring-sky-500"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => navigate('utilization.index')}
            className="px-4 py-2 rounded-lg border border-slate-700 text-xs font-mono font-bold text-slate-300 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            BATAL
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 px-5 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-white text-xs font-mono font-bold uppercase tracking-wider shadow-md shadow-amber-950 transition-all cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>SIMPAN &amp; LIHAT UTILIZATION REPORT</span>
          </button>
        </div>
      </form>
    </div>
  );
};
