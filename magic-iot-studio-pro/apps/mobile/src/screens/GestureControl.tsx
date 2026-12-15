import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import * as Haptics from 'expo-haptics';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, ZoomIn, withSpring, useSharedValue, useAnimatedStyle, withRepeat, withSequence } from 'react-native-reanimated';

export default function GestureControlScreen() {
  const [gesture, setGesture] = useState<string>('—');
  const [isRecording, setIsRecording] = useState(false);
  const scale = useSharedValue(1);

  useEffect(() => {
    let subscription: any;

    if (isRecording) {
      subscription = Accelerometer.addListener((data) => {
        detectGesture(data);
      });
      Accelerometer.setUpdateInterval(50);
      scale.value = withRepeat(
        withSequence(
          withSpring(1.1),
          withSpring(1)
        ),
        -1,
        true
      );
    } else {
      scale.value = 1;
    }

    return () => {
      if (subscription) subscription.remove();
    };
  }, [isRecording]);

  const detectGesture = (data: any) => {
    const { x, y, z } = data;

    if (Math.abs(x) > 0.6) {
      setGesture('Circle');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else if (Math.abs(y) > 0.6) {
      setGesture('Wave');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else if (Math.abs(z) > 0.9) {
      setGesture('Flick');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Animated.Text entering={FadeIn.duration(500)} style={styles.title}>
          Gesture Control
        </Animated.Text>
        <Animated.Text entering={FadeIn.delay(200).duration(500)} style={styles.subtitle}>
          Move your phone to control devices
        </Animated.Text>
      </View>

      <View style={styles.gestureDisplay}>
        <Animated.View style={[styles.gestureCircle, animatedStyle]}>
          <Animated.Text entering={ZoomIn.duration(600)} style={styles.gestureText}>
            {gesture}
          </Animated.Text>
        </Animated.View>
        <Text style={styles.gestureLabel}>Detected Gesture</Text>
      </View>

      <View style={styles.visualization}>
        <View style={styles.visBar}>
          <View style={[styles.visIndicator, gesture === 'Circle' && styles.visActive]} />
          <Text style={styles.visLabel}>Circle</Text>
        </View>
        <View style={styles.visBar}>
          <View style={[styles.visIndicator, gesture === 'Wave' && styles.visActive]} />
          <Text style={styles.visLabel}>Wave</Text>
        </View>
        <View style={styles.visBar}>
          <View style={[styles.visIndicator, gesture === 'Flick' && styles.visActive]} />
          <Text style={styles.visLabel}>Flick</Text>
        </View>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.recordButton, isRecording && styles.recordButtonActive]}
          onPress={toggleRecording}
          activeOpacity={0.7}
        >
          <Text style={styles.recordButtonText}>
            {isRecording ? 'Stop' : 'Start Recording'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.instructions}>
        <Text style={styles.instructionTitle}>Gestures:</Text>
        <Text style={styles.instruction}>• Circle (rotate 360°) → Toggle Light</Text>
        <Text style={styles.instruction}>• Wave (left-right) → Play/Pause Music</Text>
        <Text style={styles.instruction}>• Flick (up-down) → Send Notification</Text>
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
  gestureDisplay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gestureCircle: {
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: 'rgba(0, 122, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#007AFF',
  },
  gestureText: {
    fontSize: 56,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  gestureLabel: {
    fontSize: 18,
    color: '#8E8E93',
    marginTop: 24,
  },
  visualization: {
    padding: 24,
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    margin: 24,
    borderRadius: 20,
  },
  visBar: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  visIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#3C3C3E',
    marginRight: 12,
  },
  visActive: {
    backgroundColor: '#007AFF',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 6,
  },
  visLabel: {
    fontSize: 16,
    color: '#fff',
  },
  controls: {
    padding: 24,
  },
  recordButton: {
    backgroundColor: '#1C1C1E',
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
  },
  recordButtonActive: {
    backgroundColor: '#FF3B30',
  },
  recordButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: -0.3,
  },
  instructions: {
    padding: 24,
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    margin: 24,
    borderRadius: 20,
  },
  instructionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 16,
  },
  instruction: {
    fontSize: 16,
    color: '#8E8E93',
    marginBottom: 12,
    lineHeight: 24,
  },
});
