# Build Instructions

## Building Android APK

### Prerequisites
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- EAS CLI: `npm install -g eas-cli`
- Expo account (free)

### Setup

```bash
# Login to Expo
eas login

# Configure project
eas build:configure
```

### Build APK (Preview)

```bash
cd apps/mobile
eas build --platform android --profile preview
```

### Build APK (Production)

```bash
cd apps/mobile
eas build --platform android --profile production
```

### Download APK

After build completes, EAS provides a download link. The APK will be:
- Name: `magic-iot-studio-1.0.0.apk`
- Size: ~50MB
- Compatible: Android 7.0+

### Upload to GitHub Releases

```bash
# Download the APK from EAS
# Then upload via GitHub CLI:
gh release create v1.0.0 magic-iot-studio-1.0.0.apk --notes "Initial release"
```

## Troubleshooting

**Build fails with authentication error:**
```bash
eas logout
eas login
```

**APK not installing:**
- Enable "Install from unknown sources" in Android settings
- Android 8.0+ allows browser-downloaded APKs

## Founder: ojgauswami
## Version: 1.0.0
