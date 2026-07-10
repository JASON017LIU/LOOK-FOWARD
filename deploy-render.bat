@echo off
cd /d "%~dp0"
chcp 65001 >nul

echo ==============================
echo   Deploy to Render (FREE!)
echo ==============================
echo.
echo This will deploy your website to Render for FREE!
echo The website will run 24/7, no credit card needed.
echo.

pause

echo.
echo ========================================
echo     STEP 1: Create GitHub Repository
echo ========================================
echo.
echo 1. Go to: https://github.com/new
echo 2. Repository name: awesome-persona-skills-main
echo 3. Make it public
echo 4. Click "Create repository"
echo.
pause

echo.
echo ========================================
echo     STEP 2: Upload your code
echo ========================================
echo.
echo Run these commands in the project folder:
echo.
echo git init
echo git add .
echo git commit -m "Initial commit"
echo git branch -M main
echo git remote add origin https://github.com/YOUR_USERNAME/awesome-persona-skills-main.git
echo git push -u origin main
echo.
echo Replace YOUR_USERNAME with your GitHub username.
echo.
pause

echo.
echo ========================================
echo     STEP 3: Deploy to Render
echo ========================================
echo.
echo 1. Go to: https://render.com/
echo 2. Sign up with GitHub (free)
echo 3. Click "New" -> "Web Service"
echo 4. Connect to your GitHub repository
echo 5. Configure settings:
echo    - Name: reunion-distiller
echo    - Environment: Node
echo    - Build Command: npm install && npm run build
echo    - Start Command: npm run server
echo    - Region: Oregon (US West)
echo    - Plan: Free
echo 6. Click "Create Web Service"
echo.
pause

echo.
echo ========================================
echo     STEP 4: Wait for deployment
echo ========================================
echo.
echo Render will automatically:
echo - Install dependencies
echo - Build your app
echo - Start the server
echo.
echo This takes about 2-3 minutes...
echo.
pause

echo.
echo ========================================
echo            DEPLOYMENT COMPLETE!
echo ========================================
echo.
echo Your website is now online at:
echo https://reunion-distiller.onrender.com
echo.
echo The website runs 24/7 for FREE!
echo No credit card required!
echo.
echo IMPORTANT:
echo - Render free tier may pause after 15 minutes of inactivity
echo - It will automatically restart when someone visits
echo - For always-on, upgrade to $7/month plan
echo.
pause
