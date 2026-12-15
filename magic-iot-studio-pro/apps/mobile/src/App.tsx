import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { Text } from 'react-native';

import HomeScreen from './screens/HomeScreen';
import DeviceSelectionScreen from './screens/DeviceSelection';
import GestureControlScreen from './screens/GestureControl';
import EarbudsControlScreen from './screens/EarbudsControl';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar style="light" />
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            backgroundColor: '#000',
            borderTopColor: 'rgba(255,255,255,0.1)',
            borderTopWidth: 1,
            paddingBottom: 8,
            paddingTop: 8,
            height: 80,
          },
          tabBarActiveTintColor: '#007AFF',
          tabBarInactiveTintColor: '#666',
          tabBarLabelStyle: {
            fontSize: 12,
            fontWeight: '600',
          },
        }}
      >
        <Tab.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: () => <Text style={{ fontSize: 24 }}>🏠</Text>,
          }}
        />
        <Tab.Screen
          name="Devices"
          component={DeviceSelectionScreen}
          options={{
            tabBarIcon: () => <Text style={{ fontSize: 24 }}>⚙️</Text>,
          }}
        />
        <Tab.Screen
          name="Gestures"
          component={GestureControlScreen}
          options={{
            tabBarIcon: () => <Text style={{ fontSize: 24 }}>👋</Text>,
          }}
        />
        <Tab.Screen
          name="Earbuds"
          component={EarbudsControlScreen}
          options={{
            tabBarIcon: () => <Text style={{ fontSize: 24 }}>🎧</Text>,
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
