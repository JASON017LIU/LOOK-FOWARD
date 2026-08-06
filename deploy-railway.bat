@echo off
cd /d "%~dp0"
chcp 65001 >nul

echo ==============================
echo   One-Click Deploy to Railway
echo ==============================
echo.
echo Deploy your website to Railway for FREE!
echo No credit card required!
echo.

echo.
echo [1/2] Code is already uploaded to GitHub!
echo.
echo GitHub Repository: https://github.com/JASON017LIU/LOOK-FOWARD
echo.

echo.
echo [2/2] Opening Railway deployment page...
echo.
start https://railway.app/new?repo=https://github.com/JASON017LIU/LOOK-FOWARD

echo.
echo ========================================
echo            DEPLOYMENT STARTED!
echo ========================================
echo.
echo In your browser:
echo 1. Sign up with GitHub (FREE)
echo 2. Click "Connect" next to your repository
echo 3. Click "Deploy" (use Starter plan - $5 free credit)
echo 4. Wait 2-3 minutes
echo.
echo Your website will be online at:
echo https://look-foward.up.railway.app
echo.
echo Press any key to exit...
pause >nul
