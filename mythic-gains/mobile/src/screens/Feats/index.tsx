import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { FeatsScreen } from './FeatsScreen';

const Stack = createNativeStackNavigator();

export function FeatsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#1a1a2e' },
      }}
    >
      <Stack.Screen name="FeatsMain" component={FeatsScreen} />
    </Stack.Navigator>
  );
}
