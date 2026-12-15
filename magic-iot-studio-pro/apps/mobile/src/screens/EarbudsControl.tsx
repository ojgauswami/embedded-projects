import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown, ZoomIn, withRepeat, withSequence, withSpring, useSharedValue, useAnimatedStyle } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { Audio } from 'expo-av';

const { width } = Dimensions.get('window');

export default function EarbudsControlScreen() {
  const [isListening, setIsListening] = useState(false);
  const [lastCommand, setLastCommand] = useState<string>('—');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [audioLevel, setAudioLevel] = useState(0);
  const pulseScale = useSharedValue(1);
  const pulseOpacity = useSharedValue(0.6);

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

  useEffect(() => {
    if (isListening) {
      pulseScale.value = withRepeat(
        withSequence(
          withSpring(1.1),
          withSpring(1)
        ),
        -1,
        true
      );
      pulseOpacity.value = withRepeat(
        withSequence(
          withSpring(1),
          withSpring(0.6)
        ),
        -1,
        true
      );
    } else {
      pulseScale.value = 1;
      pulseOpacity.value = 0.6;
    }
  }, [isListening]);

  const pulseStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulseScale.value }],
    opacity: pulseOpacity.value,
  }));

  const startListening = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsListening(true);
    setLastCommand('Listening...');

    try {
      // Request audio permissions
      const { status } = await Audio.requestPermissionsAsync();
      if (status !== 'granted') {
        setLastCommand('Microphone permission denied');
        setIsListening(false);
        return;
      }

      // Simulate voice recognition (in production, use real speech-to-text)
      setTimeout(() => {
        const mockCommand = voiceCommands[Math.floor(Math.random() * voiceCommands.length)];
        setLastCommand(mockCommand.action);
        setCommandHistory(prev => [mockCommand.action, ...prev.slice(0, 9)]);
        setIsListening(false);
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }, 2500);
    } catch (error) {
      setLastCommand('Error: ' + (error as Error).message);
      setIsListening(false);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Header */}
      <BlurView intensity={80} style={styles.header}>
        <View style={styles.headerContent}>
          <Animated.Text entering={FadeIn.duration(600)} style={styles.title}>
            Earbuds Control
          </Animated.Text>
          <Animated.Text entering={FadeIn.delay(200).duration(600)} style={styles.subtitle}>
            Voice commands & audio patterns
          </Animated.Text>
        </View>
      </BlurView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Microphone Display */}
        <View style={styles.micDisplay}>
          <TouchableOpacity
            style={styles.micButton}
            onPress={startListening}
            activeOpacity={0.7}
            disabled={isListening}
          >
            <Animated.View style={[styles.pulseRing, pulseStyle]} />
            <View style={[styles.micCircle, isListening && styles.micActive]}>
              <Text style={styles.micIcon}>🎤</Text>
            </View>
          </TouchableOpacity>
          <Animated.Text entering={FadeIn.delay(300).duration(500)} style={styles.statusText}>
            {isListening ? 'Listening...' : 'Tap to speak'}
          </Animated.Text>
          
          {/* Audio Level Visualization */}
          {isListening && (
            <Animated.View entering={FadeIn.duration(300)} style={styles.audioVisualizer}>
              {[...Array(5)].map((_, i) => (
                <Animated.View
                  key={i}
                  style={[
                    styles.audioBar,
                    {
                      height: 20 + Math.random() * 40,
                      backgroundColor: '#007AFF',
                    }
                  ]}
                />
              ))}
            </Animated.View>
          )}
        </View>

        {/* Last Command */}
        <View style={styles.commandDisplay}>
          <Text style={styles.commandLabel}>Last Command</Text>
          <Animated.Text entering={ZoomIn.duration(400)} style={styles.commandText}>
            {lastCommand}
          </Animated.Text>
        </View>

        {/* Command History */}
        {commandHistory.length > 0 && (
          <Animated.View entering={FadeInDown.delay(400).duration(500)} style={styles.historySection}>
            <Text style={styles.historyTitle}>Recent Commands</Text>
            <View style={styles.historyContainer}>
              {commandHistory.slice(0, 5).map((cmd, idx) => (
                <View key={idx} style={styles.historyItem}>
                  <Text style={styles.historyText}>{cmd}</Text>
                  <Text style={styles.historyTime}>{new Date().toLocaleTimeString()}</Text>
                </View>
              ))}
            </View>
          </Animated.View>
        )}

        {/* Voice Commands */}
        <BlurView intensity={60} style={styles.commandsSection}>
          <Text style={styles.sectionTitle}>Voice Commands</Text>
          <View style={styles.commandGrid}>
            {voiceCommands.map((cmd, idx) => (
              <View key={idx} style={styles.commandChip}>
                <Text style={styles.commandPhrase}">"{cmd.phrase}"</Text>
                <Text style={styles.commandAction}>{cmd.action}</Text>
              </View>
            ))}
          </View>
        </BlurView>

        {/* Audio Patterns */}
        <BlurView intensity={60} style={styles.patternsSection}>
          <Text style={styles.sectionTitle}>Audio Patterns</Text>
          <View style={styles.patternGrid}>
            <View style={styles.patternItem}>
              <Text style={styles.patternIcon}>👏</Text>
              <View style={styles.patternInfo}>
                <Text style={styles.patternName}>Single Clap</Text>
                <Text style={styles.patternAction}>Toggle</Text>
              </View>
            </View>
            <View style={styles.patternItem}>
              <Text style={styles.patternIcon}>👏👏</Text>
              <View style={styles.patternInfo}>
                <Text style={styles.patternName}>Double Clap</Text>
                <Text style={styles.patternAction}>Next Track</Text>
              </View>
            </View>
            <View style={styles.patternItem}>
              <Text style={styles.patternIcon}>🎵</Text>
              <View style={styles.patternInfo}>
                <Text style={styles.patternName}>Whistle</Text>
                <Text style={styles.patternAction}>Stop</Text>
              </View>
            </View>
          </View>
        </BlurView>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  header: {
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  headerContent: {
    paddingTop: 10,
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: -1,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 17,
    color: '#8E8E93',
    fontWeight: '400',
  },
  content: {
    flex: 1,
  },
  micDisplay: {
    alignItems: 'center',
    paddingVertical: 48,
  },
  micButton: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(0, 122, 255, 0.3)',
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
    marginTop: 24,
    fontWeight: '500',
  },
  audioVisualizer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 6,
    marginTop: 24,
    height: 60,
  },
  audioBar: {
    width: 8,
    borderRadius: 4,
  },
  commandDisplay: {
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 32,
  },
  commandLabel: {
    fontSize: 15,
    color: '#8E8E93',
    marginBottom: 8,
    fontWeight: '500',
  },
  commandText: {
    fontSize: 32,
    fontWeight: '700',
    color: '#007AFF',
    letterSpacing: -0.5,
  },
  historySection: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  historyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  historyContainer: {
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    borderRadius: 16,
    padding: 16,
  },
  historyItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.05)',
  },
  historyText: {
    fontSize: 15,
    color: '#fff',
    fontWeight: '500',
  },
  historyTime: {
    fontSize: 13,
    color: '#8E8E93',
  },
  commandsSection: {
    margin: 24,
    borderRadius: 20,
    padding: 24,
    overflow: 'hidden',
  },
  patternsSection: {
    margin: 24,
    marginTop: 0,
    borderRadius: 20,
    padding: 24,
    overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 20,
  },
  commandGrid: {
    gap: 12,
  },
  commandChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  commandPhrase: {
    fontSize: 15,
    color: '#fff',
    fontWeight: '500',
    flex: 1,
  },
  commandAction: {
    fontSize: 15,
    color: '#8E8E93',
    fontWeight: '500',
  },
  patternGrid: {
    gap: 16,
  },
  patternItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 12,
    padding: 16,
  },
  patternIcon: {
    fontSize: 28,
    marginRight: 16,
  },
  patternInfo: {
    flex: 1,
  },
  patternName: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '600',
    marginBottom: 4,
  },
  patternAction: {
    fontSize: 14,
    color: '#8E8E93',
  },
});
