import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';

import { AppProvider } from '@/store/AppContext';
import Colors from '@/constants/Colors';

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  return (
    <AppProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.background },
          headerBackButtonDisplayMode: 'minimal',
          headerTintColor: Colors.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: Colors.background },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="create" options={{ title: '' }} />
        <Stack.Screen name="search" options={{ title: '' }} />
        <Stack.Screen name="course/detail" options={{ title: '' }} />
        <Stack.Screen name="course/story" options={{ title: '' }} />
        <Stack.Screen name="course/quiz" options={{ title: '' }} />
        <Stack.Screen name="course/practice-prep" options={{ title: '' }} />
        <Stack.Screen name="course/practice" options={{ title: '' }} />
        <Stack.Screen name="course/record" options={{ title: '' }} />
        <Stack.Screen name="course/complete" options={{ headerShown: false }} />
        <Stack.Screen name="course/schedule" options={{ title: '' }} />
        <Stack.Screen name="plan/settings" options={{ title: '' }} />
        <Stack.Screen name="plan/create" options={{ title: '' }} />
        <Stack.Screen name="plan/reschedule" options={{ title: '' }} />
        <Stack.Screen name="plan/confirm" options={{ title: '' }} />
        <Stack.Screen name="plan/add-date" options={{ title: '' }} />
        <Stack.Screen name="parent" options={{ headerShown: false }} />
      </Stack>
    </AppProvider>
  );
}
