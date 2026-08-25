import React from 'react';
import { storage } from '../utils/storage';

interface DocumentFooterProps {
  pageText?: string;
  className?: string;
}

export const DocumentFooter: React.FC<DocumentFooterProps> = ({
  pageText,
  className = '',
}) => {
  const company = storage.getCompanySettings();

  return (
    <footer
      className={`mt-4 pt-2 border-t-2 border-slate-300 text-[9px] text-slate-600 font-sans leading-tight ${className}`}
    >
      <div className="flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
        <div className="space-y-0.5">
          <p className="font-bold text-sky-800 tracking-wide uppercase">
            {company.nama_perusahaan || 'PT. FAIRA YUMN ATMAJAYA'}
            <span className="font-normal text-slate-500 lowercase ml-1">
              — General Contractor &amp; Supplier
            </span>
          </p>
          <p className="text-slate-500 font-medium">
            Kantor / Workshop: {company.alamat || 'Jl. Raya Karangploso No. 88, Girimoyo, Kec. Karangploso, Kab. Malang, Jawa Timur 65152'}
          </p>
          <p className="text-slate-500 font-medium">
            Telp: {company.telepon || '(0341) 5082123'} | Email: {company.email || 'fairayumnatmajaya@gmail.com'}
          </p>
        </div>

        {pageText && (
          <div className="shrink-0 text-right font-mono text-[9px] text-slate-500">
            <span className="px-2 py-0.5 bg-slate-100 rounded border border-slate-300 font-semibold text-slate-700">
              {pageText}
            </span>
          </div>
        )}
      </div>
    </footer>
  );
};
