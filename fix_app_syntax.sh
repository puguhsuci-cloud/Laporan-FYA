#!/bin/bash
# Remove the broken JSX insert and fix it
sed -i '375,389d' src/App.tsx
# Now correctly insert it
cat << 'INNER_EOF' > patch_file
            {currentRoute === "laporan-mingguan.index" && (
              <LaporanMingguanIndexView
                navigate={navigate}
                currentUser={currentUser}
              />
            )}
            {currentRoute === "laporan-mingguan.create" && (
              <LaporanMingguanCreateView
                navigate={navigate}
              />
            )}
            {currentRoute === "laporan-mingguan.show" && (
              <LaporanMingguanShowView
                id={activeId || ""}
                navigate={navigate}
              />
            )}
INNER_EOF
sed -i '374 r patch_file' src/App.tsx
rm patch_file
