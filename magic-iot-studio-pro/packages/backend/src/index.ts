import express from 'express';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import { db } from './database';
import { gestureService } from './services/gesture';
import { voiceService } from './services/voice';
import { Device, DeviceType, GestureData, VoiceCommand } from './types';

dotenv.config();

const app = express();
const httpServer = createServer(app);
const io = new SocketIOServer(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

app.use(cors());
app.use(express.json());

// connected devices
const connectedDevices = new Map<string, Device>();

// health check
app.get('/health', (req, res) => {
  res.json({ 
    status: 'ok',
    connectedDevices: connectedDevices.size,
    timestamp: new Date()
  });
});

// get all devices
app.get('/api/devices', async (req, res) => {
  try {
    const devices = await db.getDevices();
    res.json(devices);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch devices' });
  }
});

// register device
app.post('/api/devices', async (req, res) => {
  try {
    const device: Device = req.body;
    await db.registerDevice(device);
    connectedDevices.set(device.id, device);
    res.json({ success: true, device });
  } catch (error) {
    res.status(500).json({ error: 'Failed to register device' });
  }
});

// websocket connection
io.on('connection', (socket) => {
  console.log('client connected:', socket.id);

  // device connects
  socket.on('device:connect', async (device: Device) => {
    connectedDevices.set(device.id, device);
    await db.updateDeviceStatus(device.id, true);
    io.emit('device:connected', device);
  });

  // device disconnects
  socket.on('device:disconnect', async (deviceId: string) => {
    connectedDevices.delete(deviceId);
    await db.updateDeviceStatus(deviceId, false);
    io.emit('device:disconnected', deviceId);
  });

  // gesture data from phone
  socket.on('gesture:data', async (data: any) => {
    const gesture = gestureService.detectMotionGesture(data);
    if (gesture) {
      // broadcast to all connected clients
      io.emit('gesture:detected', gesture);
    }
  });

  // audio data from earbuds
  socket.on('audio:data', async (audioData: Float32Array) => {
    // detect audio pattern (clap, snap)
    const gesture = gestureService.detectAudioPattern(audioData);
    if (gesture) {
      io.emit('gesture:detected', gesture);
    }

    // voice recognition
    const voice = await voiceService.recognizeVoice(audioData);
    if (voice) {
      io.emit('voice:command', voice);
    }
  });

  // voice command (text)
  socket.on('voice:command', async (text: string) => {
    const command = voiceService.parseCommand(text);
    if (command) {
      io.emit('voice:command', command);
    }
  });

  socket.on('disconnect', () => {
    console.log('client disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
  console.log(`magic iot studio backend running on port ${PORT}`);
});
