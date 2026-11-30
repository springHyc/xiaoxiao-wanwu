import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';

export default function OfflineScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.illustration} />
      <Text style={styles.title}>{Copy.offlineTitle}</Text>
      <Text style={styles.subtitle}>{Copy.offlineMessage}</Text>
      <View style={styles.actions}>
        <Button title={Copy.offlineBackHome} variant="secondary" onPress={() => router.replace('/')} />
        <Button title={Copy.offlineRetry} onPress={() => router.push('/course/story')} />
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
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: '#E8F0FA',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.muted,
    marginBottom: 30,
    textAlign: 'center',
  },
  actions: {
    width: '100%',
    gap: 12,
  },
});
