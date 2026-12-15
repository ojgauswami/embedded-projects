# Magic IoT Studio Pro — APK Releases

## 📱 Latest Release: v2.0.0

**Release Date:** December 15, 2026  
**Version:** 2.0.0  
**Package:** com.imagiciot  
**APK Size:** ~45 MB  
**Min Android:** 8.0 (API 26)

---

## 🚀 What's New in v2.0.0

### ✨ Major Improvements

- **iOS 18 UI/UX Overhaul** — Complete redesign with Apple Human Interface Guidelines
- **Glassmorphism Design** — Frosted glass effects with blur
- **Smooth Animations** — 60fps animations with Reanimated 3
- **Haptic Feedback** — Tactile responses on all interactions
- **Dark Mode** — Optimized for OLED displays

### 🔧 Technical Upgrades

- **Firebase Migration** — Replaced Supabase with Firebase (better real-time)
- **OTA Updates** — Over-the-air updates without Play Store
- **Security Enhancements** — Rate limiting, input sanitization, encryption
- **Performance** — Optimized for faster load times

### 🎯 New Features

- **Sensor Visualization** — Real-time X, Y, Z coordinate display
- **Audio Level Meter** — Visual audio waveform during voice commands
- **Command History** — Track all voice commands with timestamps
- **Gesture Library** — Visual guide for all supported gestures
- **Audio Patterns** — Clap detection, whistle recognition
- **Multi-Device Support** — Phone, earbuds, laptop control

### 🐛 Bug Fixes

- Fixed desktop socket.io connection
- Fixed backend memory leak
- Improved error handling
- Added proper TypeScript types

---

## 📥 Download APK

### Option 1: Direct Download (Recommended)

**[Download Magic IoT Studio v2.0.0 APK](https://github.com/ojgauswami/embedded-projects/releases/latest)**

### Option 2: Build from Source

```bash
# Clone repository
git clone https://github.com/ojgauswami/embedded-projects.git
cd embedded-projects/magic-iot-studio-pro/apps/mobile

# Install dependencies
npm install

# Build APK
eas build --platform android --profile preview
```

---

## 📋 Installation Instructions

1. **Download the APK** from the link above
2. **Enable Unknown Sources** on your Android device:
   - Settings → Security → Unknown Sources → Enable
3. **Install the APK** by tapping the downloaded file
4. **Grant Permissions** when prompted (microphone, motion sensors)
5. **Launch the app** and follow the onboarding

---

## 🔄 Previous Releases

### v1.0.0 — December 10, 2026
- Initial release
- Basic gesture control
- Voice commands
- Desktop app
- WebSocket backend

---

## 🐛 Report Issues

Found a bug? [Create an issue](https://github.com/ojgauswami/embedded-projects/issues)

---

## 📞 Support

- **GitHub Issues:** https://github.com/ojgauswami/embedded-projects/issues
- **Documentation:** See README.md in the repository

---

**Built by ojgauswami — Founder & CEO**  
**Magic IoT Studio Pro v2.0.0**
