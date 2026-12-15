import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, StatusBar } from 'react-native';
import { Accelerometer, Gyroscope } from 'expo-sensors';
import * as Haptics from 'expo-haptics';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown, ZoomIn, withSpring, useSharedValue, useAnimatedStyle, withRepeat, withSequence } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');

export default function GestureControlScreen() {
  const [gesture, setGesture] = useState<string>('—');
  const [isRecording, setIsRecording] = useState(false);
  const [sensorData, setSensorData] = useState({ x: 0, y: 0, z: 0 });
  const scale = useSharedValue(1);
  const rotation = useSharedValue(0);

  useEffect(() => {
    let accelSub: any;
    let gyroSub: any;

    if (isRecording) {
      accelSub = Accelerometer.addListener((data) => {
        setSensorData(data);
        detectGesture(data);
      });
      
      gyroSub = Gyroscope.addListener((data) => {
        // Use gyroscope for more accurate rotation detection
      });
      
      Accelerometer.setUpdateInterval(50);
      Gyroscope.setUpdateInterval(50);
      
      scale.value = withRepeat(
        withSequence(
          withSpring(1.1),
          withSpring(1)
        ),
        -1,
        true
      );
      rotation.value = withRepeat(
        withSpring(360),
        -1,
        false
      );
    } else {
      scale.value = 1;
      rotation.value = 0;
    }

    return () => {
      if (accelSub) accelSub.remove();
      if (gyroSub) gyroSub.remove();
    };
  }, [isRecording]);

  const detectGesture = (data: any) => {
    const { x, y, z } = data;

    // More sophisticated gesture detection
    if (Math.abs(x) > 0.7 && Math.abs(y) > 0.7) {
      setGesture('Circle');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else if (Math.abs(y) > 0.7 && Math.abs(z) < 0.3) {
      setGesture('Wave');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    } else if (Math.abs(z) > 0.9) {
      setGesture('Flick');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    } else if (Math.abs(x) > 0.8 && Math.abs(y) < 0.2) {
      setGesture('Swipe Left/Right');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    } else if (Math.abs(y) > 0.8 && Math.abs(x) < 0.2) {
      setGesture('Swipe Up/Down');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setGesture('—');
  };

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }]
  }));

  const rotationStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }]
  }));

  const gestures = [
    { id: 'circle', name: 'Circle', icon: '⭕', action: 'Toggle Light', color: '#FFD60A' },
    { id: 'wave', name: 'Wave', icon: '🌊', action: 'Play/Pause Music', color: '#0A84FF' },
    { id: 'flick', name: 'Flick', icon: '✨', action: 'Send Notification', color: '#FF375F' },
    { id: 'swipe', name: 'Swipe', icon: '👆', action: 'Quick Action', color: '#30D158' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Header */}
      <BlurView intensity={80} style={styles.header}>
        <View style={styles.headerContent}>
          <Animated.Text entering={FadeIn.duration(600)} style={styles.title}>
            Gesture Control
          </Animated.Text>
          <Animated.Text entering={FadeIn.delay(200).duration(600)} style={styles.subtitle}>
            Move your phone to control your smart home
          </Animated.Text>
        </View>
      </BlurView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Main Gesture Display */}
        <View style={styles.gestureDisplay}>
          <Animated.View style={[styles.gestureCircle, animatedStyle]}>
            <Animated.View style={rotationStyle}>
              <Text style={styles.gestureIcon}>👋</Text>
            </Animated.View>
          </Animated.View>
          <Animated.Text entering={ZoomIn.duration(600)} style={styles.gestureText}>
            {gesture}
          </Animated.Text>
          <Text style={styles.gestureLabel}>Detected Gesture</Text>
          
          {/* Sensor Data Visualization */}
          {isRecording && (
            <Animated.View entering={FadeIn.duration(300)} style={styles.sensorData}>
              <Text style={styles.sensorText}>X: {sensorData.x.toFixed(2)}</Text>
              <Text style={styles.sensorText}>Y: {sensorData.y.toFixed(2)}</Text>
              <Text style={styles.sensorText}>Z: {sensorData.z.toFixed(2)}</Text>
            </Animated.View>
          )}
        </View>

        {/* Gesture Library */}
        <View style={styles.section}>
          <Animated.Text entering={FadeInDown.delay(300).duration(500)} style={styles.sectionTitle}>
            Gesture Library
          </Animated.Text>
          <View style={styles.gestureGrid}>
            {gestures.map((g, index) => (
              <Animated.View
                key={g.id}
                entering={FadeInDown.delay(400 + index * 100).duration(400)}
                style={styles.gestureCard}
              >
                <View style={[styles.gestureIconContainer, { backgroundColor: g.color + '20' }]}>
                  <Text style={styles.gestureCardIcon}>{g.icon}</Text>
                </View>
                <Text style={styles.gestureCardName}>{g.name}</Text>
                <Text style={styles.gestureCardAction}>{g.action}</Text>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* Controls */}
        <View style={styles.controls}>
          <TouchableOpacity
            style={[styles.recordButton, isRecording && styles.recordButtonActive]}
            onPress={toggleRecording}
            activeOpacity={0.7}
          >
            <Text style={styles.recordButtonText}>
              {isRecording ? '⏹ Stop Recording' : '⏺ Start Recording'}
            </Text>
          </TouchableOpacity>
          
          {isRecording && (
            <Animated.View entering={FadeIn.duration(300)} style={styles.recordingIndicator}>
              <View style={styles.recordingDot} />
              <Text style={styles.recordingText}>Recording gestures...</Text>
            </Animated.View>
          )}
        </View>

        {/* Instructions */}
        <BlurView intensity={60} style={styles.instructions}>
          <Text style={styles.instructionTitle}>How to use:</Text>
          <Text style={styles.instruction}>1. Tap "Start Recording" to enable gesture detection</Text>
          <Text style={styles.instruction}>2. Move your phone in the gesture pattern</Text>
          <Text style={styles.instruction}>3. The app will detect and execute the action</Text>
          <Text style={styles.instruction}>4. Tap "Stop Recording" when done</Text>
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
  gestureDisplay: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  gestureCircle: {
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: 'rgba(0, 122, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: '#007AFF',
    marginBottom: 24,
  },
  gestureIcon: {
    fontSize: 64,
  },
  gestureText: {
    fontSize: 42,
    fontWeight: '700',
    color: '#007AFF',
    letterSpacing: -1,
    marginBottom: 8,
  },
  gestureLabel: {
    fontSize: 16,
    color: '#8E8E93',
    fontWeight: '500',
  },
  sensorData: {
    marginTop: 20,
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  sensorText: {
    fontSize: 14,
    color: '#8E8E93',
    fontFamily: 'monospace',
    marginBottom: 4,
  },
  section: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 20,
    letterSpacing: -0.5,
  },
  gestureGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  gestureCard: {
    width: '48%',
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  gestureIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  gestureCardIcon: {
    fontSize: 28,
  },
  gestureCardName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  gestureCardAction: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
  },
  controls: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  recordButton: {
    backgroundColor: '#1C1C1E',
    padding: 24,
    borderRadius: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  recordButtonActive: {
    backgroundColor: '#FF3B30',
    borderColor: '#FF3B30',
  },
  recordButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: -0.3,
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
  },
  recordingDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF3B30',
    marginRight: 8,
  },
  recordingText: {
    fontSize: 15,
    color: '#FF3B30',
    fontWeight: '500',
  },
  instructions: {
    margin: 24,
    borderRadius: 20,
    padding: 24,
    overflow: 'hidden',
  },
  instructionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 16,
  },
  instruction: {
    fontSize: 15,
    color: '#8E8E93',
    marginBottom: 12,
    lineHeight: 22,
  },
});
