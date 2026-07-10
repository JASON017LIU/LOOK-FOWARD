@echo off
cd /d "%~dp0"
chcp 65001 >nul

echo ==============================
echo   Reunion Distiller Launcher
echo ==============================
echo.

echo [1/3] Checking Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js not found!
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)
echo Node.js: OK

echo.
echo [2/3] Building frontend...
call npm run build
if %errorlevel% neq 0 (
    echo Error: Failed to build frontend
    pause
    exit /b 1
)
echo Build: OK

echo.
echo [3/3] Starting server...
echo.
echo Server will start at: http://localhost:3001
echo Press Ctrl+C to stop
echo.
call npm run server
