# Magic IoT Studio

A collection of **three innovative IoT projects** that leverage a smartphone as the embedded device instead of traditional microcontrollers. This approach was chosen after extensive research into hardware-constrained IoT development — proving that **innovation doesn't require expensive hardware**.

> **"When you don't have the tools, you build them."** — A research-driven approach to embedded systems using smartphones as IoT gateways.

## Why Smartphone as Embedded Device?

After exploring traditional embedded development (Arduino, ESP32, Raspberry Pi), I realized:
- Cost barrier for beginners (boards, sensors, breadboards, wires)
- Limited access to hardware in certain regions
- Long shipping times for components
- But — every modern smartphone has: accelerometer, gyroscope, camera, WiFi, Bluetooth, microphone

**The smart move:** Use the smartphone as the embedded device. It's already an IoT platform with all the sensors we need.

## Projects

| # | Project | Smartphone Sensors Used | Features | Tech Stack |
|---|---|---|---|---|
| 1 | [Gesture Wand](gesture-wand/) | Accelerometer, Gyroscope | Circle, wave, swipe gestures control web UI | Node.js backend, WebSocket, Motion API |
| 2 | [Smart Mirror](smart-mirror/) | Camera, Display | Fullscreen mirror with weather, time, widgets | React frontend, Supabase backend |
| 3 | [Air Canvas](air-canvas/) | Camera, Touch | Hand tracking drawing, cloud save, gallery | MediaPipe Hands, Vite, Supabase |

## Architecture

```
┌─────────────────┐         ┌─────────────────┐         ┌─────────────────┐
│   Smartphone    │         │   Laptop (Dev)  │         │   Cloud (Supabase)│
│   (Embedded)    │◄────────┤   (Backend)     │◄────────┤   (Database)    │
│                 │  HTTPS  │                 │  HTTPS  │                 │
│ - Accelerometer │         │ - Node.js/Express│         │ - PostgreSQL     │
│ - Gyroscope     │         │ - WebSocket     │         │ - Auth           │
│ - Camera        │         │ - REST API      │         │ - Storage        │
│ - Microphone    │         │                 │         │                 │
└─────────────────┘         └─────────────────┘         └─────────────────┘
```

## Research & Learning Path

1. **Phase 1:** Studied traditional embedded systems (Arduino, ESP32) — understood limitations
2. **Phase 2:** Researched smartphone sensor APIs (Web Motion API, DeviceOrientation, MediaPipe)
3. **Phase 3:** Built proof-of-concept for each project using browser-native APIs
4. **Phase 4:** Integrated with cloud backend for real IoT functionality
5. **Phase 5:** Deployed on free infrastructure (Vercel, Render, Supabase)

## Key Features

### Gesture Wand
- Real-time gesture recognition using smartphone motion sensors
- Low-latency WebSocket communication (sub-100ms)
- Voice command integration via Web Speech API
- Custom gesture patterns (user-configurable)

### Smart Mirror
- Camera-based mirror overlay effect
- Live weather data (OpenWeather API)
- Customizable widget system
- Dark mode with ambient light sensor

### Air Canvas
- MediaPipe Hands for real-time hand tracking
- Multi-color drawing with variable brush sizes
- Cloud-save artwork to Supabase
- Gallery view with pagination
- Touch + gesture control

## Tech Stack (100% Free)

| Component | Technology | Free Tier |
|---|---|---|
| Frontend | React + Vite | ✅ |
| Backend | Node.js + Express | ✅ |
| Database | Supabase (PostgreSQL) | ✅ 500MB |
| Hosting | Vercel (frontend) | ✅ |
| Backend Hosting | Render (Node.js) | ✅ |
| Hand Tracking | MediaPipe (Google) | ✅ Open Source |
| Voice | Web Speech API | ✅ Built-in |

## Getting Started

Each project has its own README with setup instructions:
- Clone this repo
- Navigate to project folder
- Run `npm install`
- Follow project-specific setup

## Learning Outcomes

This project demonstrates:
- **Problem-solving** — Working around hardware constraints
- **Full-stack IoT** — From sensors to cloud database
- **Modern web APIs** — Motion, Speech, MediaPipe
- **Cloud integration** — Real-time data sync
- **Deployment** — Free hosting, CI/CD

## Future Roadmap

- [ ] Add more gesture patterns
- [ ] Smart mirror widget marketplace
- [ ] Air canvas collaboration (multi-user)
- [ ] Voice-controlled smart home integration
- [ ] Bluetooth low-energy (BLE) for device control

## License

MIT License — Use freely, credit appreciated.

---

**Built with innovation, not hardware.**
