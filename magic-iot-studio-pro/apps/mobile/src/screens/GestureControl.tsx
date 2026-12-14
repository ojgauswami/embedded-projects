import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Accelerometer } from 'expo-sensors';
import * as Haptics from 'expo-haptics';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function GestureControlScreen() {
  const [gesture, setGesture] = useState<string>('—');
  const [isRecording, setIsRecording] = useState(false);

  useEffect(() => {
    let subscription: any;

    if (isRecording) {
      subscription = Accelerometer.addListener((data) => {
        detectGesture(data);
      });
      Accelerometer.setUpdateInterval(100);
    }

    return () => {
      if (subscription) subscription.remove();
    };
  }, [isRecording]);

  const detectGesture = (data: any) => {
    const { x, y, z } = data;

    // circle gesture
    if (Math.abs(x) > 0.5) {
      setGesture('Circle');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
    // wave gesture
    else if (Math.abs(y) > 0.5) {
      setGesture('Wave');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    // flick gesture
    else if (Math.abs(z) > 0.8) {
      setGesture('Flick');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Gesture Control</Text>
        <Text style={styles.subtitle}>Move your phone to control</Text>
      </View>

      <View style={styles.gestureDisplay}>
        <Text style={styles.gestureText}>{gesture}</Text>
        <Text style={styles.gestureLabel}>Detected Gesture</Text>
      </View>

      <View style={styles.controls}>
        <TouchableOpacity
          style={[styles.recordButton, isRecording && styles.recordButtonActive]}
          onPress={toggleRecording}
        >
          <Text style={styles.recordButtonText}>
            {isRecording ? 'Stop' : 'Start Recording'}
          </Text>
        </TouchableOpacity>
      </View>

      <View style={styles.instructions}>
        <Text style={styles.instructionTitle}>Gestures:</Text>
        <Text style={styles.instruction}>• Circle = Toggle Light</Text>
        <Text style={styles.instruction}>• Wave = Play/Pause Music</Text>
        <Text style={styles.instruction}>• Flick = Send Notification</Text>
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
  gestureDisplay: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gestureText: {
    fontSize: 64,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  gestureLabel: {
    fontSize: 18,
    color: '#666',
    marginTop: 16,
  },
  controls: {
    padding: 24,
  },
  recordButton: {
    backgroundColor: '#1c1c1e',
    padding: 20,
    borderRadius: 14,
    alignItems: 'center',
  },
  recordButtonActive: {
    backgroundColor: '#FF3B30',
  },
  recordButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  instructions: {
    padding: 24,
    backgroundColor: '#1c1c1e',
    margin: 24,
    borderRadius: 16,
  },
  instructionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 12,
  },
  instruction: {
    fontSize: 16,
    color: '#666',
    marginBottom: 8,
  },
});
