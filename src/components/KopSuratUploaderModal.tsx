import React, { useState, useRef } from 'react';
import {
  Upload,
  X,
  CheckCircle2,
  Trash2,
  Image as ImageIcon,
  AlertCircle,
  HelpCircle,
} from 'lucide-react';
import { storage } from '../utils/storage';

interface KopSuratUploaderModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaved: () => void;
}

export const KopSuratUploaderModal: React.FC<KopSuratUploaderModalProps> = ({
  isOpen,
  onClose,
  onSaved,
}) => {
  const currentSettings = storage.getCompanySettings();
  const [previewUrl, setPreviewUrl] = useState<string | null>(
    currentSettings.kop_surat_image
  );
  const [fileName, setFileName] = useState<string>('');
  const [fileSize, setFileSize] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const processFile = (file: File) => {
    setError(null);
    if (!file.type.match(/^image\/(jpeg|jpg|png|webp)$/i)) {
      setError('Format file harus berformat JPG, JPEG, PNG, atau WEBP.');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setError('Ukuran file maksimal 5 MB.');
      return;
    }

    setFileName(file.name);
    setFileSize((file.size / 1024).toFixed(1) + ' KB');

    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setPreviewUrl(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleSave = () => {
    storage.setKopSuratImage(previewUrl);
    onSaved();
  };

  const handleRemove = () => {
    setPreviewUrl(null);
    setFileName('');
    setFileSize('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-[#111827] border border-slate-700 rounded-2xl w-full max-w-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200 text-slate-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-sky-500/20 text-sky-400 flex items-center justify-center border border-sky-500/30">
              <Upload className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100 font-mono">
                PENGATURAN KOP SURAT (FILE JPG)
              </h3>
              <p className="text-xs text-slate-400">
                PT. FAIRA YUMN ATMAJAYA
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-4">
          <p className="text-xs text-slate-300">
            Upload file gambar Kop Surat (format JPG/PNG). Gambar akan secara otomatis disesuaikan ukurannya secara proporsional di bagian atas Laporan Harian, Request For Work (RFW), dan ekspor dokumen.
          </p>

          {/* Drag and drop upload zone */}
          <div
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => fileInputRef.current?.click()}
            className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
              isDragging
                ? 'border-sky-500 bg-sky-500/10'
                : 'border-slate-700 hover:border-slate-500 bg-slate-900/40'
            }`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/jpeg,image/jpg,image/png,image/webp"
              className="hidden"
            />
            <div className="flex flex-col items-center justify-center gap-2">
              <div className="w-12 h-12 rounded-full bg-sky-500/10 text-sky-400 flex items-center justify-center border border-sky-500/20">
                <Upload className="w-6 h-6" />
              </div>
              <div className="font-semibold text-xs text-slate-200">
                Klik untuk memilih file JPG atau seret gambar ke sini
              </div>
              <p className="text-[11px] text-slate-400">
                Format yang didukung: JPG, JPEG, PNG (Maks 5 MB). Rekomendasi rasio: lebar landscape (mis. 1200 x 200 px).
              </p>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Preview Box */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-300 font-mono">
                PREVIEW KOP SURAT DI DOKUMEN:
              </span>
              {previewUrl && (
                <button
                  type="button"
                  onClick={handleRemove}
                  className="flex items-center gap-1 text-rose-400 hover:text-rose-300 font-mono text-[11px] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Hapus &amp; Gunakan Kop Default</span>
                </button>
              )}
            </div>

            <div className="p-4 bg-white rounded-xl border border-slate-300 min-h-[100px] flex items-center justify-center overflow-hidden">
              {previewUrl ? (
                <div className="w-full flex flex-col items-center">
                  <img
                    src={previewUrl}
                    alt="Preview Kop Surat"
                    className="w-full max-h-24 object-contain mx-auto"
                  />
                  {fileName && (
                    <span className="mt-2 text-[10px] text-slate-500 font-mono">
                      {fileName} ({fileSize})
                    </span>
                  )}
                </div>
              ) : (
                <div className="text-center py-3 text-slate-400 text-xs">
                  <ImageIcon className="w-8 h-8 mx-auto mb-1 opacity-40 text-slate-600" />
                  <span>Belum ada gambar kop kustom. Kop default PT. FAIRA YUMN ATMAJAYA akan digunakan.</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-slate-800 bg-slate-900/60 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-xs font-mono font-medium text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="flex items-center gap-1.5 px-5 py-2 rounded-lg text-xs font-mono font-bold bg-sky-600 hover:bg-sky-500 text-white shadow-lg shadow-sky-950 transition-all cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Simpan &amp; Terapkan Kop Surat</span>
          </button>
        </div>
      </div>
    </div>
  );
};
