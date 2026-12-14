# System Architecture

## Overview

Magic IoT Studio Pro is a distributed IoT control platform that leverages consumer devices (phones, earbuds, laptops) as embedded controllers. The system follows an event-driven architecture with real-time communication.

## Component Diagram

```
┌──────────────────────────────────────────────────────────────┐
│                        Client Layer                          │
├──────────────┬──────────────┬──────────────┬───────────────┤
│  Mobile App  │  Desktop App │  Web App     │  Earbuds      │
│  (React Nat) │  (Electron)  │  (React)     │  (Bluetooth)  │
│              │              │              │               │
│ - Motion     │ - Keyboard   │ - Mouse      │ - Voice       │
│ - Camera     │ - Camera     │ - Camera     │ - Audio       │
│ - Touch      │ - Touch      │ - Touch      │               │
└──────┬───────┴──────┬───────┴──────┬───────┴───────┬───────┘
       │              │              │               │
       └──────────────┴──────────────┴───────────────┘
                      │ WebSocket
         ┌────────────▼────────────┐
         │   API Gateway (Express) │
         │                        │
         │ - Authentication       │
         │ - Rate Limiting        │
         │ - Request Routing      │
         └────────────┬───────────┘
                      │
       ┌──────────────┴──────────────┐
       │   Service Layer            │
       ├──────────┬──────────────────┤
       │ Gesture  │   Voice          │
       │ Service  │   Service        │
       │          │                  │
       │ - Motion │ - Speech-to-Text │
       │   Detect │ - Pattern Detect │
       │ - Audio  │ - Command Parse  │
       │   Detect │                  │
       └──────┬───┴──────────────────┘
              │
       ┌──────▼──────┐
       │  Database   │
       │  (Supabase) │
       │             │
       │ - Devices   │
       │ - Actions   │
       │ - Rules     │
       └─────────────┘
```

## Data Flow

### Gesture Control Flow

```
1. Phone Motion Sensors (Accelerometer)
   ↓
2. DeviceOrientation API (Browser/Native)
   ↓
3. WebSocket → Backend
   ↓
4. Gesture Recognition Service
   ↓
5. Match with Automation Rules
   ↓
6. Execute IoT Action
   ↓
7. Broadcast to Desktop App
   ↓
8. UI Update (60fps)
```

### Voice Command Flow

```
1. Earbuds Microphone
   ↓
2. Audio Stream → Backend
   ↓
3. Voice Recognition Service (Whisper/Google)
   ↓
4. Command Parsing
   ↓
5. Match with IoT Actions
   ↓
6. Execute Action
   ↓
7. Haptic Feedback to Earbuds
```

## API Design

### REST Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/devices` | List all connected devices |
| POST | `/api/devices` | Register new device |
| PUT | `/api/devices/:id` | Update device status |
| GET | `/api/automation` | Get automation rules |
| POST | `/api/automation` | Create automation rule |

### WebSocket Events

| Event | Direction | Payload |
|---|---|---|
| `device:connect` | Client → Server | Device info |
| `gesture:data` | Client → Server | Motion/audio data |
| `gesture:detected` | Server → Client | Recognized gesture |
| `voice:command` | Server → Client | Parsed command |
| `iot:action` | Server → Client | IoT action to execute |

## Database Schema

### devices table
```sql
CREATE TABLE devices (
  id UUID PRIMARY KEY,
  type VARCHAR(50),
  name VARCHAR(100),
  connected BOOLEAN,
  last_seen TIMESTAMP,
  capabilities JSONB,
  created_at TIMESTAMP
);
```

### iot_actions table
```sql
CREATE TABLE iot_actions (
  id UUID PRIMARY KEY,
  device_id UUID REFERENCES devices(id),
  action VARCHAR(50),
  parameters JSONB,
  timestamp TIMESTAMP
);
```

### automation_rules table
```sql
CREATE TABLE automation_rules (
  id UUID PRIMARY KEY,
  device_id UUID REFERENCES devices(id),
  trigger JSONB,
  actions JSONB,
  enabled BOOLEAN
);
```

## Security

- JWT authentication for device registration
- Rate limiting on API endpoints
- Encrypted WebSocket connections (WSS)
- Device-specific access tokens
- Input validation with Zod

## Scalability

- Horizontal scaling: Multiple backend instances
- Redis for session management
- Supabase auto-scaling for database
- CDN for static assets

## Monitoring

- Health check endpoint
- Device heartbeat monitoring
- Action logging
- Error tracking (Sentry)

---

**Enterprise-grade architecture for consumer-device IoT.**
