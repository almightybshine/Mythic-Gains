import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { StoryScreen } from './StoryScreen';

const Stack = createNativeStackNavigator();

export function StoryStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#1a1a2e' },
      }}
    >
      <Stack.Screen name="StoryMain" component={StoryScreen} />
    </Stack.Navigator>
  );
}
