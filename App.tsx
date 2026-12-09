import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { KayitliIrkDeposu } from './src/icerik/kayitliIrkIcerik';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  return (
      <SafeAreaProvider>
          <KayitliIrkDeposu>
              <AppNavigator />
              <StatusBar style="dark" />
          </KayitliIrkDeposu>
      </SafeAreaProvider>
  );
}


