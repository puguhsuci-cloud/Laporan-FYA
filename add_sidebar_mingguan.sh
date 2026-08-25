#!/bin/bash
awk '
/Group 2: Request For Work/ {
    print "              {/* Group 1B: Laporan Mingguan */}"
    print "              <div className=\"space-y-0.5\">"
    print "                <button"
    print "                  id=\"nav-group-laporan-mingguan\""
    print "                  onClick={() => handleNav(\"laporan-mingguan.index\")}"
    print "                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all cursor-pointer ${currentRoute.startsWith(\"laporan-mingguan\") ? \"bg-sky-600 text-white font-semibold shadow-xs shadow-sky-900/50\" : \"text-slate-300 hover:bg-slate-800/60 hover:text-slate-100\"}`}"
    print "                >"
    print "                  <div className=\"flex items-center gap-2.5\">"
    print "                    <FileSpreadsheet className=\"w-3.5 h-3.5 text-sky-400\" />"
    print "                    <span className=\"font-semibold\">Laporan Mingguan</span>"
    print "                  </div>"
    print "                </button>"
    print "              </div>"
    print ""
}
{ print }
' src/components/Sidebar.tsx > temp.tsx
mv temp.tsx src/components/Sidebar.tsx
