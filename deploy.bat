@echo off
echo ==============================================
echo 🚀 PLANORA DEPLOYMENT SCRIPT
echo ==============================================
echo.
echo Step 1: Deleting old placeholder files...
del /F /Q dist\index.html
echo.
echo Step 2: Building production website...
call npm run build
echo.
echo Step 3: Deploying to Firebase Hosting...
call npx firebase deploy --only hosting
echo.
echo ==============================================
echo 🎉 DEPLOYMENT COMPLETE!
echo ==============================================
pause
