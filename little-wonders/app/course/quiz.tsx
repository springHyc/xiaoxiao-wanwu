import * as Speech from 'expo-speech';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { useLesson } from '@/utils/useLesson';

export default function QuizScreen() {
  const { course, params } = useLesson();
  const { completeTask } = useApp();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [result, setResult] = useState<'correct' | 'retry' | null>(null);
  const question = course.questions[index];
  useFocusEffect(useCallback(() => () => { void Speech.stop(); }, []));

  const advance = () => {
    if (index === course.questions.length - 1) {
      completeTask(course.id, 2, params.date);
      router.push({ pathname: '/course/practice-prep', params });
    } else {
      setSelected(null);
      setResult(null);
      setIndex(index + 1);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.progress}>{Copy.quizProgress(index + 1, course.questions.length)}</Text>
      <Text style={styles.question}>{question.question}</Text>
      {question.choices.map((choice, i) => (
        <Pressable key={choice} accessibilityRole="button" accessibilityState={{ selected: selected === i }}
          style={[styles.choice, selected === i && styles.choiceSelected]} disabled={result === 'correct'}
          onPress={() => { setSelected(i); setResult(null); }}>
          <Text style={[styles.choiceText, selected === i && styles.choiceTextSelected]}>{choice}</Text>
        </Pressable>
      ))}
      {result && (
        <View style={styles.hintCard}>
          <Text accessibilityRole="alert" style={styles.hintText}>
            {result === 'correct' ? question.why : question.hint}
          </Text>
        </View>
      )}
      <View style={styles.actions}>
        <Button title={Copy.readQuestion} variant="secondary"
          onPress={() => { void Speech.stop().then(() => Speech.speak(question.question, { language: 'zh-CN', rate: 0.85 })); }} />
        {result === 'correct' ? (
          <Button title={index + 1 === course.questions.length ? '去做亲子活动' : Copy.nextQuestion} onPress={advance} />
        ) : (
          <Button title="确认答案" disabled={selected === null}
            onPress={() => setResult(selected === question.correct ? 'correct' : 'retry')} />
        )}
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
  question: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 24,
    lineHeight: 32,
  },
  choice: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  choiceSelected: {
    borderColor: Colors.primary,
    backgroundColor: Colors.mint,
  },
  choiceText: {
    fontSize: 16,
    color: Colors.text,
  },
  choiceTextSelected: {
    fontWeight: '600',
    color: Colors.primary,
  },
  hintCard: {
    backgroundColor: '#FDF3E7',
    borderRadius: 16,
    padding: 16,
    marginBottom: 18,
  },
  hintText: {
    fontSize: 14,
    color: Colors.text,
  },
  actions: {
    gap: 12,
    marginTop: 8,
  },
});
