// iot control types
export enum IoTAction {
  LIGHT_ON = 'light_on',
  LIGHT_OFF = 'light_off',
  LIGHT_TOGGLE = 'light_toggle',
  MUSIC_PLAY = 'music_play',
  MUSIC_PAUSE = 'music_pause',
  MUSIC_NEXT = 'music_next',
  MUSIC_PREV = 'music_prev',
  NOTIFICATION_SEND = 'notification_send',
  FAN_ON = 'fan_on',
  FAN_OFF = 'fan_off',
  TV_ON = 'tv_on',
  TV_OFF = 'tv_off'
}

export interface IoTControl {
  action: IoTAction;
  deviceId: string;
  parameters?: Record<string, any>;
  timestamp: Date;
}

export interface Room {
  id: string;
  name: string;
  devices: string[];
  automationRules: AutomationRule[];
}

export interface AutomationRule {
  id: string;
  trigger: GestureData | VoiceCommand | AudioPattern;
  actions: IoTAction[];
  enabled: boolean;
}
