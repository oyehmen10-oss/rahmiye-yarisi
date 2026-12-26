@echo off
chcp 65001 >nul
cd /d "%~dp0"
start "Rahmiye" /min node sunucu.js 4790
timeout /t 2 >nul
set "ADRES=http://127.0.0.1:4790"
set "SECENEK=--app=%ADRES% --start-maximized --force_high_performance_gpu --no-first-run --no-default-browser-check --user-data-dir=%LOCALAPPDATA%\RahmiyeOyun"
for %%T in ("%ProgramFiles%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" "%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe" "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe") do (
  if exist %%T (
    start "" %%T %SECENEK%
    exit /b
  )
)
start "" %ADRES%
