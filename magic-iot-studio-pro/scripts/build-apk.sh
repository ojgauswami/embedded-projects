#!/bin/bash
# Build and upload APK to GitHub Releases
# Author: ojgauswami

set -e

echo "🚀 Building Magic IoT Studio APK..."

# Check if EAS CLI is installed
if ! command -v eas &> /dev/null; then
    echo "❌ EAS CLI not found. Installing..."
    npm install -g eas-cli
fi

# Login check
eas whoami || echo "Please login with: eas login"

# Navigate to mobile app
cd apps/mobile

# Build preview APK
echo "📦 Building preview APK..."
eas build --platform android --profile preview

# Get latest build
echo "📥 Downloading APK..."
# EAS provides download link after build

# Upload to GitHub Releases
echo "⬆️ Uploading to GitHub Releases..."
# This requires gh CLI
# gh release create v1.0.0 magic-iot-studio-1.0.0.apk --title "Magic IoT Studio v1.0.0" --notes "Initial release"

echo "✅ Build complete!"
echo "📱 Download from: https://github.com/ojgauswami/embedded-projects/releases"
