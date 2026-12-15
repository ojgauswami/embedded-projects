# Magic IoT Studio Pro — Build Scripts

## Quick Build

### Windows
```bash
scripts\build-apk.bat
```

### Linux/Mac
```bash
./scripts/build-apk.sh
```

## Manual Build Steps

1. **Login to Expo**
```bash
eas login
```

2. **Build APK**
```bash
cd apps/mobile
eas build --platform android --profile preview
```

3. **Download APK**
- EAS will provide a download link
- Save as `magic-iot-studio-1.0.0.apk`

4. **Upload to GitHub Releases**
```bash
gh release create v1.0.0 magic-iot-studio-1.0.0.apk --title "Magic IoT Studio v1.0.0" --notes "Initial release"
```

## Requirements

- Node.js 18+
- EAS CLI: `npm install -g eas-cli`
- Expo account (free)
- GitHub CLI (optional): `npm install -g gh`

## Author

Built by **ojgauswami** — Founder & CEO
