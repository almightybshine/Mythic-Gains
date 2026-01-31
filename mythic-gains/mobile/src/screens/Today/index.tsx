import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { TodayScreen } from './TodayScreen';

const Stack = createNativeStackNavigator();

export function TodayStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#1a1a2e' },
      }}
    >
      <Stack.Screen name="TodayMain" component={TodayScreen} />
    </Stack.Navigator>
  );
}
