import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, SlideInRight } from 'react-native-reanimated';

export default function HomeScreen() {
  const quickActions = [
    { id: 'lights', icon: '💡', label: 'Lights', action: 'Toggle' },
    { id: 'music', icon: '🎵', label: 'Music', action: 'Play/Pause' },
    { id: 'fan', icon: '💨', label: 'Fan', action: 'Toggle' },
    { id: 'tv', icon: '📺', label: 'TV', action: 'Power' },
  ];

  const devices = [
    { id: 'phone', name: 'This Phone', status: 'Online', icon: '📱' },
    { id: 'earbuds', name: 'Earbuds', status: 'Connected', icon: '🎧' },
    { id: 'laptop', name: 'Laptop', status: 'Online', icon: '💻' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Animated.Text entering={FadeIn.duration(500)} style={styles.greeting}>
          Welcome back
        </Animated.Text>
        <Animated.Text entering={FadeIn.delay(200).duration(500)} style={styles.date}>
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </Animated.Text>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            {quickActions.map((action, index) => (
              <Animated.View
                key={action.id}
                entering={SlideInRight.delay(index * 100).duration(400)}
                style={styles.actionCard}
              >
                <TouchableOpacity style={styles.actionButton}>
                  <Text style={styles.actionIcon}>{action.icon}</Text>
                  <Text style={styles.actionLabel}>{action.label}</Text>
                  <Text style={styles.actionStatus}>{action.action}</Text>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Connected Devices</Text>
          {devices.map((device, index) => (
            <Animated.View
              key={device.id}
              entering={SlideInRight.delay(index * 100).duration(400)}
              style={styles.deviceCard}
            >
              <Text style={styles.deviceIcon}>{device.icon}</Text>
              <View style={styles.deviceInfo}>
                <Text style={styles.deviceName}>{device.name}</Text>
                <View style={styles.deviceStatus}>
                  <View style={styles.statusDot} />
                  <Text style={styles.deviceStatusText}>{device.status}</Text>
                </View>
              </View>
            </Animated.View>
          ))}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityCard}>
            <Text style={styles.activityText}>Lights toggled via gesture</Text>
            <Text style={styles.activityTime}>2 min ago</Text>
          </View>
          <View style={styles.activityCard}>
            <Text style={styles.activityText}>Music paused via voice</Text>
            <Text style={styles.activityTime}>15 min ago</Text>
          </View>
        </View>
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
    padding: 32,
    paddingTop: 60,
  },
  greeting: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: -0.5,
  },
  date: {
    fontSize: 17,
    color: '#8E8E93',
    marginTop: 8,
  },
  content: {
    flex: 1,
  },
  section: {
    padding: 24,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 20,
    letterSpacing: -0.3,
  },
  quickActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionCard: {
    width: '48%',
    marginBottom: 16,
  },
  actionButton: {
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  actionIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  actionLabel: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 4,
  },
  actionStatus: {
    fontSize: 14,
    color: '#8E8E93',
  },
  deviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
  },
  deviceIcon: {
    fontSize: 32,
    marginRight: 16,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: 17,
    fontWeight: '600',
    color: '#fff',
  },
  deviceStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#34C759',
    marginRight: 8,
  },
  deviceStatusText: {
    fontSize: 14,
    color: '#8E8E93',
  },
  activityCard: {
    backgroundColor: 'rgba(28, 28, 30, 0.8)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activityText: {
    fontSize: 15,
    color: '#fff',
    flex: 1,
  },
  activityTime: {
    fontSize: 13,
    color: '#8E8E93',
  },
});
