import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { QUIZ_QUESTIONS } from '@/data/quiz';
import * as Speech from 'expo-speech';

export default function AnswerScreen() {
  const { index } = useLocalSearchParams<{ index: string }>();
  const idx = Number(index) || 0;
  const q = QUIZ_QUESTIONS[idx];
  const { completeTask } = useApp();

  const next = () => {
    if (idx < QUIZ_QUESTIONS.length - 1) {
      router.push({ pathname: '/course/quiz', params: { index: String(idx + 1) } });
    } else {
      completeTask(2);
      router.push('/course/practice-prep');
    }
  };

  const explain = () => {
    Speech.speak(q.why, { language: 'zh-CN', rate: 0.85 });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.progress}>{Copy.answerProgress(idx + 1, QUIZ_QUESTIONS.length)}</Text>
      <Text style={styles.title}>{q.title}</Text>
      <Text style={styles.why}>{q.why}</Text>

      <View style={styles.actions}>
        <Button title={Copy.explainAudio} variant="secondary" onPress={explain} />
        <Button title={q.next} onPress={next} icon={<Icon name="arrowRight" size={18} color={Colors.surface} />} />
      </View>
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
  progress: {
    fontSize: 12,
    color: Colors.muted,
    marginBottom: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 18,
    lineHeight: 34,
  },
  why: {
    fontSize: 15,
    color: Colors.muted,
    lineHeight: 26,
    marginBottom: 24,
  },
  actions: {
    gap: 12,
  },
});
