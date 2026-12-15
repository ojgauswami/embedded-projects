#!/bin/bash
# Magic IoT Studio Pro - APK Release Script
# Usage: ./scripts/release-apk.sh <version>

set -e

VERSION=${1:-2.0.0}
DATE=$(date +%Y-%m-%d)
RELEASE_NOTES="Release v${VERSION} - ${DATE}"

echo "🚀 Building APK for Magic IoT Studio Pro v${VERSION}..."

# Navigate to mobile app directory
cd apps/mobile

# Install dependencies if needed
if [ ! -d "node_modules" ]; then
  echo "📦 Installing dependencies..."
  npm install
fi

# Build APK with EAS
echo "🔨 Building APK..."
eas build --platform android --profile preview --non-interactive

echo "✅ APK built successfully!"
echo ""
echo "📱 To create a GitHub release:"
echo "1. Go to: https://github.com/ojgauswami/embedded-projects/releases/new"
echo "2. Tag: v${VERSION}"
echo "3. Title: Magic IoT Studio Pro v${VERSION}"
echo "4. Upload the APK file from the EAS build output"
echo "5. Add release notes from RELEASES.md"
echo ""
echo "Or use GitHub CLI:"
echo "gh release create v${VERSION} --title 'Magic IoT Studio Pro v${VERSION}' --notes '${RELEASE_NOTES}' path/to/apk"
