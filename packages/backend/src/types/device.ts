// device types - what can control the system
export enum DeviceType {
  PHONE = 'phone',
  EARBUDS = 'earbuds',
  LAPTOP = 'laptop',
  DESKTOP = 'desktop'
}

export interface Device {
  id: string;
  type: DeviceType;
  name: string;
  connected: boolean;
  lastSeen: Date;
  capabilities: {
    motion: boolean;
    voice: boolean;
    camera: boolean;
    touch: boolean;
  };
}

export interface GestureData {
  deviceId: string;
  gesture: 'circle' | 'wave' | 'flick' | 'tap' | 'double_tap';
  confidence: number;
  timestamp: Date;
}

export interface VoiceCommand {
  deviceId: string;
  command: string;
  confidence: number;
  timestamp: Date;
}

export interface AudioPattern {
  deviceId: string;
  pattern: 'clap' | 'snap' | 'whistle';
  confidence: number;
  timestamp: Date;
}
