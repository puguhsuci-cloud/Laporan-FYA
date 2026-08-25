import React, { useState, useRef } from 'react';
import {
  Upload,
  FileText,
  Eye,
  Download,
  Trash2,
  Plus,
  CheckCircle2,
  Sparkles,
  Paperclip,
  HardDrive,
  Calendar,
  AlertCircle,
} from 'lucide-react';
import { DocumentAttachment } from '../types';
import {
  readFileAsBase64,
  createAttachmentFromFile,
  generateSampleShopDrawingPdf,
  generateSampleJmfPdf,
} from '../utils/pdfAttachmentUtils';
import { PdfPreviewModal } from './PdfPreviewModal';

interface PdfAttachmentUploaderProps {
  attachments: DocumentAttachment[];
  onChange: (attachments: DocumentAttachment[]) => void;
  projectName?: string;
  defaultCategory?: string;
  title?: string;
  description?: string;
  onAutoCheckDocument?: (category: string, title: string) => void;
}

const CATEGORY_PRESETS = [
  { key: 'GAMBAR_RENCANA', label: 'Gambar Rencana', color: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/30' },
  { key: 'GAMBAR_KERJA', label: 'Gambar Kerja / Shop Drawing', color: 'bg-sky-500/10 text-sky-400 border-sky-500/30' },
  { key: 'JMF_PENGECORAN', label: 'Job Mix Formula (JMF)', color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' },
  { key: 'UJI_TARIK_BAJA', label: 'Sertifikat Uji Tarik / Lab', color: 'bg-amber-500/10 text-amber-400 border-amber-500/30' },
  { key: 'BROSUR_MATERIAL', label: 'Brosur & Spesifikasi', color: 'bg-purple-500/10 text-purple-400 border-purple-500/30' },
  { key: 'DOKUMEN_LAIN', label: 'Dokumen Pendukung Lain', color: 'bg-slate-500/10 text-slate-400 border-slate-500/30' },
];

export const PdfAttachmentUploader: React.FC<PdfAttachmentUploaderProps> = ({
  attachments,
  onChange,
  projectName = 'Proyek Pembangunan',
  defaultCategory = 'GAMBAR_KERJA',
  title = 'Upload Lampiran Dokumen PDF',
  description = 'Unggah dokumen pendukung teknis dalam format PDF (Shop Drawing, JMF, Sertifikat Uji, dll)',
  onAutoCheckDocument,
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>(defaultCategory);
  const [customKeterangan, setCustomKeterangan] = useState('');
  const [previewingAttachment, setPreviewingAttachment] = useState<DocumentAttachment | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return '-';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleFiles = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setIsProcessing(true);

    const newItems: DocumentAttachment[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      try {
        const base64 = await readFileAsBase64(file);
        const itemTitle =
          customKeterangan.trim() ||
          file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');

        const attachment = createAttachmentFromFile(
          file,
          base64,
          selectedCategory,
          itemTitle
        );

        newItems.push(attachment);

        if (onAutoCheckDocument) {
          onAutoCheckDocument(selectedCategory, itemTitle);
        }
      } catch (err) {
        console.error('Gagal membaca file:', err);
      }
    }

    if (newItems.length > 0) {
      onChange([...attachments, ...newItems]);
      setCustomKeterangan('');
    }

    setIsProcessing(false);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRemove = (id: string) => {
    onChange(attachments.filter((a) => a.id !== id));
  };

  const handleDownload = (att: DocumentAttachment) => {
    const link = document.createElement('a');
    link.href = att.data_url;
    link.download = att.file_name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleAddSampleShopDrawing = () => {
    const sample = generateSampleShopDrawingPdf(projectName);
    onChange([...attachments, sample]);
    if (onAutoCheckDocument) {
      onAutoCheckDocument('GAMBAR_KERJA', sample.keterangan || sample.file_name);
    }
  };

  const handleAddSampleJmf = () => {
    const sample = generateSampleJmfPdf(projectName);
    onChange([...attachments, sample]);
    if (onAutoCheckDocument) {
      onAutoCheckDocument('JMF_PENGECORAN', sample.keterangan || sample.file_name);
    }
  };

  return (
    <div className="bg-[#111827] border border-slate-800 rounded-xl p-4 sm:p-5 space-y-4">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-slate-100 uppercase tracking-wider flex items-center gap-2">
              <span>{title}</span>
              {attachments.length > 0 && (
                <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 text-[10px] font-mono border border-sky-500/30">
                  {attachments.length} Dokumen
                </span>
              )}
            </h3>
            <p className="text-[11px] text-slate-400 mt-0.5">{description}</p>
          </div>
        </div>

        {/* Quick Sample Generators */}
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleAddSampleShopDrawing}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-sky-950/60 border border-sky-700/50 hover:bg-sky-900/60 text-sky-300 text-[11px] font-mono transition"
            title="Buat contoh Shop Drawing PDF otomatis"
          >
            <Sparkles className="w-3 h-3 text-sky-400" />
            <span>+ Contoh Shop Drawing PDF</span>
          </button>
          <button
            type="button"
            onClick={handleAddSampleJmf}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-950/60 border border-emerald-700/50 hover:bg-emerald-900/60 text-emerald-300 text-[11px] font-mono transition"
            title="Buat contoh JMF & Uji Tarik PDF otomatis"
          >
            <Sparkles className="w-3 h-3 text-emerald-400" />
            <span>+ Contoh JMF & Uji Tarik PDF</span>
          </button>
        </div>
      </div>

      {/* Category Selector & Description Input */}
      <div className="space-y-2">
        <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wide">
          1. Kategori Dokumen Lampiran
        </label>
        <div className="flex flex-wrap gap-1.5">
          {CATEGORY_PRESETS.map((cat) => {
            const isSelected = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${
                  isSelected
                    ? `${cat.color} ring-1 ring-sky-400/50 font-bold shadow-sm`
                    : 'bg-slate-900/80 text-slate-400 border-slate-700 hover:text-slate-200 hover:bg-slate-800'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <div className="pt-1">
          <label className="block text-[10px] text-slate-400 font-mono mb-1">
            KETERANGAN / JUDUL SPESIFIK DOKUMEN (OPSIONAL):
          </label>
          <input
            type="text"
            placeholder="Contoh: Shop Drawing As A-D Lantai 1 / Laporan Uji Tarik Baja SNI..."
            value={customKeterangan}
            onChange={(e) => setCustomKeterangan(e.target.value)}
            className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 outline-none focus:border-sky-500 transition"
          />
        </div>
      </div>

      {/* Drag & Drop Upload Zone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          handleFiles(e.dataTransfer.files);
        }}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-5 text-center cursor-pointer transition-all duration-200 ${
          isDragging
            ? 'border-sky-400 bg-sky-950/20'
            : 'border-slate-700 hover:border-slate-500 bg-slate-900/50 hover:bg-slate-900'
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf,application/pdf,image/png,image/jpeg,image/jpg"
          multiple
          onChange={(e) => handleFiles(e.target.files)}
          className="hidden"
        />

        <div className="flex flex-col items-center justify-center gap-2">
          <div className="w-11 h-11 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-sky-400 group-hover:scale-105 transition">
            <Upload className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs sm:text-sm font-semibold text-slate-200">
              {isProcessing ? 'Sedang memproses file...' : 'Klik untuk pilih file PDF atau Tarik & Lepas disini'}
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Mendukung file dokumen <span className="text-rose-400 font-bold">.PDF</span>, Gambar Shop Drawing (.PNG, .JPG). Ukuran bebas.
            </p>
          </div>
        </div>
      </div>

      {/* Uploaded Documents List */}
      {attachments.length > 0 ? (
        <div className="space-y-2 pt-1">
          <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wide">
            Daftar Dokumen PDF Terlampir ({attachments.length})
          </label>
          <div className="space-y-2">
            {attachments.map((att, idx) => {
              const catPreset = CATEGORY_PRESETS.find((c) => c.key === att.tipe_dokumen);
              return (
                <div
                  key={att.id || idx}
                  className="flex flex-wrap items-center justify-between gap-3 p-3 bg-slate-900/90 border border-slate-700/80 rounded-xl hover:border-slate-600 transition"
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div className="w-9 h-9 rounded-lg bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
                      <FileText className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs font-bold text-white truncate">
                          {att.keterangan || att.file_name}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[9.5px] font-mono border ${
                            catPreset?.color || 'bg-slate-800 text-slate-300 border-slate-600'
                          }`}
                        >
                          {catPreset?.label || att.tipe_dokumen || 'LAMPIRAN'}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-[10.5px] text-slate-400 font-mono mt-0.5">
                        <span className="truncate max-w-[200px] text-slate-300">{att.file_name}</span>
                        <span>•</span>
                        <span>{formatFileSize(att.file_size)}</span>
                        {att.uploaded_at && (
                          <>
                            <span>•</span>
                            <span>{att.uploaded_at}</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setPreviewingAttachment(att)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/40 text-xs font-medium transition"
                      title="Buka pratinjau dokumen PDF"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Pratinjau PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(att)}
                      className="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs transition"
                      title="Unduh file"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRemove(att.id)}
                      className="p-1.5 rounded bg-rose-950/40 hover:bg-rose-900/60 text-rose-300 border border-rose-800/40 text-xs transition"
                      title="Hapus lampiran"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="p-3 bg-slate-900/40 border border-slate-800/80 rounded-lg flex items-center gap-2 text-xs text-slate-400">
          <AlertCircle className="w-4 h-4 text-amber-400/80 shrink-0" />
          <span>
            Belum ada lampiran dokumen PDF yang diunggah. Anda dapat mengunggah file Shop Drawing atau mengklik tombol contoh dokumen di atas.
          </span>
        </div>
      )}

      {/* PDF In-App Preview Modal */}
      {previewingAttachment && (
        <PdfPreviewModal
          attachment={previewingAttachment}
          onClose={() => setPreviewingAttachment(null)}
        />
      )}
    </div>
  );
};
