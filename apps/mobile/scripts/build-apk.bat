@echo off
REM Magic IoT Studio - APK Build Script (Windows)
REM Author: ojgauswami, Founder & CEO

echo ==========================================
echo Magic IoT Studio - APK Build Script
echo ==========================================
echo.

REM Check if EAS CLI is installed
where eas >nul 2>nul
if %errorlevel% neq 0 (
    echo EAS CLI not found. Installing...
    call npm install -g eas-cli
)

REM Check if user is logged in
echo Checking EAS authentication...
eas whoami >nul 2>nul
if %errorlevel% neq 0 (
    echo Please login to EAS:
    call eas login
)

REM Build APK
echo.
echo Building APK for production...
echo This may take several minutes...
echo.

call eas build --platform android --profile apk

echo.
echo ==========================================
echo APK build completed successfully!
echo ==========================================
echo.
echo You can download the APK from the EAS dashboard or use the link provided above.
pause
