import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { FadeIn, FadeInDown, ZoomIn } from 'react-native-reanimated';
import { BlurView } from 'expo-blur';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const quickActions = [
    { id: 'lights', icon: '💡', label: 'Lights', status: 'Off', color: '#FFD60A' },
    { id: 'music', icon: '🎵', label: 'Music', status: 'Paused', color: '#FF375F' },
    { id: 'fan', icon: '💨', label: 'Fan', status: 'Off', color: '#30D158' },
    { id: 'tv', icon: '📺', label: 'TV', status: 'Off', color: '#0A84FF' },
  ];

  const devices = [
    { id: 'phone', name: 'This Phone', status: 'Online', icon: '📱', battery: '85%' },
    { id: 'earbuds', name: 'AirPods Pro', status: 'Connected', icon: '🎧', battery: '72%' },
    { id: 'laptop', name: 'MacBook Pro', status: 'Online', icon: '💻', battery: '45%' },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent />
      
      {/* Header with blur */}
      <BlurView intensity={80} style={styles.header}>
        <View style={styles.headerContent}>
          <Animated.Text entering={FadeIn.duration(600)} style={styles.greeting}>
            Good evening
          </Animated.Text>
          <Animated.Text entering={FadeIn.delay(200).duration(600)} style={styles.date}>
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </Animated.Text>
        </View>
      </BlurView>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Quick Actions - Bento Grid */}
        <View style={styles.section}>
          <Animated.Text entering={FadeInDown.delay(100).duration(500)} style={styles.sectionTitle}>
            Quick Actions
          </Animated.Text>
          <View style={styles.quickActions}>
            {quickActions.map((action, index) => (
              <Animated.View
                key={action.id}
                entering={FadeInDown.delay(index * 100).duration(400)}
                style={styles.actionCard}
              >
                <TouchableOpacity style={styles.actionButton} activeOpacity={0.7}>
                  <View style={[styles.actionIconContainer, { backgroundColor: action.color + '20' }]}>
                    <Text style={styles.actionIcon}>{action.icon}</Text>
                  </View>
                  <Text style={styles.actionLabel}>{action.label}</Text>
                  <View style={styles.actionStatusContainer}>
                    <View style={[styles.statusDot, action.status === 'On' ? styles.statusOn : styles.statusOff]} />
                    <Text style={styles.actionStatus}>{action.status}</Text>
                  </View>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>
        </View>

        {/* Connected Devices */}
        <View style={styles.section}>
          <Animated.Text entering={FadeInDown.delay(500).duration(500)} style={styles.sectionTitle}>
            Connected Devices
          </Animated.Text>
          {devices.map((device, index) => (
            <Animated.View
              key={device.id}
              entering={FadeInDown.delay(600 + index * 100).duration(400)}
              style={styles.deviceCard}
            >
              <View style={styles.deviceIconContainer}>
                <Text style={styles.deviceIcon}>{device.icon}</Text>
              </View>
              <View style={styles.deviceInfo}>
                <Text style={styles.deviceName}>{device.name}</Text>
                <View style={styles.deviceStatus}>
                  <View style={styles.statusDotOnline} />
                  <Text style={styles.deviceStatusText}>{device.status}</Text>
                </View>
              </View>
              <View style={styles.batteryContainer}>
                <Text style={styles.batteryText}>{device.battery}</Text>
                <View style={styles.batteryBar}>
                  <View style={[styles.batteryFill, { width: device.battery.replace('%', '') + '%' }]} />
                </View>
              </View>
            </Animated.View>
          ))}
        </View>

        {/* Recent Activity */}
        <View style={styles.section}>
          <Animated.Text entering={FadeInDown.delay(900).duration(500)} style={styles.sectionTitle}>
            Recent Activity
          </Animated.Text>
          <Animated.View entering={FadeInDown.delay(1000).duration(400)} style={styles.activityCard}>
            <View style={styles.activityIcon}>
              <Text>💡</Text>
            </View>
            <View style={styles.activityInfo}>
              <Text style={styles.activityText}>Lights toggled via gesture</Text>
              <Text style={styles.activityTime}>2 min ago</Text>
            </View>
          </Animated.View>
          <Animated.View entering={FadeInDown.delay(1100).duration(400)} style={styles.activityCard}>
            <View style={styles.activityIcon}>
              <Text>🎵</Text>
            </View>
            <View style={styles.activityInfo}>
              <Text style={styles.activityText}>Music paused via voice</Text>
              <Text style={styles.activityTime}>15 min ago</Text>
            </View>
          </Animated.View>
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
    paddingHorizontal: 24,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  headerContent: {
    paddingTop: 10,
  },
  greeting: {
    fontSize: 40,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: -1,
  },
  date: {
    fontSize: 17,
    color: '#8E8E93',
    marginTop: 6,
    fontWeight: '400',
  },
  content: {
    flex: 1,
    paddingTop: 24,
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
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  actionIconContainer: {
    width: 64,
    height: 64,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  actionIcon: {
    fontSize: 32,
  },
  actionLabel: {
    fontSize: 20,
    fontWeight: '600',
    color: '#fff',
    marginBottom: 8,
    letterSpacing: -0.3,
  },
  actionStatusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionStatus: {
    fontSize: 15,
    color: '#8E8E93',
    fontWeight: '500',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  statusOn: {
    backgroundColor: '#30D158',
  },
  statusOff: {
    backgroundColor: '#636366',
  },
  deviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(28, 28, 30, 0.6)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  deviceIconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  deviceIcon: {
    fontSize: 28,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#fff',
    letterSpacing: -0.3,
  },
  deviceStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 6,
  },
  statusDotOnline: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#30D158',
    marginRight: 8,
  },
  deviceStatusText: {
    fontSize: 15,
    color: '#8E8E93',
  },
  batteryContainer: {
    alignItems: 'flex-end',
  },
  batteryText: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '600',
    marginBottom: 4,
  },
  batteryBar: {
    width: 60,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: 2,
    overflow: 'hidden',
  },
  batteryFill: {
    height: '100%',
    backgroundColor: '#30D158',
    borderRadius: 2,
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(28, 28, 30, 0.6)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  activityIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  activityInfo: {
    flex: 1,
  },
  activityText: {
    fontSize: 16,
    color: '#fff',
    fontWeight: '500',
  },
  activityTime: {
    fontSize: 13,
    color: '#8E8E93',
    marginTop: 4,
  },
});
