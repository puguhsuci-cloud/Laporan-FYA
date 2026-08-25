import React from 'react';
import { LaporanHarianCreateView } from './LaporanHarianCreateView';
import { storage } from '../utils/storage';
import { LaporanHarian } from '../types';

interface ReportCreateViewProps {
  navigate: (route: string, id?: string) => void;
  onSaveReport: (report: LaporanHarian) => void;
}

export const ReportCreateView: React.FC<ReportCreateViewProps> = ({
  navigate,
  onSaveReport,
}) => {
  const projects = storage.getProjects();
  return (
    <LaporanHarianCreateView
      projects={projects}
      onSaveReport={onSaveReport}
      navigate={navigate}
    />
  );
};
