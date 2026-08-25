import React, { useState, useEffect } from 'react';
import { Plus, Search, FileText, Calendar, Trash2, Building } from 'lucide-react';
import { storage } from '../utils/storage';
import { LaporanMingguan, ProjectProfile } from '../types';

interface Props {
  navigate: (route: string, id?: string) => void;
  currentUser: any;
}

export const LaporanMingguanIndexView: React.FC<Props> = ({ navigate, currentUser }) => {
  const [reports, setReports] = useState<LaporanMingguan[]>([]);
  const [projects, setProjects] = useState<ProjectProfile[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  
  useEffect(() => {
    setReports(storage.getLaporanMingguan());
    setProjects(storage.getProjects());
  }, []);
  
  const getProjectName = (id: string) => {
    return projects.find(p => p.id === id)?.nama_proyek || 'Proyek Tidak Diketahui';
  };
  
  const handleDelete = (id: string) => {
    if (confirm('Apakah Anda yakin ingin menghapus laporan mingguan ini?')) {
      storage.deleteLaporanMingguan(id);
      setReports(storage.getLaporanMingguan());
    }
  };
  
  const filteredReports = reports.filter(r => 
    r.minggu_ke.toLowerCase().includes(searchTerm.toLowerCase()) ||
    getProjectName(r.project_id).toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  const isReadOnly = currentUser?.role === 'instansi' || currentUser?.role === 'konsultan';

  return (
    <div className="max-w-7xl mx-auto space-y-6 text-slate-100">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <FileText className="w-7 h-7 text-sky-400" />
            Laporan Mingguan
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Kelola dan cetak laporan progres fisik mingguan.
          </p>
        </div>
        
        {!isReadOnly && (
          <button
            onClick={() => navigate('laporan-mingguan.create')}
            className="flex items-center gap-2 bg-sky-600 hover:bg-sky-500 text-white px-4 py-2 rounded-lg transition-colors font-medium text-sm shadow-lg shadow-sky-900/20"
          >
            <Plus className="w-4 h-4" />
            Buat Laporan Mingguan
          </button>
        )}
      </div>
      
      <div className="bg-[#111827] border border-slate-800 rounded-xl p-4">
        <div className="relative max-w-md mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Cari laporan mingguan..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-900 border border-slate-700 rounded-lg text-sm focus:border-sky-500 outline-none text-slate-200"
          />
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredReports.map(report => (
            <div key={report.id} className="bg-slate-900/50 border border-slate-700 rounded-xl p-4 hover:border-sky-500/50 transition-colors group flex flex-col">
              <div className="flex justify-between items-start mb-3">
                <span className="px-2.5 py-1 rounded-md bg-sky-500/10 text-sky-400 text-[10px] font-bold tracking-wider uppercase border border-sky-500/20">
                  Minggu {report.minggu_ke}
                </span>
                <span className="text-xs text-slate-500 font-mono">
                  {new Date(report.created_at).toLocaleDateString('id-ID')}
                </span>
              </div>
              
              <div className="space-y-3 flex-1">
                <div>
                  <h3 className="font-bold text-slate-200 text-sm line-clamp-2 leading-snug mb-1">
                    {getProjectName(report.project_id)}
                  </h3>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{report.periode_start} s/d {report.periode_end}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-slate-950 p-2 rounded border border-slate-800">
                    <span className="block text-slate-500 mb-0.5">Rencana</span>
                    <span className="font-mono font-bold text-slate-300">{report.rencana_prestasi.toFixed(2)}%</span>
                  </div>
                  <div className="bg-slate-950 p-2 rounded border border-slate-800">
                    <span className="block text-slate-500 mb-0.5">Realisasi</span>
                    <span className="font-mono font-bold text-sky-400">{report.realisasi_prestasi.toFixed(2)}%</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                <button
                  onClick={() => navigate('laporan-mingguan.show', report.id)}
                  className="text-xs font-semibold text-sky-400 hover:text-sky-300"
                >
                  Lihat & Cetak PDF &rarr;
                </button>
                {!isReadOnly && (
                  <button
                    onClick={() => handleDelete(report.id)}
                    className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>
          ))}
          
          {filteredReports.length === 0 && (
            <div className="col-span-full py-12 text-center text-slate-500 border-2 border-dashed border-slate-800 rounded-xl">
              <FileText className="w-12 h-12 mx-auto mb-3 opacity-20" />
              <p>Belum ada Laporan Mingguan yang dibuat.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
