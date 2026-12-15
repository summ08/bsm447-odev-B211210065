import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import ListeEkran from '../ekranlar/listeEkran';
import KaydedilenlerEkran from '../ekranlar/kaydedilenlerEkran';
import DetayEkran from '../ekranlar/detayEkran';
import { RENKLER } from '../theme/renkler';
import { MainTabParamList, RootStackParamList } from '../types/breed';

const Tab = createBottomTabNavigator<MainTabParamList>();
const Stack = createNativeStackNavigator<RootStackParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerStyle: {
          backgroundColor: RENKLER.background,
        },
        headerTintColor: RENKLER.textPrimary,
        headerTitleStyle: {
          fontWeight: '700',
          fontSize: 19,
          color: RENKLER.textPrimary,
        },
        headerShadowVisible: false,
        tabBarActiveTintColor: RENKLER.primary,
        tabBarInactiveTintColor: RENKLER.textMuted,
        tabBarStyle: {
          backgroundColor: RENKLER.surface,
          borderTopColor: RENKLER.border,
          borderTopWidth: 1,
          height: 62,
          paddingBottom: 8,
          paddingTop: 6,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        tabBarIcon: ({ color, size, focused }) => {
          const iconName =
            route.name === 'Liste'
              ? focused
                ? 'paw'
                : 'paw-outline'
              : focused
              ? 'bookmark'
              : 'bookmark-outline';

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen
        name="Liste"
        component={ListeEkran}
        options={{ title: 'Köpek Irkları', tabBarLabel: 'Liste' }}
      />
      <Tab.Screen
        name="Kaydedilenler"
        component={KaydedilenlerEkran}
        options={{ title: 'Kaydedilenler', tabBarLabel: 'Kaydedilenler' }}
      />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: RENKLER.background,
          },
          headerTintColor: RENKLER.primary,
          headerTitleStyle: {
            fontWeight: '700',
            fontSize: 18,
            color: RENKLER.textPrimary,
          },
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen
          name="MainTabs"
          component={MainTabs}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Detay"
          component={DetayEkran}
          options={{ title: 'Irk Detayı' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}