// Firebase Database Service - replaces Supabase
import firebase from 'firebase/compat/app';
import 'firebase/compat/database';
import 'firebase/compat/auth';
import { Device, DeviceType, GestureData, VoiceCommand, IoTControl } from '../types';

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY || 'demo-key',
  authDomain: process.env.FIREBASE_AUTH_DOMAIN || 'demo.firebaseapp.com',
  databaseURL: process.env.FIREBASE_DATABASE_URL || 'https://demo.firebaseio.com',
  projectId: process.env.FIREBASE_PROJECT_ID || 'demo-project',
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET || 'demo.appspot.com',
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || '123456789',
  appId: process.env.FIREBASE_APP_ID || '1:123456789:web:abc123'
};

// Initialize Firebase
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const db = firebase.database();
const auth = firebase.auth();

export class FirebaseService {
  // Device management
  async registerDevice(device: Device): Promise<Device> {
    const deviceRef = db.ref(`devices/${device.id}`);
    await deviceRef.set({
      ...device,
      lastSeen: Date.now(),
      connected: true
    });
    return device;
  }

  async getDevices(): Promise<Device[]> {
    const snapshot = await db.ref('devices').once('value');
    const devices: Device[] = [];
    
    snapshot.forEach((childSnapshot) => {
      const device = childSnapshot.val();
      devices.push({
        ...device,
        id: childSnapshot.key,
        lastSeen: new Date(device.lastSeen)
      });
    });
    
    return devices.sort((a, b) => b.lastSeen.getTime() - a.lastSeen.getTime());
  }

  async updateDeviceStatus(deviceId: string, connected: boolean): Promise<void> {
    await db.ref(`devices/${deviceId}`).update({
      connected,
      lastSeen: Date.now()
    });
  }

  // IoT Actions
  async logAction(action: IoTControl): Promise<void> {
    const actionRef = db.ref('actions').push();
    await actionRef.set({
      ...action,
      timestamp: Date.now()
    });
  }

  async getActions(limit: number = 50): Promise<IoTControl[]> {
    const snapshot = await db.ref('actions')
      .orderByChild('timestamp')
      .limitToLast(limit)
      .once('value');
    
    const actions: IoTControl[] = [];
    snapshot.forEach((childSnapshot) => {
      const action = childSnapshot.val();
      actions.push({
        ...action,
        timestamp: new Date(action.timestamp)
      });
    });
    
    return actions.reverse();
  }

  // Automation Rules
  async getAutomationRules(deviceId: string): Promise<any[]> {
    const snapshot = await db.ref(`automation/${deviceId}`).once('value');
    const rules: any[] = [];
    
    snapshot.forEach((childSnapshot) => {
      rules.push({
        id: childSnapshot.key,
        ...childSnapshot.val()
      });
    });
    
    return rules;
  }

  async saveAutomationRule(deviceId: string, rule: any): Promise<string> {
    const ruleRef = db.ref(`automation/${deviceId}`).push();
    await ruleRef.set(rule);
    return ruleRef.key;
  }

  // User Settings
  async getUserSettings(userId: string): Promise<any> {
    const snapshot = await db.ref(`users/${userId}/settings`).once('value');
    return snapshot.val() || {};
  }

  async saveUserSettings(userId: string, settings: any): Promise<void> {
    await db.ref(`users/${userId}/settings`).set(settings);
  }

  // Real-time listeners
  onDeviceChange(callback: (device: Device) => void): void {
    db.ref('devices').on('child_changed', (snapshot) => {
      const device = snapshot.val();
      callback({
        ...device,
        id: snapshot.key,
        lastSeen: new Date(device.lastSeen)
      });
    });
  }

  onAction(callback: (action: IoTControl) => void): void {
    db.ref('actions').on('child_added', (snapshot) => {
      const action = snapshot.val();
      callback({
        ...action,
        timestamp: new Date(action.timestamp)
      });
    });
  }
}

export const firebaseService = new FirebaseService();
export { db, auth };
