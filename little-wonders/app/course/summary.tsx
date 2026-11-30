import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';

export default function SummaryScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.summaryTitle}</Text>
      <Text style={styles.body}>{Copy.summaryBody}</Text>
      <Button title={Copy.continueStory} onPress={() => router.push('/course/story')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 22,
    paddingBottom: 120,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 16,
  },
  body: {
    fontSize: 15,
    color: Colors.muted,
    lineHeight: 26,
    marginBottom: 24,
  },
});
