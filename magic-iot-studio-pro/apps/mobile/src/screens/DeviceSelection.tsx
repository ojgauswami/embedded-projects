import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown, ZoomIn } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

export default function DeviceSelectionScreen() {
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);

  const devices = [
    {
      id: 'phone',
      name: 'This Phone',
      description: 'Use motion sensors for gestures',
      icon: '📱',
      features: ['Accelerometer', 'Gyroscope', 'Touch'],
      color: '#007AFF',
      recommended: true,
    },
    {
      id: 'earbuds',
      name: 'Wireless Earbuds',
      description: 'Voice commands & audio patterns',
      icon: '🎧',
      features: ['Voice Control', 'Audio Patterns', 'Quick Actions'],
      color: '#AF52DE',
      recommended: false,
    },
    {
      id: 'laptop',
      name: 'Laptop/Desktop',
      description: 'Keyboard, mouse & camera',
      icon: '💻',
      features: ['Keyboard Shortcuts', 'Mouse Gestures', 'Camera Tracking'],
      color: '#30D158',
      recommended: false,
    },
  ];

  const handleSelect = (deviceId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setSelectedDevice(deviceId);
    // Navigate to corresponding control screen
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Header */}
      <BlurView intensity={80} style={styles.header}>
        <View style={styles.headerContent}>
          <Animated.Text entering={FadeIn.duration(600)} style={styles.title}>
            Choose Your Controller
          </Animated.Text>
          <Animated.Text entering={FadeIn.delay(200).duration(600)} style={styles.subtitle}>
            Select how you want to control your smart home
          </Animated.Text>
        </View>
      </BlurView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {devices.map((device, index) => (
          <Animated.View
            key={device.id}
            entering={FadeInDown.delay(300 + index * 150).duration(500)}
            style={styles.deviceCard}
          >
            <TouchableOpacity
              style={[
                styles.deviceButton,
                selectedDevice === device.id && styles.deviceButtonSelected,
              ]}
              onPress={() => handleSelect(device.id)}
              activeOpacity={0.7}
            >
              <View style={styles.deviceHeader}>
                <View style={[styles.deviceIconContainer, { backgroundColor: device.color + '20' }]}>
                  <Text style={styles.deviceIcon}>{device.icon}</Text>
                </View>
                <View style={styles.deviceInfo}>
                  <View style={styles.deviceNameRow}>
                    <Text style={styles.deviceName}>{device.name}</Text>
                    {device.recommended && (
                      <View style={styles.recommendedBadge}>
                        <Text style={styles.recommendedText}>Recommended</Text>
                      </View>
                    )}
                  </View>
                  <Text style={styles.deviceDescription}>{device.description}</Text>
                </View>
                <View style={[
                  styles.radioButton,
                  selectedDevice === device.id && styles.radioButtonSelected,
                ]}>
                  {selectedDevice === device.id && <View style={styles.radioButtonInner} />}
                </View>
              </View>

              <View style={styles.featuresContainer}>
                {device.features.map((feature, idx) => (
                  <View key={idx} style={styles.featureTag}>
                    <Text style={styles.featureText}>{feature}</Text>
                  </View>
                ))}
              </View>
            </TouchableOpacity>
          </Animated.View>
        ))}

        {/* Info Card */}
        <Animated.View entering={FadeInDown.delay(800).duration(500)} style={styles.infoCard}>
          <BlurView intensity={60} style={styles.infoBlur}>
            <Text style={styles.infoTitle}>💡 Pro Tip</Text>
            <Text style={styles.infoText}>
              You can switch between devices anytime. The app will remember your preference.
            </Text>
          </BlurView>
        </Animated.View>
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
    paddingTop: 24,
  },
  deviceCard: {
    paddingHorizontal: 24,
    marginBottom: 20,
  },
  deviceButton: {
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  deviceButtonSelected: {
    borderColor: '#007AFF',
    backgroundColor: 'rgba(0, 122, 255, 0.1)',
  },
  deviceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  deviceIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 20,
  },
  deviceIcon: {
    fontSize: 32,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceNameRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
    gap: 8,
  },
  deviceName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: -0.5,
  },
  recommendedBadge: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  recommendedText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#fff',
  },
  deviceDescription: {
    fontSize: 16,
    color: '#8E8E93',
    fontWeight: '400',
  },
  radioButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.3)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioButtonSelected: {
    borderColor: '#007AFF',
  },
  radioButtonInner: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: '#007AFF',
  },
  featuresContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  featureTag: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  featureText: {
    fontSize: 13,
    color: '#fff',
    fontWeight: '500',
  },
  infoCard: {
    margin: 24,
    borderRadius: 20,
    overflow: 'hidden',
  },
  infoBlur: {
    padding: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#fff',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 15,
    color: '#8E8E93',
    lineHeight: 22,
  },
});
