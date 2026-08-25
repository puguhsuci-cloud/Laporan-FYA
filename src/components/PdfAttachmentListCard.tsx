import React, { useState } from 'react';
import {
  FileText,
  Eye,
  Download,
  ExternalLink,
  Paperclip,
  CheckCircle2,
  HardDrive,
  Calendar,
  Layers,
} from 'lucide-react';
import { DocumentAttachment } from '../types';
import { PdfPreviewModal } from './PdfPreviewModal';

interface PdfAttachmentListCardProps {
  attachments?: DocumentAttachment[];
  title?: string;
  subtitle?: string;
  badge?: string;
  isPaperView?: boolean;
}

const CATEGORY_MAP: Record<string, { label: string; color: string; badgeBg: string }> = {
  GAMBAR_RENCANA: { label: 'Gambar Rencana', color: 'text-indigo-600', badgeBg: 'bg-indigo-50 border-indigo-200 text-indigo-700' },
  GAMBAR_KERJA: { label: 'Gambar Kerja / Shop Drawing', color: 'text-sky-600', badgeBg: 'bg-sky-50 border-sky-200 text-sky-700' },
  JMF_PENGECORAN: { label: 'Job Mix Formula (JMF)', color: 'text-emerald-600', badgeBg: 'bg-emerald-50 border-emerald-200 text-emerald-700' },
  UJI_TARIK_BAJA: { label: 'Sertifikat Uji Tarik / Lab', color: 'text-amber-600', badgeBg: 'bg-amber-50 border-amber-200 text-amber-700' },
  BROSUR_MATERIAL: { label: 'Brosur & Spesifikasi', color: 'text-purple-600', badgeBg: 'bg-purple-50 border-purple-200 text-purple-700' },
  DOKUMEN_LAIN: { label: 'Dokumen Pendukung Lain', color: 'text-slate-600', badgeBg: 'bg-slate-50 border-slate-200 text-slate-700' },
};

export const PdfAttachmentListCard: React.FC<PdfAttachmentListCardProps> = ({
  attachments = [],
  title = 'Dokumen Lampiran Pendukung (PDF)',
  subtitle = 'Berkas teknis yang dilampirkan bersama dokumen permohonan ini',
  badge,
  isPaperView = false,
}) => {
  const [selectedAttachment, setSelectedAttachment] = useState<DocumentAttachment | null>(null);

  if (!attachments || attachments.length === 0) {
    return null;
  }

  const formatFileSize = (bytes?: number) => {
    if (!bytes) return '-';
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const handleDownload = (att: DocumentAttachment) => {
    const link = document.createElement('a');
    link.href = att.data_url;
    link.download = att.file_name || 'lampiran.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <>
      <div
        className={`rounded-xl overflow-hidden transition ${
          isPaperView
            ? 'bg-white border border-slate-300 shadow-sm mt-3'
            : 'bg-[#111827] border border-slate-800'
        }`}
      >
        {/* Header */}
        <div
          className={`flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b ${
            isPaperView
              ? 'bg-slate-100/80 border-slate-300 text-slate-900'
              : 'bg-slate-800/60 border-slate-800 text-slate-100'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <div
              className={`w-7 h-7 rounded-lg flex items-center justify-center ${
                isPaperView
                  ? 'bg-rose-100 text-rose-600 border border-rose-200'
                  : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
              }`}
            >
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                <span>{title}</span>
                <span
                  className={`px-2 py-0.2 rounded-full text-[10px] font-mono border ${
                    isPaperView
                      ? 'bg-sky-100 text-sky-800 border-sky-300'
                      : 'bg-sky-500/20 text-sky-300 border-sky-500/30'
                  }`}
                >
                  {attachments.length} Berkas
                </span>
              </h4>
              <p
                className={`text-[10px] ${
                  isPaperView ? 'text-slate-500' : 'text-slate-400'
                }`}
              >
                {subtitle}
              </p>
            </div>
          </div>

          {badge && (
            <span
              className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-semibold ${
                isPaperView
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
              }`}
            >
              {badge}
            </span>
          )}
        </div>

        {/* Attachment List */}
        <div className="p-3 sm:p-4 space-y-2.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {attachments.map((att, idx) => {
              const catInfo = CATEGORY_MAP[att.tipe_dokumen || 'DOKUMEN_LAIN'] || {
                label: att.tipe_dokumen || 'DOKUMEN PENDUKUNG',
                badgeBg: isPaperView
                  ? 'bg-slate-100 border-slate-200 text-slate-700'
                  : 'bg-slate-800 border-slate-700 text-slate-300',
              };

              return (
                <div
                  key={att.id || idx}
                  className={`flex flex-col justify-between p-3 rounded-lg border transition-all ${
                    isPaperView
                      ? 'bg-slate-50 border-slate-200 hover:border-slate-400'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <div
                      className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                        isPaperView
                          ? 'bg-rose-50 text-rose-600 border border-rose-200'
                          : 'bg-rose-500/10 text-rose-400 border border-rose-500/30'
                      }`}
                    >
                      <FileText className="w-4 h-4" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span
                          className={`text-xs font-bold truncate ${
                            isPaperView ? 'text-slate-900' : 'text-slate-100'
                          }`}
                        >
                          {att.keterangan || att.file_name}
                        </span>
                      </div>

                      <div className="mt-1 flex items-center gap-1.5 flex-wrap">
                        <span
                          className={`px-1.5 py-0.5 rounded text-[9px] font-mono border ${catInfo.badgeBg}`}
                        >
                          {catInfo.label}
                        </span>
                        <span
                          className={`text-[10px] font-mono ${
                            isPaperView ? 'text-slate-500' : 'text-slate-400'
                          }`}
                        >
                          {formatFileSize(att.file_size)}
                        </span>
                      </div>

                      <p
                        className={`text-[10px] truncate font-mono mt-1 ${
                          isPaperView ? 'text-slate-500' : 'text-slate-400'
                        }`}
                      >
                        {att.file_name}
                      </p>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div
                    className={`flex items-center justify-end gap-1.5 pt-2.5 mt-2 border-t ${
                      isPaperView ? 'border-slate-200' : 'border-slate-800'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedAttachment(att)}
                      className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-medium transition ${
                        isPaperView
                          ? 'bg-sky-600 hover:bg-sky-700 text-white'
                          : 'bg-sky-600/20 hover:bg-sky-600/30 text-sky-300 border border-sky-500/40'
                      }`}
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>Buka PDF</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(att)}
                      className={`p-1 rounded text-xs transition ${
                        isPaperView
                          ? 'bg-slate-200 hover:bg-slate-300 text-slate-700'
                          : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                      }`}
                      title="Unduh file lampiran"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {selectedAttachment && (
        <PdfPreviewModal
          attachment={selectedAttachment}
          onClose={() => setSelectedAttachment(null)}
        />
      )}
    </>
  );
};
