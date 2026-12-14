# Magic IoT Studio Pro

**Professional-Grade IoT Control Platform — Native Apps with Multi-Device Support**

## Vision

After extensive research into hardware-constrained IoT development, I discovered that modern devices (smartphones, wireless earbuds, laptops) already contain all the sensors needed for embedded control. This project proves that **innovation doesn't require custom hardware** — your existing devices are the IoT controllers.

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        Control Layer                            │
├─────────────┬─────────────┬─────────────┬─────────────────────┤
│   Phone     │  Earbuds    │   Laptop    │     Desktop         │
│  (React     │  (Voice +   │  (Electron) │  (Electron)         │
│   Native)   │   Audio)    │             │                     │
└──────┬──────┴──────┬──────┴──────┬──────┴─────────┬───────────┘
       │             │             │               │
       └─────────────┴─────────────┴───────────────┘
                     │
         ┌───────────▼───────────┐
         │   Backend (Node.js)   │
         │  - REST API           │
         │  - WebSocket          │
         │  - Real-time Events   │
         └───────────┬───────────┘
                     │
         ┌───────────▼───────────┐
         │   Database (Supabase) │
         │  - Device Registry    │
         │  - IoT Actions Log    │
         │  - Automation Rules   │
         └──────────────────────┘
```

## Features

### Multi-Device Control
- **Phone**: Motion sensors (accelerometer/gyroscope) for gesture control
- **Wireless Earbuds**: Voice commands + audio pattern detection (claps, snaps)
- **Laptop/Desktop**: Keyboard/mouse + camera + touch
- **Device Selection UI**: Choose which device controls your system

### Gesture Recognition
- Circle gesture → Toggle smart lights
- Wave gesture → Play/pause music
- Flick gesture → Send notifications
- Tap gesture (earbuds) → Quick action
- Double-tap gesture (earbuds) → Next track

### Voice Commands
- "Lights on/off" → Control lighting
- "Play/pause music" → Music control
- "Fan on/off" → Fan control
- "TV on/off" → TV control
- Supports natural language variations

### Audio Patterns
- Single clap → Toggle
- Double clap → Next track
- Whistle → Stop

## Tech Stack

| Layer | Technology | Reason |
|---|---|---|
| **Mobile** | React Native + Expo | iOS/Android native performance |
| **Desktop** | Electron | Cross-platform native apps |
| **Backend** | Node.js + TypeScript | Industry standard, type-safe |
| **Real-time** | Socket.io | Professional event-driven |
| **Database** | Supabase (PostgreSQL) | Relational + real-time |
| **Design** | iOS Human Interface Guidelines | Apple-level polish |
| **State** | Zustand + React Query | Modern state management |
| **Animations** | React Native Reanimated | 60fps smooth |

## Getting Started

### Prerequisites
- Node.js 18+
- Expo CLI (for mobile)
- Git

### Installation

```bash
# clone repo
git clone https://github.com/ojgauswami/embedded-projects.git
cd embedded-projects/magic-iot-studio-pro

# install dependencies
npm install

# start backend
cd packages/backend
npm install
npm run dev

# start mobile app
cd apps/mobile
npm install
npm start

# start desktop app
cd apps/desktop
npm install
npm start
```

## Device Connection

1. **Open mobile app** → Select controller device (phone/earbuds/laptop)
2. **Open desktop app** → Shows connected devices and control panel
3. **Make gestures** → Desktop app responds in real-time

## Project Structure

```
magic-iot-studio-pro/
├── apps/
│   ├── mobile/          # React Native app
│   ├── desktop/         # Electron app
│   └── web/             # Web fallback
├── packages/
│   ├── backend/         # Node.js + TypeScript
│   ├── shared/          # Shared types/utils
│   └── ui-kit/          # iOS design system
├── infra/
│   ├── docker/          # Docker configurations
│   └── k8s/             # Kubernetes (optional)
└── docs/
    ├── api/             # API documentation
    └── architecture/    # System design
```

## Open Source

This project is fully open source. Contributions welcome!

## Future Roadmap

- [ ] Multi-user collaboration
- [ ] Voice recognition with Whisper AI
- [ ] ML-based gesture training
- [ ] Smart home API integrations
- [ ] Cloud deployment (Vercel + Render)
- [ ] CI/CD with GitHub Actions

---

**Built with professional standards — zero hardware, infinite possibilities.**
