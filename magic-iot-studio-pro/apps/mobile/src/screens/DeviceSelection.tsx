import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DeviceSelectionScreen() {
  const [selectedDevice, setSelectedDevice] = useState<string | null>(null);

  const devices = [
    { id: 'phone', name: 'This Phone', type: 'phone', icon: '📱' },
    { id: 'earbuds', name: 'Wireless Earbuds', type: 'earbuds', icon: '🎧' },
    { id: 'laptop', name: 'Laptop', type: 'laptop', icon: '💻' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Select Controller</Text>
        <Text style={styles.subtitle}>Choose which device controls your system</Text>
      </View>

      <ScrollView style={styles.deviceList}>
        {devices.map((device) => (
          <TouchableOpacity
            key={device.id}
            style={[
              styles.deviceCard,
              selectedDevice === device.id && styles.selectedCard
            ]}
            onPress={() => setSelectedDevice(device.id)}
          >
            <Text style={styles.deviceIcon}>{device.icon}</Text>
            <View style={styles.deviceInfo}>
              <Text style={styles.deviceName}>{device.name}</Text>
              <Text style={styles.deviceType}>{device.type}</Text>
            </View>
            <View style={[
              styles.statusDot,
              selectedDevice === device.id ? styles.statusActive : styles.statusInactive
            ]} />
          </TouchableOpacity>
        ))}
      </ScrollView>

      <TouchableOpacity style={styles.continueButton}>
        <Text style={styles.continueText}>Continue</Text>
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
  deviceList: {
    flex: 1,
    padding: 16,
  },
  deviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1c1c1e',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
  },
  selectedCard: {
    backgroundColor: '#007AFF',
  },
  deviceIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
  deviceType: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusActive: {
    backgroundColor: '#fff',
  },
  statusInactive: {
    backgroundColor: '#3c3c3c',
  },
  continueButton: {
    margin: 24,
    padding: 18,
    backgroundColor: '#007AFF',
    borderRadius: 14,
    alignItems: 'center',
  },
  continueText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
  },
});
