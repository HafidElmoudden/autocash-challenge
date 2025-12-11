import React from 'react';
import { Tabs } from 'expo-router';
import { View } from 'react-native';
import { COLORS } from '../../constants/config';

import BarChart3 from '../../assets/bar-chart-3.svg';
import CarFront from '../../assets/car-front.svg';
import UserCheck from '../../assets/user-check.svg';
import Tags from '../../assets/tags.svg';
import Banknote from '../../assets/banknote.svg';

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
        tabBarInactiveTintColor: '#23272e',
        tabBarBackground: () => (
          <View
            style={{
              flex: 1,
              backgroundColor: COLORS.primary,
              borderTopLeftRadius: 10,
              borderTopRightRadius: 10,
              shadowColor: '#000',
              shadowOffset: { width: 0, height: -1 },
              shadowOpacity: 0.04,
              shadowRadius: 24,
              elevation: 5,
            }}
          >
            <View
              style={{
                flex: 1,
                marginTop: 5,
                backgroundColor: COLORS.white,
                borderTopLeftRadius: 15,
                borderTopRightRadius: 15,
              }}
            />
          </View>
        ),
        tabBarStyle: {
          backgroundColor: 'transparent',
          borderTopWidth: 0,
          elevation: 0,
          height: 100,
          paddingBottom: 30,
          paddingTop: 10,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
        },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: '500',
          marginBottom: 5,
        },
        tabBarIconStyle: {
          marginTop: 5,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Accueil',
          tabBarIcon: ({ color, size }) => (
            <BarChart3 width={size} height={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="voiture"
        options={{
          title: 'Voiture',
          tabBarIcon: ({ color, size }) => (
            <CarFront width={size} height={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="vendeur"
        options={{
          title: 'Vendeur',
          tabBarIcon: ({ color, size }) => (
            <Tags width={size} height={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="lead"
        options={{
          title: 'Lead',
          tabBarIcon: ({ color, size }) => (
            <UserCheck width={size} height={size} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="finance"
        options={{
          title: 'Finance',
          tabBarIcon: ({ color, size }) => (
            <Banknote width={size} height={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
