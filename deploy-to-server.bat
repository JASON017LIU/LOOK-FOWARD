@echo off
cd /d "%~dp0"
chcp 65001 >nul

echo ==============================
echo   Deploy to Cloud Server
echo ==============================
echo.

echo ========================================
echo     STEP 1: PREPARE CLOUD SERVER
echo ========================================
echo.
echo 1. Buy a cloud server:
echo    - Aliyun: https://www.aliyun.com/
echo    - Tencent Cloud: https://cloud.tencent.com/
echo    - Huawei Cloud: https://www.huaweicloud.com/
echo.
echo 2. Choose configuration:
echo    - System: Ubuntu 22.04 LTS (recommended)
echo    - CPU: 1 core
echo    - Memory: 2GB
echo    - Bandwidth: 1Mbps
echo    - Price: ~$5-10/month
echo.
echo 3. After purchase, get:
echo    - Server IP address (e.g., 123.45.67.89)
echo    - Root password or SSH key
echo    - Make sure port 3001 is open in firewall
echo.
pause

echo.
echo ========================================
echo     STEP 2: CONNECT TO SERVER
echo ========================================
echo.
echo Open Command Prompt or PowerShell and run:
echo.
echo ssh root@YOUR_SERVER_IP
echo.
echo Then enter your password.
echo.
pause

echo.
echo ========================================
echo     STEP 3: INSTALL DEPENDENCIES
echo ========================================
echo.
echo Run these commands on the server:
echo.
echo apt update && apt upgrade -y
echo apt install -y docker.io docker-compose git
echo systemctl enable docker
echo systemctl start docker
echo.
pause

echo.
echo ========================================
echo     STEP 4: DEPLOY APPLICATION
echo ========================================
echo.
echo Run these commands on the server:
echo.
echo git clone https://github.com/YOUR_USERNAME/awesome-persona-skills-main.git
echo cd awesome-persona-skills-main
echo docker-compose up -d
echo.
echo Wait for deployment to complete...
echo.
pause

echo.
echo ========================================
echo     STEP 5: ACCESS YOUR WEBSITE
echo ========================================
echo.
echo Your website is now online at:
echo http://YOUR_SERVER_IP:3001
echo.
echo To set up a domain name:
echo 1. Buy a domain from: https://www.namesilo.com/
echo 2. Set DNS A record to YOUR_SERVER_IP
echo 3. Access via: http://your-domain.com
echo.
echo ========================================
echo            DEPLOYMENT COMPLETE!
echo ========================================
echo.
echo The website will run 24/7 even if your
echo computer is turned off.
echo.
pause
