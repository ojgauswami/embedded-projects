import { ExpoConfig, ConfigContext } from 'expo/config';

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: 'Magic IoT Studio',
  slug: 'magic-iot-studio',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './assets/icon.png',
  userInterfaceStyle: 'automatic',
  splash: {
    image: './assets/splash.png',
    resizeMode: 'contain',
    backgroundColor: '#000000'
  },
  assetBundlePatterns: [
    '**/*'
  ],
  ios: {
    supportsTablet: true,
    bundleIdentifier: 'com.magiciot.studio',
    buildNumber: '1',
    infoPlist: {
      NSMotionUsageDescription: 'Magic IoT Studio uses motion sensors for gesture control',
      NSMicrophoneUsageDescription: 'Magic IoT Studio uses microphone for voice commands'
    }
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './assets/adaptive-icon.png',
      backgroundColor: '#000000'
    },
    package: 'com.magiciot.studio',
    versionCode: 1,
    permissions: [
      'INTERNET',
      'RECORD_AUDIO',
      'VIBRATE',
      'ACCESS_NETWORK_STATE'
    ]
  },
  web: {
    favicon: './assets/favicon.png'
  },
  plugins: [
    'expo-sensors',
    'expo-av',
    'expo-haptics'
  ],
  extra: {
    founder: 'ojgauswami',
    company: 'Magic IoT Studio',
    version: '1.0.0'
  }
});
