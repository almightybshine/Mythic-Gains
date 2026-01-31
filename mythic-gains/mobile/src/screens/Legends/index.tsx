import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { LegendsScreen } from './LegendsScreen';

const Stack = createNativeStackNavigator();

export function LegendsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#1a1a2e' },
      }}
    >
      <Stack.Screen name="LegendsMain" component={LegendsScreen} />
    </Stack.Navigator>
  );
}
