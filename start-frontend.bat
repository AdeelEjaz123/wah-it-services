@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\local-services.ps1" -Action start -Service frontend
if errorlevel 1 (
    if /i not "%~1"=="--no-pause" pause
    exit /b 1
)
exit /b 0
