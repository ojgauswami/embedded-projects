import { VoiceCommand, DeviceType } from '../types/device';

export class VoiceCommandService {
  private commands = [
    { phrase: 'lights on', action: 'light_on' },
    { phrase: 'lights off', action: 'light_off' },
    { phrase: 'play music', action: 'music_play' },
    { phrase: 'pause music', action: 'music_pause' },
    { phrase: 'next song', action: 'music_next' },
    { phrase: 'previous song', action: 'music_prev' },
    { phrase: 'fan on', action: 'fan_on' },
    { phrase: 'fan off', action: 'fan_off' },
    { phrase: 'tv on', action: 'tv_on' },
    { phrase: 'tv off', action: 'tv_off' }
  ];

  // using Web Speech API (in browser) or pocketsphinx (in node)
  async recognizeVoice(audioData: Float32Array): Promise<VoiceCommand | null> {
    // for now, simulate recognition
    // in production, integrate with Google Speech-to-Text or Whisper
    const recognizedText = this.simulateRecognition(audioData);
    
    for (const cmd of this.commands) {
      if (recognizedText.toLowerCase().includes(cmd.phrase)) {
        return {
          deviceId: 'earbuds',
          command: cmd.action,
          confidence: 0.85,
          timestamp: new Date()
        };
      }
    }

    return null;
  }

  private simulateRecognition(audioData: Float32Array): string {
    // mock - in production, use real speech recognition
    const samples = ['lights on', 'play music', 'fan off'];
    return samples[Math.floor(Math.random() * samples.length)];
  }

  // parse voice text to command
  parseCommand(text: string): VoiceCommand | null {
    const lowerText = text.toLowerCase();
    
    for (const cmd of this.commands) {
      if (lowerText.includes(cmd.phrase)) {
        return {
          deviceId: 'earbuds',
          command: cmd.action,
          confidence: 0.9,
          timestamp: new Date()
        };
      }
    }

    return null;
  }
}

export const voiceService = new VoiceCommandService();
