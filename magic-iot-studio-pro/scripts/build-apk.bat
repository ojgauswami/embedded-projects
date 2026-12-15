@echo off
REM Build Magic IoT Studio APK
REM Author: ojgauswami

echo 🚀 Building Magic IoT Studio APK...

REM Check if EAS CLI is installed
where eas >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ EAS CLI not found. Installing...
    npm install -g eas-cli
)

echo 📦 Building preview APK...
cd apps\mobile
eas build --platform android --profile preview

echo ✅ Build complete!
echo 📱 Download from: https://github.com/ojgauswami/embedded-projects/releases
pause
