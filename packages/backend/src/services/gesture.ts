import { GestureData, DeviceType } from '../types/device';

export class GestureRecognitionService {
  // phone motion gesture detection
  detectMotionGesture(data: {
    alpha: number;
    beta: number;
    gamma: number;
  }): GestureData | null {
    const { alpha, beta, gamma } = data;

    // circle gesture: continuous alpha rotation
    if (this.detectCircle(alpha)) {
      return {
        deviceId: 'phone',
        gesture: 'circle',
        confidence: 0.9,
        timestamp: new Date()
      };
    }

    // wave gesture: alternating gamma
    if (this.detectWave(gamma)) {
      return {
        deviceId: 'phone',
        gesture: 'wave',
        confidence: 0.85,
        timestamp: new Date()
      };
    }

    // flick gesture: sudden beta change
    if (this.detectFlick(beta)) {
      return {
        deviceId: 'phone',
        gesture: 'flick',
        confidence: 0.8,
        timestamp: new Date()
      };
    }

    return null;
  }

  // earbuds audio pattern detection
  detectAudioPattern(audioData: Float32Array): GestureData | null {
    // clap detection
    if (this.detectClap(audioData)) {
      return {
        deviceId: 'earbuds',
        gesture: 'tap',
        confidence: 0.75,
        timestamp: new Date()
      };
    }

    // double clap
    if (this.detectDoubleClap(audioData)) {
      return {
        deviceId: 'earbuds',
        gesture: 'double_tap',
        confidence: 0.7,
        timestamp: new Date()
      };
    }

    return null;
  }

  private detectCircle(alpha: number): boolean {
    // simplified: large alpha rotation indicates circle
    return Math.abs(alpha) > 50;
  }

  private detectWave(gamma: number): boolean {
    // alternating left-right movement
    return Math.abs(gamma) > 15;
  }

  private detectFlick(beta: number): boolean {
    // sudden up/down movement
    return Math.abs(beta) > 30;
  }

  private detectClap(audioData: Float32Array): boolean {
    // detect sharp amplitude spike
    const maxAmplitude = Math.max(...audioData.map(Math.abs));
    return maxAmplitude > 0.8;
  }

  private detectDoubleClap(audioData: Float32Array): boolean {
    // detect two spikes in quick succession
    let spikeCount = 0;
    const threshold = 0.8;
    
    for (let i = 0; i < audioData.length; i++) {
      if (Math.abs(audioData[i]) > threshold) {
        spikeCount++;
        i += 1000; // skip ahead to avoid counting same spike
      }
    }

    return spikeCount >= 2;
  }
}

export const gestureService = new GestureRecognitionService();
