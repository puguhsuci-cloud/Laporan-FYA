import React from 'react';
import { X, Download, ExternalLink, FileText, Calendar, HardDrive, Tag } from 'lucide-react';
import { DocumentAttachment } from '../types';

interface PdfPreviewModalProps {
  attachment: DocumentAttachment | null;
  onClose: () => void;
}

export const PdfPreviewModal: React.FC<PdfPreviewModalProps> = ({ attachment, onClose }) => {
  if (!attachment) return null;

  const isPdf =
    attachment.file_type?.includes('pdf') ||
    attachment.file_name.toLowerCase().endsWith('.pdf') ||
    attachment.data_url.startsWith('data:application/pdf');

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return '-';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = attachment.data_url;
    link.download = attachment.file_name || 'dokumen_lampiran.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleOpenExternal = () => {
    // Open in new tab via blob url or data url
    try {
      const win = window.open();
      if (win) {
        win.document.write(
          `<iframe src="${attachment.data_url}" frameborder="0" style="border:0; top:0px; left:0px; bottom:0px; right:0px; width:100%; height:100%;" allowfullscreen></iframe>`
        );
        win.document.title = attachment.file_name;
      }
    } catch {
      window.open(attachment.data_url, '_blank');
    }
  };

  return (
    <div
      id="pdf-preview-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl h-[92vh] bg-slate-900 border border-slate-700 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-slate-800/90 border-b border-slate-700">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center text-rose-400 shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-white truncate">
                  {attachment.keterangan || attachment.file_name}
                </h3>
                {attachment.tipe_dokumen && (
                  <span className="px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 text-[10px] font-mono shrink-0">
                    {attachment.tipe_dokumen.replace(/_/g, ' ')}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 text-xs text-slate-400 font-mono mt-0.5">
                <span className="truncate">{attachment.file_name}</span>
                <span>•</span>
                <span className="flex items-center gap-1">
                  <HardDrive className="w-3 h-3 text-slate-500" />
                  {formatFileSize(attachment.file_size)}
                </span>
                {attachment.uploaded_at && (
                  <>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      {attachment.uploaded_at}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            <button
              type="button"
              onClick={handleDownload}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-medium transition shadow-sm"
              title="Unduh file dokumen"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Unduh PDF</span>
            </button>
            <button
              type="button"
              onClick={handleOpenExternal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-600 text-slate-200 text-xs font-medium transition"
              title="Buka tab baru"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Tab Baru</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              title="Tutup (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content Viewer */}
        <div className="flex-1 bg-slate-950 p-2 sm:p-4 overflow-hidden flex flex-col items-center justify-center">
          {isPdf ? (
            <div className="w-full h-full rounded-xl overflow-hidden border border-slate-800 bg-slate-900 shadow-inner flex flex-col">
              <iframe
                src={`${attachment.data_url}#toolbar=1&navpanes=0`}
                className="w-full h-full border-0"
                title={attachment.file_name}
              />
            </div>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-4 overflow-auto">
              <img
                src={attachment.data_url}
                alt={attachment.keterangan || attachment.file_name}
                className="max-h-full max-w-full object-contain rounded-lg border border-slate-800 shadow-lg"
              />
            </div>
          )}
        </div>

        {/* Bottom Bar Info */}
        <div className="px-5 py-2.5 bg-slate-900/90 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <Tag className="w-3.5 h-3.5 text-sky-400" />
            <span>Dokumen Lampiran Pendukung Resmi Proyek</span>
          </div>
          <span className="text-[11px] text-slate-500 font-mono">
            {isPdf ? 'Format Dokumen: PDF Document (.pdf)' : 'Format Dokumen: File Gambar'}
          </span>
        </div>
      </div>
    </div>
  );
};
