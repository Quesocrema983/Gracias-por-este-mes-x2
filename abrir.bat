@echo off
chcp 65001 >nul 2>&1
title Minecraft 12.08
echo.
echo   ╔══════════════════════════════════════╗
echo   ║     Minecraft 12.08                   ║
echo   ║     (con mucho amor)                  ║
echo   ╚══════════════════════════════════════╝
echo.
echo   Abriendo en navegador...
echo.

REM Intentar abrir en Edge primero (viene con Windows)
start "" msedge.exe --kiosk --app="file:///%~dp0index.html" 2>nul
if %errorlevel% equ 0 goto :end

REM Si no hay Edge, intentar Chrome
start "" chrome --kiosk --app="file:///%~dp0index.html" 2>nul
if %errorlevel% equ 0 goto :end

REM Si no hay Chrome, intentar Firefox
start "" firefox --kiosk "file:///%~dp0index.html" 2>nul
if %errorlevel% equ 0 goto :end

REM Si nada funciona, abrir con navegador por defecto
start "" "%~dp0index.html"

:end
exit