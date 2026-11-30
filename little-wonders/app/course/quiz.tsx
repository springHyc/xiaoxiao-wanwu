import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { QUIZ_QUESTIONS } from '@/data/quiz';
import * as Speech from 'expo-speech';

export default function QuizScreen() {
  const { completeTask } = useApp();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [showHint, setShowHint] = useState(false);
  const q = QUIZ_QUESTIONS[index];

  const checkAnswer = () => {
    if (selected === null) return;
    if (selected === q.correct) {
      router.push({ pathname: '/course/answer', params: { index: String(index) } });
    } else {
      setShowHint(true);
    }
  };

  const speakQuestion = () => {
    Speech.speak(q.question, { language: 'zh-CN', rate: 0.85 });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.progress}>{Copy.quizProgress(index + 1, QUIZ_QUESTIONS.length)}</Text>
      <Text style={styles.question}>{q.question}</Text>

      {q.choices.map((choice, i) => (
        <Pressable
          key={i}
          style={[styles.choice, selected === i && styles.choiceSelected]}
          onPress={() => {
            setSelected(i);
            setShowHint(false);
          }}>
          <Text style={[styles.choiceText, selected === i && styles.choiceTextSelected]}>{choice}</Text>
        </Pressable>
      ))}

      {showHint && (
        <View style={styles.hintCard}>
          <Text style={styles.hintText}>{q.hint}</Text>
        </View>
      )}

      <View style={styles.actions}>
        <Button title={Copy.readQuestion} variant="secondary" onPress={speakQuestion} />
        <Button title={Copy.retryAnswer} onPress={checkAnswer} />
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
