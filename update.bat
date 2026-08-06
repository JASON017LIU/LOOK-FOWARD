@echo off
cd /d "%~dp0"
chcp 65001 >nul

echo ==============================
echo   One-Click Update Website
echo ==============================
echo.
echo This will update your website on Railway!
echo Just follow the prompts...
echo.

echo.
echo [1/3] Checking for changes...
git status

echo.
echo [2/3] Adding and committing changes...
git add .
set /p COMMIT_MSG=Enter update message (e.g., "fixed bug"): 
git commit -m "%COMMIT_MSG%"

echo.
echo [3/3] Pushing to GitHub...
git push origin main

echo.
echo ========================================
echo            UPDATE STARTED!
echo ========================================
echo.
echo Your code has been uploaded to GitHub.
echo Railway will automatically detect the changes
echo and redeploy your website in 1-2 minutes.
echo.
echo Press any key to exit...
pause >nul
