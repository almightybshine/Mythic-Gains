import React from 'react';
import { Dimensions, Platform } from 'react-native';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import { TodayStack } from '../screens/Today';
import { LegendsStack } from '../screens/Legends';
import { FeatsStack } from '../screens/Feats';
import { ChroniclesStack } from '../screens/Chronicles';
import { StoryStack } from '../screens/Story';
import { ProfileStack } from '../screens/Profile';
import { CustomTabBar } from '../components/CustomTabBar';

const Tab = createMaterialTopTabNavigator();

/**
 * MainTabNavigator
 *
 * Uses @react-navigation/material-top-tabs with react-native-pager-view
 * for native swipe gestures between tabs. The pager handles horizontal
 * swipes at the native level, so there's no gesture conflict with
 * vertical ScrollViews inside each tab.
 *
 * IMPORTANT: This requires a development build that includes
 * react-native-pager-view native module. If you get an
 * IllegalViewOperationException, rebuild the app with:
 *   npx expo prebuild
 *   npx expo run:android (or run:ios)
 * or with EAS Build:
 *   eas build --profile development --platform android
 */
export function MainTabNavigator() {
  const { width } = Dimensions.get('window');

  return (
    <Tab.Navigator
      // Position tab bar at bottom to match standard bottom tab navigation
      tabBarPosition="bottom"
      // Custom gold tab bar component
      tabBar={(props) => <CustomTabBar {...props} />}
      // Initial layout helps prevent layout jump on first render
      initialLayout={{ width }}
      // Screen options for all tabs
      screenOptions={{
        // Enable swipe gestures (this is the key feature)
        swipeEnabled: true,
        // Lazy load screens for better initial performance
        lazy: true,
        // Animation configuration
        animationEnabled: true,
        // Tab bar styling (mostly handled by custom tab bar)
        tabBarStyle: {
          backgroundColor: '#1a1a2e',
        },
        tabBarIndicatorStyle: {
          backgroundColor: '#D4AF37',
        },
        tabBarActiveTintColor: '#D4AF37',
        tabBarInactiveTintColor: '#888',
      }}
      // Pager view props for fine-tuning swipe behavior
      pagerStyle={{
        backgroundColor: '#1a1a2e',
      }}
      // Scene container style
      sceneContainerStyle={{
        backgroundColor: '#1a1a2e',
      }}
    >
      <Tab.Screen
        name="Today"
        component={TodayStack}
        options={{ title: 'Today' }}
      />
      <Tab.Screen
        name="Legends"
        component={LegendsStack}
        options={{ title: 'Legends' }}
      />
      <Tab.Screen
        name="Feats"
        component={FeatsStack}
        options={{ title: 'Feats' }}
      />
      <Tab.Screen
        name="Chronicles"
        component={ChroniclesStack}
        options={{ title: 'Chronicles' }}
      />
      <Tab.Screen
        name="Story"
        component={StoryStack}
        options={{ title: 'Story' }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileStack}
        options={{ title: 'Profile' }}
      />
    </Tab.Navigator>
  );
}
