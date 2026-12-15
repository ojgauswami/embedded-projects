# Build Scripts

This directory contains build scripts for Magic IoT Studio.

## Scripts

### build-apk.sh
Linux/Mac script to build Android APK using EAS Build.

**Usage:**
```bash
chmod +x build-apk.sh
./build-apk.sh
```

### build-apk.bat
Windows batch script to build Android APK using EAS Build.

**Usage:**
```bash
build-apk.bat
```

### build-and-upload.sh
Linux/Mac script to build APK and upload to GitHub Releases.

**Prerequisites:**
- GITHUB_TOKEN environment variable set
- GITHUB_REPOSITORY environment variable set (format: owner/repo)

**Usage:**
```bash
export GITHUB_TOKEN=your_token
export GITHUB_REPOSITORY=ojgauswami/magic-iot-studio
chmod +x build-and-upload.sh
./build-and-upload.sh
```

---

**Author:** ojgauswami, Founder & CEO
**Copyright:** © 2024 Magic IoT Studio. All rights reserved.
