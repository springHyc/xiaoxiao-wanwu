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
          headerTintColor: Colors.text,
          headerShadowVisible: false,
          contentStyle: { backgroundColor: Colors.background },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="welcome" options={{ headerShown: false, presentation: 'fullScreenModal' }} />
        <Stack.Screen name="login" options={{ title: '' }} />
        <Stack.Screen name="age" options={{ title: '' }} />
        <Stack.Screen name="create" options={{ title: '' }} />
        <Stack.Screen name="offline" options={{ headerShown: false, presentation: 'fullScreenModal' }} />
        <Stack.Screen name="search" options={{ title: '' }} />
        <Stack.Screen name="course/detail" options={{ title: '' }} />
        <Stack.Screen name="course/story" options={{ headerShown: false }} />
        <Stack.Screen name="course/story-end" options={{ title: '' }} />
        <Stack.Screen name="course/quiz" options={{ title: '' }} />
        <Stack.Screen name="course/answer" options={{ title: '' }} />
        <Stack.Screen name="course/practice-prep" options={{ title: '' }} />
        <Stack.Screen name="course/practice" options={{ title: '' }} />
        <Stack.Screen name="course/record" options={{ title: '' }} />
        <Stack.Screen name="course/complete" options={{ headerShown: false }} />
        <Stack.Screen name="course/summary" options={{ title: '' }} />
        <Stack.Screen name="course/audio-first" options={{ headerShown: false }} />
        <Stack.Screen name="course/schedule" options={{ title: '' }} />
        <Stack.Screen name="course/favorite" options={{ title: '' }} />
        <Stack.Screen name="plan/settings" options={{ title: '' }} />
        <Stack.Screen name="plan/create" options={{ title: '' }} />
        <Stack.Screen name="plan/reschedule" options={{ title: '' }} />
        <Stack.Screen name="plan/confirm" options={{ title: '' }} />
        <Stack.Screen name="plan/rest" options={{ title: '' }} />
        <Stack.Screen name="plan/add-date" options={{ title: '' }} />
        <Stack.Screen name="parent/space" options={{ headerShown: false }} />
        <Stack.Screen name="parent/pin" options={{ headerShown: false }} />
        <Stack.Screen name="parent/progress" options={{ title: '' }} />
        <Stack.Screen name="parent/records" options={{ title: '' }} />
        <Stack.Screen name="parent/settings" options={{ title: '' }} />
        <Stack.Screen name="parent/favorites" options={{ title: '' }} />
        <Stack.Screen name="parent/children" options={{ title: '' }} />
      </Stack>
    </AppProvider>
  );
}
