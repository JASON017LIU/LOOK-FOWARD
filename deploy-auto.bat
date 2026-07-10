@echo off
cd /d "%~dp0"
chcp 65001 >nul

echo ==============================
echo   Auto Deploy to Cloud Server
echo ==============================
echo.

set /p SERVER_IP=Enter your server IP address: 
set /p SERVER_USER=Enter server username (default: root): 
if "%SERVER_USER%"=="" set SERVER_USER=root

echo.
echo ========================================
echo     Connecting to %SERVER_USER%@%SERVER_IP%
echo ========================================
echo.

echo Step 1: Installing dependencies...
ssh %SERVER_USER%@%SERVER_IP% "apt update && apt upgrade -y && apt install -y docker.io docker-compose git"

echo.
echo Step 2: Starting Docker...
ssh %SERVER_USER%@%SERVER_IP% "systemctl enable docker && systemctl start docker"

echo.
echo Step 3: Deploying application...
ssh %SERVER_USER%@%SERVER_IP% "git clone https://github.com/YOUR_USERNAME/awesome-persona-skills-main.git || true"
ssh %SERVER_USER%@%SERVER_IP% "cd awesome-persona-skills-main && git pull origin main && docker-compose up -d"

echo.
echo ========================================
echo           DEPLOYMENT COMPLETE!
echo ========================================
echo.
echo Your website is now online at:
echo http://%SERVER_IP%:3001
echo.
echo The website will run 24/7!
echo.
pause
