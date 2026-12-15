# Magic IoT Studio v1.0.0

## 🎉 Initial Release

Professional IoT Control Platform with native apps for Android, iOS, and Desktop.

## Features

### Multi-Device Control
- 📱 **Phone**: Motion sensors (accelerometer/gyroscope) for gesture control
- 🎧 **Earbuds**: Voice commands + audio patterns (claps, snaps)
- 💻 **Desktop**: Native Electron app with real-time dashboard
- ⚙️ **Device Selection**: Choose your controller on the fly

### Gesture Recognition
| Gesture | Motion | Action |
|---------|--------|--------|
| Circle | Rotate phone 360° | Toggle smart lights |
| Wave | Wave left-right | Play/pause music |
| Flick | Quick up/down | Send notification |
| Tap (Earbuds) | Single audio spike | Quick action |
| Double-Tap (Earbuds) | Two audio spikes | Next track |

### Voice Commands
- "Lights on/off" → Smart lighting
- "Play/pause music" → Media control
- "Fan on/off" → Fan control
- "TV on/off" → TV control

### Audio Patterns
- Single clap → Toggle
- Double clap → Next track
- Whistle → Stop

## Tech Stack

- **Mobile**: React Native + Expo
- **Desktop**: Electron
- **Backend**: Node.js + TypeScript
- **Real-time**: Socket.io
- **Database**: Supabase
- **Build**: Turborepo

## Installation

### Android APK
1. Download `magic-iot-studio-1.0.0.apk`
2. Install on your Android device
3. Grant permissions when prompted

### Build from Source
See [BUILD.md](BUILD.md) for detailed instructions.

## Screenshots

*Add screenshots here*

## Known Issues

- APK build requires EAS CLI setup
- Supabase credentials needed for full functionality
- Some features are simulated (to be connected to real IoT devices)

## What's Next

- [ ] Real smart home API integrations
- [ ] ML-based gesture training
- [ ] Multi-user collaboration
- [ ] Cloud deployment

---

**Built by ojgauswami — Founder & CEO**
