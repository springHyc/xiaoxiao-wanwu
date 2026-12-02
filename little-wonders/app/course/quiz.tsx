import * as Speech from 'expo-speech';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { questionImage } from '@/data/courseImages';
import { useApp } from '@/store/AppContext';
import { useLesson } from '@/utils/useLesson';

export default function QuizScreen() {
  const { course, params } = useLesson();
  const { completeTask } = useApp();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [readingExplanation, setReadingExplanation] = useState(false);
  const speechRun = useRef(0);
  const question = course.questions[index];
  const answered = selected !== null;
  const isCorrect = selected === question.correct;
  const illustration = questionImage(course.id, index);
  const stopSpeech = useCallback(() => {
    speechRun.current++;
    setReadingExplanation(false);
    return Speech.stop();
  }, []);
  useFocusEffect(useCallback(() => () => { void stopSpeech(); }, [stopSpeech]));

  const readExplanation = () => {
    if (readingExplanation) {
      void stopSpeech();
      return;
    }

    const token = ++speechRun.current;
    setReadingExplanation(true);
    void Speech.stop().then(() => {
      if (token !== speechRun.current) return;
      const finish = () => {
        if (token === speechRun.current) setReadingExplanation(false);
      };
      Speech.speak(`正确答案是${question.choices[question.correct]}。${question.why}`, {
        language: 'zh-CN',
        rate: 0.85,
        onDone: finish,
        onStopped: finish,
        onError: finish,
      });
    }).catch(() => {
      if (token === speechRun.current) setReadingExplanation(false);
    });
  };

  const readQuestion = () => {
    const token = ++speechRun.current;
    setReadingExplanation(false);
    void Speech.stop().then(() => {
      if (token === speechRun.current) {
        Speech.speak(question.question, { language: 'zh-CN', rate: 0.85 });
      }
    });
  };

  const advance = () => {
    void stopSpeech();
    if (index === course.questions.length - 1) {
      completeTask(course.id, 2, params.date);
      router.push({ pathname: '/course/practice-prep', params });
    } else {
      setSelected(null);
      setIndex(index + 1);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>任务 2 / 3</Text>
      <Text style={styles.title}>{course.id === 'seed' ? '谁帮种子旅行？' : course.title}</Text>
      <Text style={styles.progress}>{Copy.quizProgress(index + 1, course.questions.length)}</Text>
      <View style={styles.progressTrack}><View style={[styles.progressFill, { width: ((index + 1) / course.questions.length * 100) + '%' }]} /></View>
      <View style={styles.questionCard}>
        <Icon name="sprout" size={32} color={Colors.primary} />
        <Text style={styles.question}>{question.question}</Text>
        <Pressable style={styles.readQuestion} onPress={readQuestion} accessibilityRole="button">
          <Icon name="play" size={16} color={Colors.primary} />
          <Text style={styles.readQuestionText}>{Copy.readQuestion}</Text>
        </Pressable>
      </View>
      {question.choices.map((choice, i) => (
        <Pressable key={choice} accessibilityRole="button"
          accessibilityState={{ selected: selected === i, disabled: isCorrect }}
          style={[styles.choice, isCorrect && i === question.correct && styles.choiceCorrect,
            answered && selected === i && !isCorrect && styles.choiceIncorrect]}
          disabled={isCorrect} onPress={() => setSelected(i)}>
          <Icon name={['wind', 'cloud', 'sun'][i % 3]} size={22} color={Colors.primary} />
          <Text style={[styles.choiceText, isCorrect && i === question.correct && styles.choiceTextCorrect]}>{choice}</Text>
          <View style={[styles.radio, selected === i && styles.radioSelected]} />
        </Pressable>
      ))}
      {answered && (
        <View style={[styles.feedbackCard, isCorrect ? styles.feedbackCorrect : styles.feedbackIncorrect]}>
          {isCorrect && illustration && <Image source={illustration} style={styles.feedbackImage}
            resizeMode="cover" accessibilityLabel={`${course.title}第${index + 1}题插画`} />}
          <View style={styles.feedbackHeader}>
            <View style={styles.feedbackSummary}>
              <Text accessibilityRole="alert" style={styles.feedbackTitle}>
                {isCorrect ? '答对啦！来看看为什么' : '再想一想，不着急'}
              </Text>
              {isCorrect && <Text style={styles.correctAnswer}>正确答案：{question.choices[question.correct]}</Text>}
            </View>
          </View>
          <Text style={styles.feedbackHint}>{question.hint}</Text>
          {isCorrect && <Text style={styles.feedbackBody}>{question.why}</Text>}
        </View>
      )}
      <View style={styles.actions}>
        {answered && <Button title={isCorrect
          ? index + 1 === course.questions.length ? '去做亲子活动' : Copy.nextQuestion
          : '换个答案，再试一次'} onPress={isCorrect ? advance : () => setSelected(null)} />}
        {isCorrect && (
          <Button title={readingExplanation ? '停止朗读' : '朗读解释'} variant="secondary"
            onPress={readExplanation} />
        )}
        <Text style={styles.footerHint}>没有扣分，每一次尝试都算发现。</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: { paddingHorizontal: 22, paddingTop: 6, paddingBottom: 48 },
  eyebrow: { fontSize: 12, fontWeight: '600', color: Colors.primary, marginBottom: 7 },
  title: { fontSize: 27, fontWeight: '700', color: Colors.text, marginBottom: 6 },
  progress: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 15,
  },
  progressTrack: { height: 4, borderRadius: 2, backgroundColor: Colors.border, marginBottom: 18 },
  progressFill: { height: 4, borderRadius: 2, backgroundColor: Colors.primary },
  questionCard: { backgroundColor: Colors.mint, borderRadius: 16, padding: 20, gap: 12, marginBottom: 16 },
  question: {
    fontSize: 23,
    fontWeight: '700',
    color: Colors.text,
    lineHeight: 34,
  },
  readQuestion: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  readQuestionText: { color: Colors.primary, fontSize: 13 },
  choice: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 15,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  choiceCorrect: {
    borderColor: Colors.primary,
    backgroundColor: Colors.mint,
  },
  choiceIncorrect: {
    borderColor: Colors.warning,
    backgroundColor: '#FDF3E7',
  },
  choiceText: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },
  radio: { width: 18, height: 18, borderRadius: 9, borderWidth: 1.5, borderColor: Colors.border },
  radioSelected: { borderColor: Colors.primary, backgroundColor: Colors.mint },
  choiceTextCorrect: {
    fontWeight: '600',
    color: Colors.primary,
  },
  feedbackCard: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 18,
    gap: 12,
  },
  feedbackCorrect: {
    backgroundColor: Colors.mint,
  },
  feedbackIncorrect: {
    backgroundColor: '#FDF3E7',
  },
  feedbackHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  feedbackImage: {
    width: '100%',
    height: 160,
    borderRadius: 12,
  },
  feedbackSummary: {
    flex: 1,
    gap: 6,
  },
  feedbackTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.primaryDark,
  },
  correctAnswer: {
    fontSize: 14,
    color: Colors.text,
  },
  feedbackHint: {
    fontSize: 14,
    color: Colors.muted,
    lineHeight: 22,
  },
  feedbackBody: {
    fontSize: 16,
    lineHeight: 26,
    color: Colors.text,
  },
  actions: {
    gap: 12,
    marginTop: 8,
  },
  footerHint: { color: Colors.muted, fontSize: 12, textAlign: 'center', marginTop: 4 },
});
