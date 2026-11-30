import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';

export default function WelcomeScreen() {
  const { state, saveState } = useApp();

  if (state.onboarded) {
    router.replace('/');
    return null;
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.illustration} />
      <Text style={styles.brand}>{Copy.appName}</Text>
      <Text style={styles.tagline}>{Copy.welcomeTitle}</Text>
      <Text style={styles.subtitle}>{Copy.tagline}</Text>

      <View style={styles.actions}>
        <Button
          title={Copy.welcomeStart}
          onPress={() => {
            saveState({ onboarded: true });
            router.replace('/create');
          }}
        />
        <Button
          title={Copy.welcomeLogin}
          variant="secondary"
          onPress={() => {
            saveState({ onboarded: true });
            router.replace('/login');
          }}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 22,
    paddingBottom: 120,
  },
  illustration: {
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: Colors.mint,
    marginBottom: 30,
  },
  brand: {
    fontSize: 32,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  tagline: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.muted,
    marginBottom: 40,
  },
  actions: {
    width: '100%',
    gap: 12,
  },
});
