import { Redirect, Stack, usePathname } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

import Colors from '@/constants/Colors';
import { useApp } from '@/store/AppContext';

export default function ParentLayout() {
  const { pinReady, hasPin, parentUnlocked } = useApp();
  const path = usePathname();
  if (!pinReady) return <View style={{ flex: 1, justifyContent: 'center' }}><ActivityIndicator /></View>;
  if (hasPin && !parentUnlocked && path !== '/parent/pin') return <Redirect href="/parent/pin" />;

  return (
    <Stack screenOptions={{
      headerBackButtonDisplayMode: 'minimal',
      headerShadowVisible: false,
      headerTintColor: Colors.text,
      headerStyle: { backgroundColor: Colors.background },
      contentStyle: { backgroundColor: Colors.background },
      title: '',
    }}>
      <Stack.Screen name="space" options={{ headerShown: false }} />
      <Stack.Screen name="pin" />
      <Stack.Screen name="progress" />
      <Stack.Screen name="records" />
      <Stack.Screen name="settings" />
      <Stack.Screen name="favorites" />
      <Stack.Screen name="children" />
    </Stack>
  );
}
