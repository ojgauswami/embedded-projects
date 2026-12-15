<div align="center">

  <img src="https://img.shields.io/badge/version-2.0.0-blue" alt="Version">
  <img src="https://img.shields.io/badge/license-MIT-green" alt="License">
  <img src="https://img.shields.io/badge/platforms-Android%20%7C%20iOS%20%7C%20Desktop-lightgrey" alt="Platforms">
  <img src="https://img.shields.io/badge/build-passing-brightgreen" alt="Build Status">
  <img src="https://img.shields.io/badge/OTA-updates-orange" alt="OTA Updates">

  <h1 align="center">Magic IoT Studio Pro</h1>
  
  <p align="center">
    <em>Professional IoT Control Platform — Native Apps with Multi-Device Support</em>
  </p>

  <p align="center">
    Built by <strong>ojgauswami</strong> — Founder & CEO
  </p>

  <h3 align="center">
    <a href="https://github.com/ojgauswami/embedded-projects/releases/latest">⬇️ Download APK</a> •
    <a href="#features">Features</a> •
    <a href="#installation">Installation</a> •
    <a href="#architecture">Architecture</a> •
    <a href="#contributing">Contributing</a>
  </h3>

  <p align="center">
    <a href="https://github.com/ojgauswami/embedded-projects/releases/latest">
      <img src="https://img.shields.io/badge/📱_Download_APK-v2.0.0-green?style=for-the-badge&logo=android" alt="Download APK" width="300">
    </a>
  </p>

</div>

---

## 🚀 Quick Install (30 Seconds)

### For Android Users:
1. **Click the green "Download APK" button above**
2. **Allow installation from unknown sources** (Settings → Security)
3. **Tap the downloaded APK file**
4. **Done!** App is installed and ready to use

### For Desktop Users:
```bash
git clone https://github.com/ojgauswami/embedded-projects.git
cd embedded-projects/magic-iot-studio-pro/apps/desktop
npm install
npm start
```

### For Developers:
See [Installation Guide](#installation) below for full setup instructions.

## 🚀 Overview

Magic IoT Studio is a professional-grade IoT control platform that transforms your everyday devices into powerful controllers. Control your smart home, media, and environment using:

- 📱 **Phone Motion** — Gesture control with accelerometer/gyroscope
- 🎧 **Wireless Earbuds** — Voice commands + audio patterns
- 💻 **Desktop** — Native application with real-time dashboard

**No custom hardware required. Your devices are the IoT controllers.**

---

## ✨ Features

### Multi-Device Control
- **Phone**: Circle, wave, flick gestures → Control lights, music, notifications
- **Earbuds**: Voice commands ("lights on", "play music") + audio patterns (claps, snaps)
- **Desktop**: Native dashboard with real-time device status
- **Device Selection UI**: Choose your controller on the fly

### Gesture Recognition
| Gesture | Motion | Action |
|---------|--------|--------|
| Circle | Rotate phone 360° | Toggle smart lights |
| Wave | Wave left-right | Play/pause music |
| Flick | Quick up/down motion | Send notification |
| Tap (Earbuds) | Single audio spike | Quick action |
| Double-Tap (Earbuds) | Two audio spikes | Next track |

### Voice Commands
- "Lights on/off" → Smart lighting control
- "Play/pause music" → Media control
- "Fan on/off" → Fan control
- "TV on/off" → TV control

### Professional Features
- 🎨 iOS 18 design language with glassmorphism
- ⚡ 60fps smooth animations (Reanimated 3)
- 🔄 Real-time WebSocket communication
- ☁️ Cloud sync with Firebase (free tier)
- 🔐 Enterprise-grade security
- 📊 Professional architecture
- 🔄 OTA updates (no Play Store needed)
- 📱 Multi-device support (phone, earbuds, laptop)

---

## 📸 Screenshots

### Mobile App
- Device selection screen with animated cards
- Gesture control with real-time visualization
- Earbuds control with waveform display
- iOS glassmorphism design

### Desktop App
- Native desktop application (Windows/Mac/Linux)
- Real-time device dashboard
- Control panel for all IoT devices
- Sidebar navigation

*Download the app to experience the full interface.*

---

## 🛠️ Installation

### Prerequisites
- Node.js 18+
- Expo CLI: `npm install -g expo-cli`
- EAS CLI: `npm install -g eas-cli`

### Clone Repository

```bash
git clone https://github.com/ojgauswami/embedded-projects.git
cd embedded-projects/magic-iot-studio-pro
```

### Install Dependencies

```bash
npm install
```

### Start Backend

```bash
cd packages/backend
npm install
npm run dev
```

### Start Mobile App

```bash
cd apps/mobile
npm install
npm start
```

Press `a` for Android or `i` for iOS simulator.

### Start Desktop App

```bash
cd apps/desktop
npm install
npm start
```

### Download APK

**Easiest way:** [Download from Releases](https://github.com/ojgauswami/embedded-projects/releases/latest)

**Or build from source:**

```bash
cd apps/mobile
npm install
eas login
eas build --platform android --profile preview
```

See [RELEASES.md](RELEASES.md) for detailed release notes and download links.

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    Control Layer                             │
├─────────────┬─────────────┬─────────────┬─────────────────┤
│   Phone     │  Earbuds    │   Laptop    │    Desktop      │
│  (React Nat) │  (Voice)    │  (Electron) │   (Electron)    │
└──────┬──────┴──────┬──────┴──────┬──────┴───────┬─────────┘
       │             │             │               │
       └─────────────┴─────────────┴───────────────┘
                     │ WebSocket
         ┌───────────▼───────────┐
         │   Backend (Node.js)   │
         │  - REST API           │
         │  - WebSocket          │
         │  - Gesture Service    │
         │  - Voice Service      │
         └───────────┬───────────┘
                     │
         ┌───────────▼───────────┐
         │   Database (Firebase) │
         │  - Real-time Sync     │
         │  - Device Registry    │
         │  - IoT Actions Log    │
         │  - Automation Rules   │
         └───────────────────────┘
```

---

## 📦 Tech Stack

| Layer | Technology |
|-------|------------|
| **Mobile** | React Native + Expo |
| **Desktop** | Electron |
| **Backend** | Node.js + TypeScript |
| **Real-time** | Socket.io |
| **Database** | Firebase (Realtime) |
| **Build** | Turborepo (Monorepo) |
| **Design** | iOS Human Interface Guidelines |

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style
- TypeScript for type safety
- Professional naming conventions
- Clear comments for complex logic
- Follow existing code structure

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

## 👤 Founder

**ojgauswami** — Founder & CEO

Built with passion for innovation and hardware-constrained IoT solutions.

---

## 🙏 Acknowledgments

- React Native team for amazing framework
- Expo for simplified development
- Firebase for excellent real-time database
- The open-source community

---

<div align="center">

  **Made with ❤️ by ojgauswami**

  [⭐ Star this repo](https://github.com/ojgauswami/embedded-projects) — it helps!

</div>
