// Live Update Service - OTA updates without Play Store
import * as Updates from 'expo-updates';
import { Alert } from 'react-native';

export class UpdateService {
  async checkForUpdates() {
    try {
      const update = await Updates.checkForUpdateAsync();
      
      if (update.isAvailable) {
        Alert.alert(
          'Update Available',
          'A new version is available. Would you like to download it now?',
          [
            { text: 'Later', style: 'cancel' },
            { text: 'Update Now', onPress: () => this.downloadUpdate() }
          ]
        );
      }
    } catch (error) {
      console.error('Update check failed:', error);
    }
  }

  async downloadUpdate() {
    try {
      const result = await Updates.fetchUpdateAsync();
      
      if (result.isNew) {
        Alert.alert(
          'Update Ready',
          'The update has been downloaded. Restart the app to apply changes.',
          [
            { text: 'Later', style: 'cancel' },
            { text: 'Restart Now', onPress: () => Updates.reloadAsync() }
          ]
        );
      }
    } catch (error) {
      console.error('Update download failed:', error);
      Alert.alert('Error', 'Failed to download update. Please try again later.');
    }
  }

  async getUpdateInfo() {
    try {
      const update = await Updates.checkForUpdateAsync();
      return {
        isAvailable: update.isAvailable,
        manifest: update.manifest
      };
    } catch (error) {
      return null;
    }
  }
}

export const updateService = new UpdateService();
