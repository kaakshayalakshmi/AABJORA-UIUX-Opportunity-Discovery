@echo off
cd /d "%~dp0"
set PORT=8787
if not exist data\aabjora.sqlite (
  echo First run: set ADMIN_EMAIL and ADMIN_PASSWORD in your terminal if you need an administrator account.
)
call npm run build
if errorlevel 1 (
  pause
  exit /b 1
)
start "AABJORA Server" cmd /k "npm start"
echo Opening AABJORA in your browser...
timeout /t 3 /nobreak >nul
start "" "http://127.0.0.1:8787"

