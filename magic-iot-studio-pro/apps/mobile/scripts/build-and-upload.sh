#!/bin/bash

# Magic IoT Studio - Build and Upload to GitHub Releases
# Author: ojgauswami, Founder & CEO

set -e

echo "=========================================="
echo "Magic IoT Studio - Build & Upload Script"
echo "=========================================="
echo ""

# Check for required environment variables
if [ -z "$GITHUB_TOKEN" ]; then
    echo "Error: GITHUB_TOKEN environment variable is required"
    echo "Please set it with: export GITHUB_TOKEN=your_token"
    exit 1
fi

if [ -z "$GITHUB_REPOSITORY" ]; then
    echo "Error: GITHUB_REPOSITORY environment variable is required"
    echo "Format: owner/repo (e.g., ojgauswami/magic-iot-studio)"
    exit 1
fi

# Get version from app.config.js
VERSION=$(node -e "const config = require('../app.config.js'); console.log(config.version);")
echo "Building version: $VERSION"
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

# Build APK with output
echo ""
echo "Building APK for production..."
echo "This may take several minutes..."
echo ""

BUILD_OUTPUT=$(eas build --platform android --profile apk --non-interactive --json)
BUILD_ID=$(echo $BUILD_OUTPUT | jq -r '.buildId')
BUILD_STATUS=$(echo $BUILD_OUTPUT | jq -r '.status')

if [ "$BUILD_STATUS" != "finished" ]; then
    echo "Build failed with status: $BUILD_STATUS"
    exit 1
fi

echo "Build completed with ID: $BUILD_ID"
echo ""

# Download the APK
echo "Downloading APK..."
ARTIFACT_URL=$(echo $BUILD_OUTPUT | jq -r '.artifacts.buildUrl')
curl -L -o "magic-iot-studio-$VERSION.apk" "$ARTIFACT_URL"

echo "APK downloaded: magic-iot-studio-$VERSION.apk"
echo ""

# Create GitHub Release
echo "Creating GitHub Release..."
RELEASE_TAG="v$VERSION"
RELEASE_NAME="Magic IoT Studio v$VERSION"

RELEASE_DATA=$(curl -s -X POST \
    -H "Authorization: token $GITHUB_TOKEN" \
    -H "Accept: application/vnd.github.v3+json" \
    "https://api.github.com/repos/$GITHUB_REPOSITORY/releases" \
    -d "{
        \"tag_name\": \"$RELEASE_TAG\",
        \"name\": \"$RELEASE_NAME\",
        \"body\": \"Magic IoT Studio v$VERSION Release\\n\\nChangelog:\\n- Production-ready build\\n- IoT device management\\n- Real-time monitoring\\n\\nBuilt by ojgauswami, Founder & CEO\",
        \"draft\": false,
        \"prerelease\": false
    }")

RELEASE_ID=$(echo $RELEASE_DATA | jq -r '.id')
UPLOAD_URL=$(echo $RELEASE_DATA | jq -r '.upload_url' | sed 's/{?name,label}//')

echo "Release created: $RELEASE_ID"
echo ""

# Upload APK to release
echo "Uploading APK to GitHub Release..."
curl -s -X POST \
    -H "Authorization: token $GITHUB_TOKEN" \
    -H "Content-Type: application/vnd.android.package-archive" \
    -H "Accept: application/vnd.github.v3+json" \
    "$UPLOAD_URL?name=magic-iot-studio-$VERSION.apk" \
    --data-binary @"magic-iot-studio-$VERSION.apk"

echo ""
echo "=========================================="
echo "Build and upload completed successfully!"
echo "=========================================="
echo ""
echo "Release: https://github.com/$GITHUB_REPOSITORY/releases/tag/$RELEASE_TAG"
echo "APK: magic-iot-studio-$VERSION.apk"
