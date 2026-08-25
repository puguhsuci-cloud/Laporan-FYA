#!/bin/bash
# We will insert the imports below DashboardView
sed -i '/import { DashboardView }/a import { LaporanMingguanIndexView } from "./views/LaporanMingguanIndexView";\nimport { LaporanMingguanCreateView } from "./views/LaporanMingguanCreateView";\nimport { LaporanMingguanShowView } from "./views/LaporanMingguanShowView";' src/App.tsx
