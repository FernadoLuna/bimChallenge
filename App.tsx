import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';
import { View, StyleSheet, Platform } from 'react-native';

export default function App() {
  return (
    <SafeAreaProvider>
      <View style={[styles.container, Platform.OS === 'ios' && { paddingTop: 100 }]}>
       <AppNavigator />
      </View>
    </SafeAreaProvider>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff7d6',
  },
});
