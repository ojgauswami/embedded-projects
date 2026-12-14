# Gesture Wand

Control your devices with hand gestures using your smartphone as a magic wand.

## Why This Project?

Traditional gesture control requires expensive hardware (MPU6050, Arduino, ESP32). After researching hardware-constrained IoT, I discovered that modern smartphones already have high-precision accelerometers and gyroscopes. **This project proves you don't need extra hardware — your phone is the wand.**

## How It Works

1. **Phone (Wand)**: Detects motion using DeviceOrientation API
2. **WebSocket**: Sends gesture data to backend in real-time (<100ms)
3. **Backend**: Broadcasts gestures to connected frontend clients
4. **Frontend**: Simulates smart home control (lights, music, notifications)

## Supported Gestures

| Gesture | Motion | Action |
|---|---|---|
| Circle | Rotate phone in circle | Toggle smart light |
| Wave | Wave phone left-right | Play/pause music |
| Flick | Quick flick up/down | Send notification |

## Tech Stack

- **Phone Sensors**: DeviceOrientation API (accelerometer + gyroscope)
- **Communication**: WebSocket (low-latency)
- **Backend**: Node.js + Express + ws
- **Frontend**: HTML + CSS + JavaScript

## Setup

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend (Control Panel)

Open `frontend/index.html` in your browser on your laptop.

### Phone Controller

Open `frontend/phone.html` on your phone and enable motion permissions.

## Architecture

```
Phone (Wand)          Backend (Server)         Frontend (Control)
     │                      │                        │
     ├── motion data ──────→│                        │
     │                      ├── broadcast ──────────→│
     │                      │                        │
     │◄───── ack ───────────│                        │
```

## Gesture Detection Algorithm

Simple but effective approach:
- **Circle**: Cumulative alpha rotation > 50 degrees over 50 samples
- **Wave**: Alternating gamma (left-right) > 15 degrees
- **Flick**: Sudden beta change > 30 degrees within 200ms

## Future Enhancements

- [ ] Custom gesture patterns (user-defined)
- [ ] Voice command integration (Web Speech API)
- [ ] Multiple gesture wands (multi-user)
- [ ] Integration with real smart home APIs

## Learning Outcomes

- Mobile sensor APIs (DeviceOrientation)
- Real-time WebSocket communication
- Gesture recognition algorithms
- Hardware-constrained IoT design

---

**Move your phone like a wand, control your world.**
