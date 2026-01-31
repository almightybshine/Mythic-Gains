import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Navigation } from './src/navigation';

/**
 * Mythic Gains App
 *
 * A fitness app with a mythological theme. Users can swipe between
 * the 6 main tabs (Today, Legends, Feats, Chronicles, Story, Profile)
 * with smooth native animations.
 *
 * The swipe navigation uses react-native-pager-view under the hood,
 * which handles horizontal gestures at the native level. This means
 * there's no conflict with vertical ScrollViews inside each tab.
 *
 * IMPORTANT: This app requires a development build that includes
 * the react-native-pager-view native module. If you're using Expo Go,
 * you'll need to create a development build first:
 *
 *   npx expo prebuild
 *   npx expo run:android  (or run:ios)
 *
 * Or with EAS Build:
 *   eas build --profile development --platform android
 */
export default function App() {
  return (
    <SafeAreaProvider>
      <StatusBar style="light" />
      <Navigation />
    </SafeAreaProvider>
  );
}
