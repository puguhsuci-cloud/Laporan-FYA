import React, { useState, useMemo } from 'react';
import { Search, X, Check, Plus, Tag, Layers, Sparkles } from 'lucide-react';
import {
  standardMataPembayaranList,
  mataPembayaranKategoriList,
  MataPembayaranItem,
} from '../data/mataPembayaranData';

interface MataPembayaranPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (item: {
    no_mata_pembayaran: string;
    uraian_pekerjaan: string;
    satuan?: string;
  }) => void;
  initialCode?: string;
  initialName?: string;
  title?: string;
}

export const MataPembayaranPickerModal: React.FC<MataPembayaranPickerModalProps> = ({
  isOpen,
  onClose,
  onSelect,
  initialCode = '',
  initialName = '',
  title = 'Pilih No. Mata Pembayaran & Uraian Pekerjaan',
}) => {
  const [activeTab, setActiveTab] = useState<'standard' | 'custom'>('standard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('SEMUA KATEGORI');

  // Custom Form state
  const [customCode, setCustomCode] = useState(initialCode);
  const [customName, setCustomName] = useState(initialName);
  const [customSatuan, setCustomSatuan] = useState('m2');

  const filteredItems = useMemo(() => {
    return standardMataPembayaranList.filter((item) => {
      const matchCat =
        selectedCategory === 'SEMUA KATEGORI' || item.kategori === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        !q ||
        item.no_mata_pembayaran.toLowerCase().includes(q) ||
        item.uraian_pekerjaan.toLowerCase().includes(q) ||
        item.kategori.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [searchQuery, selectedCategory]);

  if (!isOpen) return null;

  const handleSelectStandard = (item: MataPembayaranItem) => {
    onSelect({
      no_mata_pembayaran: item.no_mata_pembayaran,
      uraian_pekerjaan: item.uraian_pekerjaan,
      satuan: item.satuan,
    });
    onClose();
  };

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customCode.trim() || !customName.trim()) {
      alert('Mohon lengkapi No. Mata Pembayaran dan Uraian Pekerjaan');
      return;
    }
    onSelect({
      no_mata_pembayaran: customCode.trim(),
      uraian_pekerjaan: customName.trim(),
      satuan: customSatuan.trim() || 'Ls',
    });
    onClose();
  };

  return (
    <div
      id="mata-pembayaran-picker-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="bg-[#0f172a] border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-400">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                {title}
              </h3>
              <p className="text-xs text-slate-400">
                Referensi Standar AHSP &amp; Mata Pembayaran Pekerjaan Konstruksi PT. FAIRA YUMN ATMAJAYA
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector */}
        <div className="flex border-b border-slate-800 bg-slate-900/60 px-6 pt-3 gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('standard')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-t-lg transition-all cursor-pointer ${
              activeTab === 'standard'
                ? 'bg-slate-800 text-sky-400 border-t-2 border-sky-500 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Katalog No. Mata Pembayaran Standar ({standardMataPembayaranList.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('custom')}
            className={`flex items-center gap-2 px-4 py-2.5 text-xs font-bold rounded-t-lg transition-all cursor-pointer ${
              activeTab === 'custom'
                ? 'bg-slate-800 text-amber-400 border-t-2 border-amber-500 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/40'
            }`}
          >
            <Plus className="w-3.5 h-3.5" />
            <span>+ Input Custom Mata Pembayaran</span>
          </button>
        </div>

        {/* Tab Body */}
        {activeTab === 'standard' ? (
          <div className="p-6 flex flex-col flex-1 overflow-hidden space-y-4">
            {/* Search & Category Filter */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                <input
                  type="text"
                  placeholder="Cari kode (misal: 2.2.1, 3.6.4) atau nama pekerjaan (beton, bata, pipa, kabel)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-2.5 text-slate-400 hover:text-white text-xs"
                  >
                    Clear
                  </button>
                )}
              </div>

              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="bg-slate-900 border border-slate-700 rounded-xl text-xs px-3 py-2 text-slate-200 focus:outline-none focus:border-sky-500"
              >
                {mataPembayaranKategoriList.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Item List */}
            <div className="flex-1 overflow-y-auto space-y-2 pr-1 max-h-[50vh]">
              {filteredItems.length === 0 ? (
                <div className="text-center py-12 text-slate-400 bg-slate-900/40 rounded-xl border border-dashed border-slate-800">
                  <Tag className="w-8 h-8 mx-auto text-slate-600 mb-2" />
                  <p className="text-sm font-medium">Tidak ada mata pembayaran yang cocok</p>
                  <p className="text-xs text-slate-500 mt-1">
                    Coba kata kunci lain atau beralih ke tab <b>"+ Input Custom"</b> untuk mengetik manual.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCustomName(searchQuery);
                      setActiveTab('custom');
                    }}
                    className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold hover:bg-amber-500/30 transition-all cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Gunakan Sebagai Custom Mata Pembayaran</span>
                  </button>
                </div>
              ) : (
                filteredItems.map((item) => (
                  <div
                    key={item.no_mata_pembayaran}
                    onClick={() => handleSelectStandard(item)}
                    className="p-3 bg-slate-900/70 hover:bg-slate-800 border border-slate-800 hover:border-sky-500/50 rounded-xl cursor-pointer transition-all flex items-start justify-between gap-4 group"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/30 text-xs font-mono font-bold">
                          {item.no_mata_pembayaran}
                        </span>
                        <span className="text-[10px] uppercase tracking-wider font-semibold text-slate-400 bg-slate-800/80 px-2 py-0.5 rounded">
                          {item.kategori}
                        </span>
                        <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded">
                          Satuan: {item.satuan}
                        </span>
                      </div>
                      <p className="text-xs text-slate-200 group-hover:text-white font-medium line-clamp-2">
                        {item.uraian_pekerjaan}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      {item.harga_satuan && (
                        <div className="text-[11px] font-mono text-slate-400">
                          {item.harga_satuan}
                        </div>
                      )}
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold text-sky-400 group-hover:text-sky-300 mt-1 opacity-80 group-hover:opacity-100">
                        <Check className="w-3.5 h-3.5" />
                        Pilih
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ) : (
          <form onSubmit={handleApplyCustom} className="p-6 space-y-4 overflow-y-auto">
            <div className="bg-amber-500/10 border border-amber-500/30 p-3 rounded-xl flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <p className="text-xs text-amber-200">
                Gunakan form ini jika item pekerjaan proyek Anda memiliki kode penomoran khusus, analisa tersendiri, atau tidak tercantum dalam katalog standar.
              </p>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                No. Mata Pembayaran <span className="text-rose-400">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Contoh: 1.1.1.1, 2.2.A, Div.3.1, SPEK-04"
                value={customCode}
                onChange={(e) => setCustomCode(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs font-mono text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Uraian / Jenis Pekerjaan <span className="text-rose-400">*</span>
              </label>
              <textarea
                required
                rows={3}
                placeholder="Contoh: Pekerjaan Pemasangan Dinding Partisi Gypsum 12mm Rangka Metal Furing..."
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  Satuan (Unit)
                </label>
                <input
                  type="text"
                  placeholder="Contoh: m2, m3, m', kg, Ls, titik, unit, zak, buah"
                  value={customSatuan}
                  onChange={(e) => setCustomSatuan(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-500 focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-xl text-xs transition-all shadow-md shadow-amber-500/20 cursor-pointer flex items-center justify-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  <span>Terapkan Custom No. Mata Pembayaran</span>
                </button>
              </div>
            </div>
          </form>
        )}

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-950/70 flex items-center justify-between text-xs text-slate-400">
          <span>
            {activeTab === 'standard'
              ? `Menampilkan ${filteredItems.length} dari ${standardMataPembayaranList.length} item standar`
              : 'Mode Input Kustom'}
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium transition-colors cursor-pointer"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
