import React, { useState, useMemo } from 'react';
import { Search, X, Check, Plus, Truck, Layers } from 'lucide-react';
import {
  standardMaterialAlatKatalogList,
  materialAlatKategoriList,
  MaterialAlatKatalogItem,
} from '../data/materialAlatKatalogData';

interface MaterialAlatPickerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (item: { jenis: string; satuan: string }) => void;
  initialJenis?: string;
  initialSatuan?: string;
  title?: string;
}

export const MaterialAlatPickerModal: React.FC<MaterialAlatPickerModalProps> = ({
  isOpen,
  onClose,
  onSelect,
  initialJenis = '',
  initialSatuan = '',
  title = 'Pilih Bahan / Peralatan dari Katalog Reference',
}) => {
  const [activeTab, setActiveTab] = useState<'standard' | 'custom'>('standard');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('SEMUA KATEGORI');

  // Custom Form state
  const [customJenis, setCustomJenis] = useState(initialJenis);
  const [customSatuan, setCustomSatuan] = useState(initialSatuan || 'm3');

  const filteredItems = useMemo(() => {
    return standardMaterialAlatKatalogList.filter((item) => {
      const matchCat =
        selectedCategory === 'SEMUA KATEGORI' || item.kategori === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        !q ||
        item.jenis.toLowerCase().includes(q) ||
        item.satuan.toLowerCase().includes(q) ||
        item.kategori.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [searchQuery, selectedCategory]);

  if (!isOpen) return null;

  const handleSelectStandard = (item: MaterialAlatKatalogItem) => {
    onSelect({
      jenis: item.jenis,
      satuan: item.satuan,
    });
    onClose();
  };

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customJenis.trim()) {
      alert('Mohon isi nama Jenis Bahan / Peralatan');
      return;
    }
    onSelect({
      jenis: customJenis.trim(),
      satuan: customSatuan.trim() || 'Unit',
    });
    onClose();
  };

  return (
    <div
      id="material-alat-picker-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-in fade-in duration-200"
    >
      <div className="bg-[#0f172a] border border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-slate-100">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                {title}
              </h3>
              <p className="text-xs text-slate-400">
                Referensi Katalog Harga Satuan Upah, Material, &amp; Sewa Peralatan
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

        {/* Tab Toggle */}
        <div className="flex border-b border-slate-800 bg-slate-900/60 px-6 pt-3 gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('standard')}
            className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'standard'
                ? 'border-amber-500 text-amber-400 bg-slate-800/80'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Layers className="w-4 h-4" />
            Pilih dari Katalog ({standardMaterialAlatKatalogList.length} Item)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('custom')}
            className={`px-4 py-2 text-xs font-semibold rounded-t-lg transition-colors border-b-2 flex items-center gap-2 ${
              activeTab === 'custom'
                ? 'border-amber-500 text-amber-400 bg-slate-800/80'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            <Plus className="w-4 h-4" />
            Input Manual / Kustom
          </button>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {activeTab === 'standard' ? (
            <>
              {/* Search & Category Filter */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 absolute left-3 top-3 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari jenis bahan / peralatan / satuan..."
                    className="w-full pl-9 pr-4 py-2 text-xs bg-slate-900 border border-slate-700 rounded-lg text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-2.5 text-slate-400 hover:text-slate-200"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="w-full sm:w-64">
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-amber-500"
                  >
                    {materialAlatKategoriList.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Items Table */}
              <div className="border border-slate-800 rounded-xl overflow-hidden bg-slate-900/40">
                <div className="max-h-[50vh] overflow-y-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-900 sticky top-0 border-b border-slate-800 text-slate-400 text-[11px]">
                      <tr>
                        <th className="p-3">Jenis Bahan / Peralatan</th>
                        <th className="p-3 w-32">Kategori</th>
                        <th className="p-3 w-24 text-center">Satuan</th>
                        <th className="p-3 w-24 text-center">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60">
                      {filteredItems.length > 0 ? (
                        filteredItems.map((item, index) => (
                          <tr
                            key={index}
                            className="hover:bg-amber-500/10 transition-colors group cursor-pointer"
                            onClick={() => handleSelectStandard(item)}
                          >
                            <td className="p-3 font-semibold text-slate-200 group-hover:text-amber-300">
                              {item.jenis}
                            </td>
                            <td className="p-3 text-slate-400 text-[11px]">
                              <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-300 border border-slate-700">
                                {item.kategori}
                              </span>
                            </td>
                            <td className="p-3 text-center font-mono font-bold text-amber-400">
                              {item.satuan}
                            </td>
                            <td className="p-3 text-center">
                              <button
                                type="button"
                                className="px-2.5 py-1 text-[11px] bg-amber-500/20 text-amber-300 rounded border border-amber-500/30 group-hover:bg-amber-500 group-hover:text-slate-950 font-bold transition-all flex items-center justify-center gap-1 mx-auto"
                              >
                                <Check className="w-3 h-3" />
                                Pilih
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4} className="p-8 text-center text-slate-500">
                            Tidak ada item katalog yang sesuai dengan kueri pencarian "{searchQuery}"
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          ) : (
            <form onSubmit={handleApplyCustom} className="space-y-4 max-w-xl mx-auto py-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">
                  Nama Jenis Bahan / Peralatan <span className="text-amber-400">*</span>
                </label>
                <input
                  type="text"
                  value={customJenis}
                  onChange={(e) => setCustomJenis(e.target.value)}
                  placeholder="Contoh: Semen Gresik PPC 40kg / Excavator PC200"
                  className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-300">
                  Satuan <span className="text-amber-400">*</span>
                </label>
                <input
                  type="text"
                  value={customSatuan}
                  onChange={(e) => setCustomSatuan(e.target.value)}
                  placeholder="Contoh: m3, zak, ton, buah, unit, lembar, liter, jam, hari"
                  className="w-full px-3 py-2 text-xs bg-slate-900 border border-slate-700 rounded-lg text-slate-100 focus:outline-none focus:border-amber-500"
                  required
                />
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-semibold bg-slate-800 text-slate-300 rounded-lg hover:bg-slate-700"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-xs font-bold bg-amber-500 text-slate-950 rounded-lg hover:bg-amber-400 flex items-center gap-1.5"
                >
                  <Check className="w-4 h-4" />
                  Gunakan Item Ini
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
