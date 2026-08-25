import React from 'react';
import { LaporanHarianShowView } from './LaporanHarianShowView';
import { LaporanHarian } from '../types';

interface ReportShowViewProps {
  report: LaporanHarian;
  navigate: (route: string, id?: string) => void;
}

export const ReportShowView: React.FC<ReportShowViewProps> = ({
  report,
  navigate,
}) => {
  return <LaporanHarianShowView report={report} navigate={navigate} />;
};
