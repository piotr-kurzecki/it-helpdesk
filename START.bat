
@echo off
setlocal
title IT Helpdesk
cd /d "%~dp0"

echo ========================================
echo          IT Helpdesk - START
echo ========================================
echo.

where node >nul 2>&1
if errorlevel 1 (
    echo BLAD: Node.js nie jest zainstalowany.
    echo Pobierz Node.js ze strony https://nodejs.org/
    pause
    exit /b 1
)

echo [1/3] Instalowanie zaleznosci...
call npm ci
if errorlevel 1 goto error

echo [2/3] Kompilowanie aplikacji...
call npm run build
if errorlevel 1 goto error

echo [3/3] Uruchamianie aplikacji...
echo Adres: http://localhost:3000
echo Aby zatrzymac serwer, nacisnij Ctrl+C.

start "" powershell -NoProfile -Command "for ($i=0; $i -lt 60; $i++) { try { Invoke-WebRequest 'http://localhost:3000' -UseBasicParsing -TimeoutSec 2 | Out-Null; Start-Process 'http://localhost:3000'; break } catch { Start-Sleep -Seconds 1 } }"

call npm run start
if errorlevel 1 goto error
exit /b 0

:error
echo.
echo Wystapil blad podczas uruchamiania aplikacji.
pause
exit /b 1
