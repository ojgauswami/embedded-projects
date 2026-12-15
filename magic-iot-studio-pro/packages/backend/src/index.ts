import express from 'express';
import { createServer } from 'http';
import { Server as SocketIOServer } from 'socket.io';
import cors from 'cors';
import dotenv from 'dotenv';
import { db } from './database';
import { gestureService } from './services/gesture';
import { voiceService } from './services/voice';
import { Device, DeviceType, GestureData, VoiceCommand, IoTControl } from './types';
// fix: import IoTControl from correct path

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
const socketToDevice = new Map<string, string>(); // socket.id -> device.id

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
    console.error('Error fetching devices:', error);
    res.status(500).json({ error: 'Failed to fetch devices' });
  }
});

// register device
app.post('/api/devices', async (req, res) => {
  try {
    const device: Device = req.body;
    
    // validate device
    if (!device.id || !device.type || !device.name) {
      return res.status(400).json({ error: 'Invalid device data' });
    }

    await db.registerDevice(device);
    connectedDevices.set(device.id, device);
    res.json({ success: true, device });
  } catch (error) {
    console.error('Error registering device:', error);
    res.status(500).json({ error: 'Failed to register device' });
  }
});

// websocket connection
io.on('connection', (socket) => {
  console.log('client connected:', socket.id);

  // device connects
  socket.on('device:connect', async (device: Device) => {
    try {
      connectedDevices.set(device.id, device);
      socketToDevice.set(socket.id, device.id);
      await db.updateDeviceStatus(device.id, true);
      io.emit('device:connected', device);
    } catch (error) {
      console.error('Error connecting device:', error);
      socket.emit('error', { message: 'Failed to connect device' });
    }
  });

  // device disconnects
  socket.on('device:disconnect', async (deviceId: string) => {
    try {
      connectedDevices.delete(deviceId);
      socketToDevice.delete(socket.id);
      await db.updateDeviceStatus(deviceId, false);
      io.emit('device:disconnected', deviceId);
    } catch (error) {
      console.error('Error disconnecting device:', error);
    }
  });

  // device selection (which device controls)
  socket.on('device:select', (deviceId: string) => {
    socketToDevice.set(socket.id, deviceId);
    console.log(`Socket ${socket.id} selected device: ${deviceId}`);
    io.emit('device:selected', { socketId: socket.id, deviceId });
  });

  // gesture data from phone
  socket.on('gesture:data', async (data: any) => {
    try {
      const deviceId = socketToDevice.get(socket.id);
      if (!deviceId) {
        console.warn('No device selected for socket:', socket.id);
        return;
      }

      const gesture = gestureService.detectMotionGesture(data);
      if (gesture) {
        gesture.deviceId = deviceId;
        io.emit('gesture:detected', gesture);
      }
    } catch (error) {
      console.error('Error processing gesture:', error);
    }
  });

  // audio data from earbuds
  socket.on('audio:data', async (audioData: Float32Array) => {
    try {
      const deviceId = socketToDevice.get(socket.id);
      if (!deviceId) {
        console.warn('No device selected for socket:', socket.id);
        return;
      }

      // detect audio pattern (clap, snap)
      const gesture = gestureService.detectAudioPattern(audioData);
      if (gesture) {
        gesture.deviceId = deviceId;
        io.emit('gesture:detected', gesture);
      }

      // voice recognition
      const voice = await voiceService.recognizeVoice(audioData);
      if (voice) {
        voice.deviceId = deviceId;
        io.emit('voice:command', voice);
      }
    } catch (error) {
      console.error('Error processing audio:', error);
    }
  });

  // voice command (text)
  socket.on('voice:command', async (text: string) => {
    try {
      const command = voiceService.parseCommand(text);
      if (command) {
        io.emit('voice:command', command);
      }
    } catch (error) {
      console.error('Error processing voice command:', error);
    }
  });

  // iot action from desktop
  socket.on('iot:action', async (action: IoTControl) => {
    try {
      console.log('IoT action received:', action);
      // broadcast to all clients
      io.emit('iot:action', action);
      // log to database
      await db.logAction(action);
    } catch (error) {
      console.error('Error processing IoT action:', error);
    }
  });

  socket.on('disconnect', async () => {
    console.log('client disconnected:', socket.id);
    
    // cleanup device mapping
    const deviceId = socketToDevice.get(socket.id);
    if (deviceId) {
      connectedDevices.delete(deviceId);
      socketToDevice.delete(socket.id);
      try {
        await db.updateDeviceStatus(deviceId, false);
        io.emit('device:disconnected', deviceId);
      } catch (error) {
        console.error('Error updating device status:', error);
      }
    }
  });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => {
  console.log(`magic iot studio backend running on port ${PORT}`);
});
