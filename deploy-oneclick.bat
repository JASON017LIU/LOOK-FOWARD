@echo off
cd /d "%~dp0"
chcp 65001 >nul

echo ==============================
echo   One-Click Deploy to Cloud
echo ==============================
echo.
echo Deploy your website to Render for FREE!
echo Just follow the prompts...
echo.

echo.
echo [1/3] Preparing repository...
git --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Git not installed!
    echo Please install Git from: https://git-scm.com/
    pause
    exit /b 1
)

if not exist .git (
    git init
    git add .
    git commit -m "Initial commit"
    git branch -M main
)
echo Repository ready: OK

echo.
echo [2/3] Uploading to GitHub...
echo.
echo Step 1: Create a GitHub repository
echo ----------------------------------
echo Open: https://github.com/new
echo Name: awesome-persona-skills-main
echo Make it public, then click "Create repository"
echo.
pause

set /p REPO_URL=Paste your repository URL (e.g., https://github.com/xxx/xxx.git): 

git remote remove origin >nul 2>&1
git remote add origin %REPO_URL%
git push -u origin main

echo.
echo Code uploaded successfully!
echo.

echo.
echo [3/3] Deploying to Render...
echo.
echo Opening Render deployment page...
start https://render.com/deploy?repo=%REPO_URL%

echo.
echo ========================================
echo            DEPLOYMENT STARTED!
echo ========================================
echo.
echo In your browser:
echo 1. Sign up with GitHub (FREE)
echo 2. Click "Connect" next to your repository
echo 3. Click "Create Web Service"
echo 4. Use "Free" plan
echo 5. Wait 2-3 minutes
echo.
echo Your website will be online at:
echo https://reunion-distiller.onrender.com
echo.
echo Press any key to exit...
pause >nul
