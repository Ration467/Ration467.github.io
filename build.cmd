@echo off
cd /d "%~dp0"
"runtime\node\node.exe" "node_modules\vite\bin\vite.js" build
if errorlevel 1 (
  echo Build failed.
  pause
  exit /b 1
)
echo Build complete. Refresh http://127.0.0.1:4173/ to see the update.
pause
