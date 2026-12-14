import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Audio } from 'expo-av';
import * as Haptics from 'expo-haptics';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function EarbudsControlScreen() {
  const [isListening, setIsListening] = useState(false);
  const [lastCommand, setLastCommand] = useState<string>('—');

  const startListening = async () => {
    setIsListening(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    // request microphone permission
    const { status } = await Audio.requestPermissionsAsync();
    if (status !== 'granted') {
      alert('Microphone permission required');
      setIsListening(false);
      return;
    }

    // start recording (simplified - in production use Web Speech API)
    setTimeout(() => {
      setLastCommand('Lights On');
      setIsListening(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }, 3000);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Earbuds Control</Text>
        <Text style={styles.subtitle}>Use voice commands or audio patterns</Text>
      </View>

      <View style={styles.micDisplay}>
        <View style={[styles.micCircle, isListening && styles.micActive]}>
          <Text style={styles.micIcon}>🎤</Text>
        </View>
        <Text style={styles.statusText}>
          {isListening ? 'Listening...' : 'Tap to speak'}
        </Text>
      </View>

      <View style={styles.commandDisplay}>
        <Text style={styles.commandLabel}>Last Command:</Text>
        <Text style={styles.commandText}>{lastCommand}</Text>
      </View>

      <View style={styles.commands}>
        <Text style={styles.commandsTitle}>Voice Commands:</Text>
        <Text style={styles.command}>• "Lights on" / "Lights off"</Text>
        <Text style={styles.command}>• "Play music" / "Pause music"</Text>
        <Text style={styles.command}>• "Fan on" / "Fan off"</Text>
        <Text style={styles.command}>• "TV on" / "TV off"</Text>
      </View>

      <TouchableOpacity
        style={styles.listenButton}
        onPress={startListening}
      >
        <Text style={styles.listenButtonText}>
          {isListening ? 'Stop' : 'Start Listening'}
        </Text>
      </TouchableOpacity>

      <View style={styles.audioPatterns}>
        <Text style={styles.patternsTitle}>Audio Patterns:</Text>
        <Text style={styles.pattern}>• Single clap = Toggle</Text>
        <Text style={styles.pattern}>• Double clap = Next track</Text>
        <Text style={styles.pattern}>• Whistle = Stop</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    padding: 24,
    paddingTop: 40,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
  micDisplay: {
    alignItems: 'center',
    padding: 40,
  },
  micCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#1c1c1e',
    alignItems: 'center',
    justifyContent: 'center',
  },
  micActive: {
    backgroundColor: '#007AFF',
  },
  micIcon: {
    fontSize: 48,
  },
  statusText: {
    fontSize: 18,
    color: '#666',
    marginTop: 16,
  },
  commandDisplay: {
    padding: 24,
    alignItems: 'center',
  },
  commandLabel: {
    fontSize: 16,
    color: '#666',
  },
  commandText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#007AFF',
    marginTop: 8,
  },
  commands: {
    padding: 24,
    backgroundColor: '#1c1c1e',
    margin: 24,
    borderRadius: 16,
  },
  commandsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  command: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
  listenButton: {
    margin: 24,
    padding: 18,
    backgroundColor: '#007AFF',
    borderRadius: 14,
    alignItems: 'center',
  },
  listenButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  audioPatterns: {
    padding: 24,
    backgroundColor: '#1c1c1e',
    margin: 24,
    borderRadius: 16,
  },
  patternsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  pattern: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
});
