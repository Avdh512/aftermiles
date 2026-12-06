@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo  Node.js is needed only to start the local web server.
  echo  Install it from https://nodejs.org and run this file again.
  echo.
  pause
  exit /b 1
)
node server.cjs
if errorlevel 1 pause
endlocal
