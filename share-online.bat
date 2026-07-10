@echo off
cd /d "%~dp0"
chcp 65001 >nul

echo ==============================
echo   Reunion Distiller - Share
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
echo Server started at: http://localhost:3001
echo.
echo ========================================
echo       HOW TO SHARE WITH OTHERS?
echo ========================================
echo.
echo OPTION 1: Use ngrok (recommended)
echo --------------------------------
echo 1. Download ngrok from: https://ngrok.com/download
echo 2. Unzip to this folder
echo 3. Register free account at: https://ngrok.com/
echo 4. Run: ngrok config add-authtoken YOUR_TOKEN
echo 5. Run: ngrok http 3001
echo.
echo OPTION 2: Use your public IP
echo -----------------------------
echo 1. Find your public IP: https://whatismyipaddress.com/
echo 2. Configure router port forwarding (port 3001)
echo 3. Share: http://YOUR_PUBLIC_IP:3001
echo.
echo Press Ctrl+C to stop server
echo ========================================
echo.
call npm run server
