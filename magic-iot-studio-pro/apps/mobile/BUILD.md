# Magic IoT Studio - APK Build Guide

**Author:** ojgauswami, Founder & CEO
**Version:** 1.0.0
**Last Updated:** 2024

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [EAS Build Configuration](#eas-build-configuration)
3. [Building APK Locally](#building-apk-locally)
4. [Building with EAS](#building-with-eas)
5. [GitHub Releases Integration](#github-releases-integration)
6. [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before building the APK, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **EAS CLI** (`npm install -g eas-cli`)
- **Expo account** (sign up at [expo.dev](https://expo.dev))
- **Git** (for GitHub Releases integration)

### Install EAS CLI

```bash
npm install -g eas-cli
```

### Login to EAS

```bash
eas login
```

---

## EAS Build Configuration

The project uses EAS Build for building Android APKs. Configuration is stored in `eas.json`.

### Build Profiles

- **development**: Development build with debugging enabled
- **preview**: Internal distribution builds for testing
- **production**: Store-ready builds
- **apk**: Direct APK builds for internal distribution

### app.config.js

App metadata is configured in `app.config.js`:

- **App Name:** Magic IoT Studio
- **Bundle ID:** com.magiciot.studio
- **Version:** 1.0.0
- **Author:** ojgauswami, Founder & CEO

---

## Building APK Locally

### Using Build Scripts

#### Linux/Mac

```bash
cd apps/mobile
chmod +x scripts/build-apk.sh
./scripts/build-apk.sh
```

#### Windows

```bash
cd apps/mobile
scripts\build-apk.bat
```

### Manual Build

```bash
cd apps/mobile
eas build --platform android --profile apk
```

### Build Options

- **--profile apk**: Build APK directly (default)
- **--profile production**: Build for Play Store release
- **--local**: Build locally instead of on EAS servers
- **--non-interactive**: Run without prompts (useful for CI/CD)

---

## Building with EAS

### Step 1: Configure Project

First time setup:

```bash
cd apps/mobile
eas build:configure
```

This will create/update your `eas.json` configuration.

### Step 2: Build APK

```bash
eas build --platform android --profile apk
```

### Step 3: Download APK

After the build completes, EAS will provide a download link. You can also:

1. Visit [expo.dev](https://expo.dev)
2. Navigate to your project
3. Go to the "Builds" tab
4. Download the APK from the latest build

---

## GitHub Releases Integration

Automated build and upload to GitHub Releases is supported via the provided scripts.

### Setup Environment Variables

```bash
export GITHUB_TOKEN=your_github_personal_access_token
export GITHUB_REPOSITORY=ojgauswami/magic-iot-studio
```

### Create GitHub Personal Access Token

1. Go to GitHub Settings → Developer Settings → Personal Access Tokens
2. Generate a new token with `repo` scope
3. Save the token securely

### Run Build and Upload

```bash
cd apps/mobile
chmod +x scripts/build-and-upload.sh
./scripts/build-and-upload.sh
```

This script will:

1. Build the APK using EAS
2. Download the APK artifact
3. Create a new GitHub Release
4. Upload the APK to the release

### CI/CD Integration (GitHub Actions)

Create `.github/workflows/build-apk.yml`:

```yaml
name: Build APK

on:
  push:
    tags:
      - 'v*'

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: |
          cd apps/mobile
          npm install
          
      - name: Install EAS CLI
        run: npm install -g eas-cli
        
      - name: Login to EAS
        run: eas login --non-interactive
        env:
          EXPO_TOKEN: ${{ secrets.EXPO_TOKEN }}
          
      - name: Build APK
        run: |
          cd apps/mobile
          eas build --platform android --profile apk --non-interactive
        env:
          EXPO_TOKEN: ${{ secrets.EXPO_TOKEN }}
          
      - name: Create Release
        uses: softprops/action-gh-release@v1
        with:
          files: apps/mobile/*.apk
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

---

## Troubleshooting

### Build Fails with Authentication Error

**Problem:** EAS authentication failed

**Solution:**
```bash
eas logout
eas login
```

### Build Times Out

**Problem:** Build takes too long or times out

**Solution:**
- Check your internet connection
- Try building with `--local` flag
- Monitor build progress on expo.dev

### APK Won't Install

**Problem:** APK installation fails on device

**Solution:**
- Enable "Install from Unknown Sources" in device settings
- Ensure target device Android version is compatible
- Check that the bundle ID matches your signing configuration

### Missing Dependencies

**Problem:** Build fails due to missing dependencies

**Solution:**
```bash
cd apps/mobile
npm install
eas build --platform android --profile apk
```

### Google Play Store Upload Issues

**Problem:** Play Store rejects the APK

**Solution:**
- Use `--profile production` for Play Store builds
- Ensure you have the proper signing keys configured
- Check that version codes are incremented correctly

---

## Support

For issues related to:
- **EAS Build:** [Expo Documentation](https://docs.expo.dev/build/introduction/)
- **React Native:** [React Native Docs](https://reactnative.dev/)
- **Project-specific:** Contact support@magiciot.studio

---

## License

© 2024 Magic IoT Studio. All rights reserved.
Built by ojgauswami, Founder & CEO.
