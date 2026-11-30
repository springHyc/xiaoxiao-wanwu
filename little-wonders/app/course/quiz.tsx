import * as Speech from 'expo-speech';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Image, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { questionImage } from '@/data/courseImages';
import { useApp } from '@/store/AppContext';
import { useLesson } from '@/utils/useLesson';

export default function QuizScreen() {
  const { width } = useWindowDimensions();
  const { course, params } = useLesson();
  const { completeTask } = useApp();
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [readingExplanation, setReadingExplanation] = useState(false);
  const speechRun = useRef(0);
  const question = course.questions[index];
  const fitsOneLine = question.question.length <= 18;
  const questionFontSize = fitsOneLine
    ? Math.min(22, Math.floor((width - 56) / question.question.length))
    : 22;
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
      <Text style={styles.progress}>{Copy.quizProgress(index + 1, course.questions.length)}</Text>
      <Text style={[styles.question, { fontSize: questionFontSize }]}
        numberOfLines={fitsOneLine ? 1 : undefined}
        adjustsFontSizeToFit={fitsOneLine} minimumFontScale={0.65}>
        {question.question}
      </Text>
      {question.choices.map((choice, i) => (
        <Pressable key={choice} accessibilityRole="button"
          accessibilityState={{ selected: selected === i, disabled: answered }}
          style={[styles.choice, answered && i === question.correct && styles.choiceCorrect,
            answered && selected === i && !isCorrect && styles.choiceIncorrect]}
          disabled={answered} onPress={() => setSelected(i)}>
          <Text style={[styles.choiceText, answered && i === question.correct && styles.choiceTextCorrect]}>{choice}</Text>
        </Pressable>
      ))}
      {answered && (
        <View style={[styles.feedbackCard, isCorrect ? styles.feedbackCorrect : styles.feedbackIncorrect]}>
          <View style={styles.feedbackHeader}>
            {illustration && <Image source={illustration} style={styles.feedbackImage}
              resizeMode="contain" accessibilityLabel={`${course.title}第${index + 1}题插画`} />}
            <View style={styles.feedbackSummary}>
              <Text accessibilityRole="alert" style={styles.feedbackTitle}>
                {isCorrect ? '答对啦！来看看为什么' : '没关系，一起来发现答案'}
              </Text>
              <Text style={styles.correctAnswer}>正确答案：{question.choices[question.correct]}</Text>
            </View>
          </View>
          <Text style={styles.feedbackHint}>{question.hint}</Text>
          <Text style={styles.feedbackBody}>{question.why}</Text>
        </View>
      )}
      <View style={styles.actions}>
        {answered && (
          <Button title={index + 1 === course.questions.length ? '去做亲子活动' : Copy.nextQuestion} onPress={advance} />
        )}
        {answered && (
          <Button title={readingExplanation ? '停止朗读' : '朗读解释'} variant="secondary"
            onPress={readExplanation} />
        )}
        <Button title={Copy.readQuestion} variant="secondary"
          onPress={readQuestion} />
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
  choiceCorrect: {
    borderColor: Colors.primary,
    backgroundColor: Colors.mint,
  },
  choiceIncorrect: {
    borderColor: Colors.warning,
    backgroundColor: '#FDF3E7',
  },
  choiceText: {
    fontSize: 16,
    color: Colors.text,
  },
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
    width: 88,
    height: 88,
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
});
