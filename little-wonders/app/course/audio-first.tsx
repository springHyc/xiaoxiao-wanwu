import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import * as Speech from 'expo-speech';

export default function AudioFirstScreen() {
  const listen = () => {
    Speech.speak(Copy.explainStory, { language: 'zh-CN', rate: 0.85 });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.illustration} />
      <Text style={styles.title}>{Copy.audioFirstTitle}</Text>
      <Text style={styles.subtitle}>{Copy.audioFirstSubtitle}</Text>
      <Button title={Copy.startListening} onPress={() => router.push('/course/story')} />
      <Button title={Copy.audioOnly} variant="secondary" onPress={listen} />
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
    backgroundColor: Colors.mint,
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
});
