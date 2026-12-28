@echo off
chcp 65001 >nul
setlocal EnableExtensions
cd /d "%~dp0"
title BeleJCraft Kurulum

if not exist "BeleJCraft.zip" (
  echo [HATA] Bu klasorde BeleJCraft.zip bulunamadi.
  echo Dosyayi bu .bat ile ayni klasore koyup tekrar calistir.
  pause
  exit /b 1
)

echo BeleJCraft kuruluyor...
echo Klasor: %CD%
echo.

REM Gecici acma klasoru
set "TMPDIR=%TEMP%\BeleJCraft_kur_%RANDOM%"
mkdir "%TMPDIR%" 2>nul
if not exist "%TMPDIR%" (
  echo [HATA] Gecici klasor olusturulamadi.
  pause
  exit /b 1
)

echo Zip aciliyor...
powershell -NoProfile -ExecutionPolicy Bypass -Command ^
  "try { Expand-Archive -LiteralPath '%CD%\BeleJCraft.zip' -DestinationPath '%TMPDIR%' -Force } catch { Write-Host $_.Exception.Message; exit 1 }"
if errorlevel 1 (
  echo [HATA] Zip acilamadi. Dosya bozuk olabilir.
  rmdir /s /q "%TMPDIR%" 2>nul
  pause
  exit /b 1
)

echo Eski dosyalar siliniyor (zip ve bu kurulum dosyasi korunur)...
for /f "delims=" %%F in ('dir /a /b') do (
  if /I not "%%F"=="BeleJCraft.zip" if /I not "%%F"=="%~nx0" (
    if exist "%%F\" (
      rmdir /s /q "%%F" 2>nul
    ) else (
      del /f /q "%%F" 2>nul
    )
  )
)

echo Yeni dosyalar kopyalaniyor...
xcopy "%TMPDIR%\*" "%CD%\" /E /H /Y /Q >nul
if errorlevel 1 (
  echo [HATA] Dosyalar kopyalanamadi.
  rmdir /s /q "%TMPDIR%" 2>nul
  pause
  exit /b 1
)

rmdir /s /q "%TMPDIR%" 2>nul

echo.
echo Kurulum tamam.
echo Oyunu baslatmak icin baslat.bat dosyasini calistir.
echo.
pause
endlocal
exit /b 0
