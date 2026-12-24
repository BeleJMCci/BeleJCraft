@echo off
chcp 65001 >nul
title BeleJCraft Internet Sunucusu
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js bulunamadi. https://nodejs.org adresinden kurup tekrar calistirin.
  pause
  exit /b 1
)

if not exist "tools\cloudflared.exe" (
  echo Internet tuneli ^(cloudflared^) bir kereye mahsus indiriliyor...
  if not exist "tools" mkdir "tools"
  powershell -NoProfile -ExecutionPolicy Bypass -Command "[Net.ServicePointManager]::SecurityProtocol=[Net.SecurityProtocolType]::Tls12; try { Invoke-WebRequest -UseBasicParsing -Uri 'https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-windows-amd64.exe' -OutFile 'tools\cloudflared.tmp' } catch { Write-Host $_.Exception.Message }"
  if exist "tools\cloudflared.tmp" move /y "tools\cloudflared.tmp" "tools\cloudflared.exe" >nul
  if not exist "tools\cloudflared.exe" echo Tunel indirilemedi. Sunucu yine acilacak ama internetten erisim icin modemden port yonlendirme gerekir.
)

echo.
echo Sunucu baslatiliyor... Sifre ve internet adresi asagida gorunecek.
node server.js --public
pause
