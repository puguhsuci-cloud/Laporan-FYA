import React, { useState } from 'react';
import { Upload, Image as ImageIcon, Sparkles } from 'lucide-react';
import { storage } from '../utils/storage';
import { KopSuratUploaderModal } from './KopSuratUploaderModal';

interface KopSuratHeaderProps {
  pageNumberText?: string;
  showUploadButton?: boolean;
  onKopUpdated?: () => void;
}

export const KopSuratHeader: React.FC<KopSuratHeaderProps> = ({
  pageNumberText,
  showUploadButton = true,
  onKopUpdated,
}) => {
  const [modalOpen, setModalOpen] = useState(false);
  const companySettings = storage.getCompanySettings();
  const kopImage = companySettings.kop_surat_image;

  const handleSaved = () => {
    setModalOpen(false);
    if (onKopUpdated) onKopUpdated();
  };

  return (
    <>
      <div className="relative group mb-3">
        {/* If Custom Uploaded Kop Surat Image Exists */}
        {kopImage ? (
          <div className="w-full flex flex-col items-center justify-center border-b-2 border-sky-600 pb-2">
            <div className="w-full flex items-center justify-between mb-1 print:hidden">
              <div className="flex items-center gap-1.5 text-[10px] font-mono text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Kop Surat Kustom Aktif (File JPG Terpasang)</span>
              </div>
              {pageNumberText && (
                <span className="text-[10px] px-2 py-0.5 rounded bg-sky-50 text-sky-700 font-bold border border-sky-200 font-mono">
                  {pageNumberText}
                </span>
              )}
            </div>

            <div className="w-full flex justify-center items-center py-1">
              <img
                src={kopImage}
                alt="Kop Surat PT. FAIRA YUMN ATMAJAYA"
                className="w-full max-h-24 sm:max-h-28 object-contain mx-auto"
                style={{ maxHeight: '110px' }}
              />
            </div>
          </div>
        ) : (
          /* Default Proportional Vector Kop Surat */
          <div className="border-b-2 border-sky-600 pb-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3.5">
                {/* Modern Circular FYA Logo from logo.jpg */}
                <img
                  src="/logo.jpg"
                  alt="Logo PT. FAIRA YUMN ATMAJAYA"
                  className="w-14 h-14 object-contain rounded-xl shadow-xs border border-sky-200 bg-white p-0.5 shrink-0"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                  }}
                />

                <div>
                  <h1 className="text-xl sm:text-2xl font-black font-sans text-sky-700 tracking-tight uppercase leading-none mb-1">
                    {companySettings.nama_perusahaan || 'PT. FAIRA YUMN ATMAJAYA'}
                  </h1>
                  <p className="text-[11px] font-bold text-slate-700 uppercase tracking-wide">
                    GENERAL CONTRACTOR, SUPPLIER &amp; ENGINEERING
                  </p>
                  <p className="text-[9.5px] text-slate-500 italic font-medium leading-tight">
                    {companySettings.alamat || 'Jl. Raya Karangploso No. 88, Kab. Malang, Jawa Timur'} | Telp: {companySettings.telepon || '(0341) 5082123'}
                  </p>
                </div>
              </div>

              <div className="text-right">
                {pageNumberText && (
                  <span className="px-2 py-0.5 rounded bg-sky-50 text-sky-700 font-bold border border-sky-200 text-[10px] font-mono block mb-1">
                    {pageNumberText}
                  </span>
                )}
                <span className="text-[9px] text-slate-400 font-mono italic hidden sm:inline-block">
                  Kop Resmi PT. FYA
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Floating Upload/Change Kop Surat Button in Preview Mode */}
        {showUploadButton && (
          <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity print:hidden flex items-center gap-1.5 z-10">
            <button
              onClick={() => setModalOpen(true)}
              className="flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-900/90 hover:bg-slate-900 text-white text-[10px] font-mono font-bold shadow-lg border border-slate-700 backdrop-blur-xs transition-all cursor-pointer"
              title="Upload file JPG Kop Surat untuk disesuaikan dan diposisikan proporsional"
            >
              <Upload className="w-3 h-3 text-sky-400" />
              <span>{kopImage ? 'Ganti Kop Surat JPG' : 'Upload Kop Surat JPG'}</span>
            </button>
          </div>
        )}
      </div>

      {modalOpen && (
        <KopSuratUploaderModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          onSaved={handleSaved}
        />
      )}
    </>
  );
};
