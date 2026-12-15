import { createClient } from '@supabase/supabase-js';
import { Device, DeviceType } from '../types/device';

const supabaseUrl = process.env.SUPABASE_URL || 'https://demo.supabase.co';
const supabaseKey = process.env.SUPABASE_KEY || 'demo-key';

export const supabase = createClient(supabaseUrl, supabaseKey);

export class DatabaseService {
  // device management
  async registerDevice(device: Device): Promise<Device> {
    const { data, error } = await supabase
      .from('devices')
      .insert([device])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async getDevices(): Promise<Device[]> {
    const { data, error } = await supabase
      .from('devices')
      .select('*')
      .order('lastSeen', { ascending: false });

    if (error) throw error;
    return data || [];
  }

  async updateDeviceStatus(deviceId: string, connected: boolean): Promise<void> {
    await supabase
      .from('devices')
      .update({ 
        connected,
        lastSeen: new Date()
      })
      .eq('id', deviceId);
  }

  // iot actions logging
  async logAction(action: any): Promise<void> {
    await supabase
      .from('iot_actions')
      .insert([action]);
  }

  // automation rules
  async getAutomationRules(deviceId: string): Promise<any[]> {
    const { data, error } = await supabase
      .from('automation_rules')
      .select('*')
      .eq('device_id', deviceId)
      .eq('enabled', true);

    if (error) throw error;
    return data || [];
  }
}

export const db = new DatabaseService();
