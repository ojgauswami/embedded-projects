import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, SlideInRight } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

export default function DeviceSelectionScreen() {
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);

  const devices = [
    { id: 'phone', name: 'This Phone', type: 'phone', icon: '📱', description: 'Motion sensors + Touch' },
    { id: 'earbuds', name: 'Wireless Earbuds', type: 'earbuds', icon: '🎧', description: 'Voice + Audio patterns' },
    { id: 'laptop', name: 'Laptop', type: 'laptop', icon: '💻', description: 'Keyboard + Camera' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Animated.Text entering={FadeIn.duration(500)} style={styles.title}>
          Select Controller
        </Animated.Text>
        <Animated.Text entering={FadeIn.delay(200).duration(500)} style={styles.subtitle}>
          Choose which device controls your system
        </Animated.Text>
      </View>

      <ScrollView style={styles.deviceList} showsVerticalScrollIndicator={false}>
        {devices.map((device, index) => (
          <Animated.View
            key={device.id}
            entering={SlideInRight.delay(index * 100).duration(400)}
          >
            <TouchableOpacity
              style={[
                styles.deviceCard,
                selectedDevice === device.id && styles.selectedCard
              ]}
              onPress={() => setSelectedDevice(device.id)}
              activeOpacity={0.7}
            >
              <View style={styles.deviceIconContainer}>
                <Text style={styles.deviceIcon}>{device.icon}</Text>
              </View>
              <View style={styles.deviceInfo}>
                <Text style={styles.deviceName}>{device.name}</Text>
                <Text style={styles.deviceDescription}>{device.description}</Text>
                <Text style={styles.deviceType}>{device.type}</Text>
              </View>
              <View style={[
                styles.statusDot,
                selectedDevice === device.id ? styles.statusActive : styles.statusInactive
              ]} />
            </TouchableOpacity>
          </Animated.View>
        ))}
      </ScrollView>

      <Animated.View entering={FadeIn.delay(400).duration(500)} style={styles.continueContainer}>
        <TouchableOpacity 
          style={[styles.continueButton, !selectedDevice && styles.continueButtonDisabled]}
          disabled={!selectedDevice}
        >
          <Text style={styles.continueText}>Continue</Text>
        </TouchableOpacity>
      </Animated.View>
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
    lineHeight: 24,
  },
  deviceList: {
    flex: 1,
    padding: 20,
  },
  deviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    borderRadius: 20,
    padding: 24,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  selectedCard: {
    backgroundColor: 'rgba(0, 122, 255, 0.2)',
    borderColor: '#007AFF',
    borderWidth: 2,
  },
  deviceIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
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
  deviceName: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: -0.3,
  },
  deviceDescription: {
    fontSize: 15,
    color: '#8E8E93',
    marginTop: 4,
  },
  deviceType: {
    fontSize: 13,
    color: '#48484A',
    marginTop: 4,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusActive: {
    backgroundColor: '#007AFF',
    shadowColor: '#007AFF',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 8,
  },
  statusInactive: {
    backgroundColor: '#3C3C3E',
  },
  continueContainer: {
    padding: 24,
    paddingBottom: 32,
  },
  continueButton: {
    padding: 20,
    backgroundColor: '#007AFF',
    borderRadius: 16,
    alignItems: 'center',
  },
  continueButtonDisabled: {
    backgroundColor: '#3C3C3E',
  },
  continueText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: -0.3,
  },
});
