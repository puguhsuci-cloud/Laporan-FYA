import React from 'react';
import { LaporanHarianRiwayatView } from './LaporanHarianRiwayatView';
import { storage } from '../utils/storage';
import { LaporanHarian } from '../types';

interface ReportRiwayatViewProps {
  reports: LaporanHarian[];
  navigate: (route: string, id?: string) => void;
  onDeleteReport: (id: string) => void;
}

export const ReportRiwayatView: React.FC<ReportRiwayatViewProps> = ({
  reports,
  navigate,
  onDeleteReport,
}) => {
  const projects = storage.getProjects();
  return (
    <LaporanHarianRiwayatView
      reports={reports}
      projects={projects}
      onDeleteReport={onDeleteReport}
      navigate={navigate}
    />
  );
};
