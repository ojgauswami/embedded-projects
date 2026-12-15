import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, ZoomIn } from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';

export default function EarbudsControlScreen() {
  const [isListening, setIsListening] = useState(false);
  const [lastCommand, setLastCommand] = useState<string>('—');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);

  const voiceCommands = [
    { phrase: 'lights on', action: '💡 Light ON' },
    { phrase: 'lights off', action: '💡 Light OFF' },
    { phrase: 'play music', action: '🎵 Music Play' },
    { phrase: 'pause music', action: '🎵 Music Pause' },
    { phrase: 'fan on', action: '💨 Fan ON' },
    { phrase: 'fan off', action: '💨 Fan OFF' },
    { phrase: 'tv on', action: '📺 TV ON' },
    { phrase: 'tv off', action: '📺 TV OFF' },
  ];

  const startListening = () => {
    setIsListening(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    setTimeout(() => {
      const mockCommand = voiceCommands[Math.floor(Math.random() * voiceCommands.length)];
      setLastCommand(mockCommand.action);
      setCommandHistory(prev => [mockCommand.action, ...prev.slice(0, 4)]);
      setIsListening(false);
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    }, 2500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Animated.Text entering={FadeIn.duration(500)} style={styles.title}>
          Earbuds Control
        </Animated.Text>
        <Animated.Text entering={FadeIn.delay(200).duration(500)} style={styles.subtitle}>
          Voice commands & audio patterns
        </Animated.Text>
      </View>

      <View style={styles.micDisplay}>
        <TouchableOpacity
          style={[styles.micCircle, isListening && styles.micActive]}
          onPress={startListening}
          activeOpacity={0.7}
        >
          <Animated.Text
            entering={ZoomIn.duration(400)}
            style={styles.micIcon}
          >
            🎤
          </Animated.Text>
        </TouchableOpacity>
        <Text style={styles.statusText}>
          {isListening ? 'Listening...' : 'Tap to speak'}
        </Text>
      </View>

      <View style={styles.commandDisplay}>
        <Text style={styles.commandLabel}>Last Command</Text>
        <Text style={styles.commandText}>{lastCommand}</Text>
      </View>

      <ScrollView style={styles.historyContainer}>
        {commandHistory.length > 0 && (
          <View style={styles.history}>
            <Text style={styles.historyTitle}>Recent Commands</Text>
            {commandHistory.map((cmd, idx) => (
              <View key={idx} style={styles.historyItem}>
                <Text style={styles.historyText}>{cmd}</Text>
              </View>
            ))}
          </View>
        )}
      </ScrollView>

      <View style={styles.commands}>
        <Text style={styles.commandsTitle}>Voice Commands</Text>
        <Text style={styles.command}>• "Lights on" / "Lights off"</Text>
        <Text style={styles.command}>• "Play music" / "Pause music"</Text>
        <Text style={styles.command}>• "Fan on" / "Fan off"</Text>
        <Text style={styles.command}>• "TV on" / "TV off"</Text>
      </View>

      <View style={styles.audioPatterns}>
        <Text style={styles.patternsTitle}>Audio Patterns</Text>
        <Text style={styles.pattern}>• Single clap → Toggle</Text>
        <Text style={styles.pattern}>• Double clap → Next track</Text>
        <Text style={styles.pattern}>• Whistle → Stop</Text>
      </View>

      <TouchableOpacity
        style={styles.listenButton}
        onPress={startListening}
      >
        <Text style={styles.listenButtonText}>
          {isListening ? 'Listening...' : 'Start Listening'}
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    padding: 32,
    paddingTop: 60,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 17,
    color: '#8E8E93',
    marginTop: 12,
  },
  micDisplay: {
    alignItems: 'center',
    padding: 40,
  },
  micCircle: {
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  micActive: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.6,
    shadowRadius: 20,
  },
  micIcon: {
    fontSize: 56,
  },
  statusText: {
    fontSize: 18,
    color: '#8E8E93',
    marginTop: 20,
  },
  commandDisplay: {
    padding: 24,
    alignItems: 'center',
  },
  commandLabel: {
    fontSize: 16,
    color: '#8E8E93',
  },
  commandText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#007AFF',
    marginTop: 8,
  },
  historyContainer: {
    maxHeight: 120,
  },
  history: {
    padding: 16,
    marginHorizontal: 24,
    backgroundColor: 'rgba(28, 28, 30, 0.5)',
    borderRadius: 16,
  },
  historyTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  historyItem: {
    paddingVertical: 8,
  },
  historyText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  commands: {
    padding: 24,
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    margin: 24,
    borderRadius: 20,
  },
  commandsTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  command: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 12,
    lineHeight: 24,
  },
  audioPatterns: {
    padding: 24,
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    margin: 24,
    borderRadius: 20,
  },
  patternsTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  pattern: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 12,
    lineHeight: 24,
  },
  listenButton: {
    margin: 24,
    padding: 20,
    backgroundColor: '#007AFF',
    borderRadius: 16,
    alignItems: 'center',
  },
  listenButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
});
