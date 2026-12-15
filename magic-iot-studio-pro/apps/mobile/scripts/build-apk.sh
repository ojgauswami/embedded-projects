#!/bin/bash

# Magic IoT Studio - APK Build Script
# Author: ojgauswami, Founder & CEO

set -e

echo "=========================================="
echo "Magic IoT Studio - APK Build Script"
echo "=========================================="
echo ""

# Check if EAS CLI is installed
if ! command -v eas &> /dev/null; then
    echo "EAS CLI not found. Installing..."
    npm install -g eas-cli
fi

# Check if user is logged in
echo "Checking EAS authentication..."
if ! eas whoami &> /dev/null; then
    echo "Please login to EAS:"
    eas login
fi

# Build APK
echo ""
echo "Building APK for production..."
echo "This may take several minutes..."
echo ""

eas build --platform android --profile apk

echo ""
echo "=========================================="
echo "APK build completed successfully!"
echo "=========================================="
echo ""
echo "You can download the APK from the EAS dashboard or use the link provided above."
