import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { ChroniclesScreen } from './ChroniclesScreen';

const Stack = createNativeStackNavigator();

export function ChroniclesStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#1a1a2e' },
      }}
    >
      <Stack.Screen name="ChroniclesMain" component={ChroniclesScreen} />
    </Stack.Navigator>
  );
}
