import React from 'react';
import { UserCheck } from 'lucide-react';
import { ProjectSigner } from '../types';

interface DocumentSignersSectionProps {
  signers: ProjectSigner;
  onChange: (signers: ProjectSigner) => void;
  title?: string;
}

export const DocumentSignersSection: React.FC<DocumentSignersSectionProps> = ({
  signers,
  onChange,
  title = 'PENANDATANGAN DOKUMEN (3 KOLOM RESMI)',
}) => {
  const handleChange = (field: keyof ProjectSigner, value: string) => {
    onChange({
      ...signers,
      [field]: value,
    });
  };

  return (
    <div className="bg-[#111827] p-5 rounded-xl border border-slate-800 shadow-md space-y-4">
      <div className="text-sky-400 font-bold text-xs uppercase tracking-wider flex items-center gap-2 border-b border-slate-800 pb-2">
        <UserCheck className="w-4 h-4" />
        <span>{title}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Column 1: Menyetujui */}
        <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800 space-y-2.5">
          <span className="font-bold text-amber-400 block text-xs tracking-wide">
            1. MENYETUJUI (PEJABAT PEMBUAT KOMITMEN (PPK))
          </span>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 font-sans">Jabatan</label>
            <input
              type="text"
              value={signers.menyetujui_jabatan || ''}
              onChange={(e) => handleChange('menyetujui_jabatan', e.target.value)}
              placeholder="Pejabat Pembuat Komitmen (PPK)"
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 font-sans">Instansi</label>
            <input
              type="text"
              value={signers.menyetujui_instansi || ''}
              onChange={(e) => handleChange('menyetujui_instansi', e.target.value)}
              placeholder="DINAS KESEHATAN KAB. MALANG"
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 font-sans">Nama Pejabat</label>
            <input
              type="text"
              value={signers.menyetujui_nama || ''}
              onChange={(e) => handleChange('menyetujui_nama', e.target.value)}
              placeholder="Faisal Shodiq, SKM"
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs font-bold focus:border-amber-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 font-sans">NIP</label>
            <input
              type="text"
              value={signers.menyetujui_nip || ''}
              onChange={(e) => handleChange('menyetujui_nip', e.target.value)}
              placeholder="NIP 198104302010011020"
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold focus:border-amber-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Column 2: Diperiksa */}
        <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800 space-y-2.5">
          <span className="font-bold text-sky-400 block text-xs tracking-wide">
            2. DIPERIKSA (DIREKTUR)
          </span>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 font-sans">Jabatan</label>
            <input
              type="text"
              value={signers.diperiksa_jabatan || ''}
              onChange={(e) => handleChange('diperiksa_jabatan', e.target.value)}
              placeholder="Direktur"
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold focus:border-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 font-sans">Konsultan Pengawas</label>
            <input
              type="text"
              value={signers.diperiksa_instansi || ''}
              onChange={(e) => handleChange('diperiksa_instansi', e.target.value)}
              placeholder="CV. ROYAL CONSULTANT"
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold focus:border-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 font-sans">Nama Direktur / Pejabat</label>
            <input
              type="text"
              value={signers.diperiksa_nama || ''}
              onChange={(e) => handleChange('diperiksa_nama', e.target.value)}
              placeholder="Dedi Murdianto"
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs font-bold focus:border-sky-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 font-sans">Posisi / Subjabatan</label>
            <input
              type="text"
              value={signers.diperiksa_subjabatan || ''}
              onChange={(e) => handleChange('diperiksa_subjabatan', e.target.value)}
              placeholder="Direktur"
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold focus:border-sky-500 focus:outline-none"
            />
          </div>
        </div>

        {/* Column 3: Diajukan Oleh */}
        <div className="p-3.5 bg-slate-900/60 rounded-xl border border-slate-800 space-y-2.5">
          <span className="font-bold text-emerald-400 block text-xs tracking-wide">
            3. DIAJUKAN OLEH (DIREKTUR)
          </span>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 font-sans">Jabatan</label>
            <input
              type="text"
              value={signers.diajukan_jabatan || ''}
              onChange={(e) => handleChange('diajukan_jabatan', e.target.value)}
              placeholder="Direktur"
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 font-sans">Penyedia Jasa</label>
            <input
              type="text"
              value={signers.diajukan_instansi || ''}
              onChange={(e) => handleChange('diajukan_instansi', e.target.value)}
              placeholder="PT. FAIRA YUMN ATMAJAYA"
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 font-sans">Nama Direktur / Pelaksana</label>
            <input
              type="text"
              value={signers.diajukan_nama || ''}
              onChange={(e) => handleChange('diajukan_nama', e.target.value)}
              placeholder="Handrian Putra A."
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs font-bold focus:border-emerald-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[10px] text-slate-400 mb-1 font-sans">Posisi / Subjabatan</label>
            <input
              type="text"
              value={signers.diajukan_subjabatan || ''}
              onChange={(e) => handleChange('diajukan_subjabatan', e.target.value)}
              placeholder="Direktur"
              className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-slate-200 text-xs font-semibold focus:border-emerald-500 focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
