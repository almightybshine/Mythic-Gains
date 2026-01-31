import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { MainTabNavigator } from './MainTabNavigator';

/**
 * Root navigation component.
 * Wraps the entire navigation tree in NavigationContainer.
 */
export function Navigation() {
  return (
    <NavigationContainer>
      <MainTabNavigator />
    </NavigationContainer>
  );
}

export { MainTabNavigator } from './MainTabNavigator';
