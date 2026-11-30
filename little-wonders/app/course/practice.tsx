import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useLesson } from '@/utils/useLesson';
import * as Speech from 'expo-speech';

export default function PracticeScreen() {
  const { course, params } = useLesson();
  const [step, setStep] = useState(0);
  const s = course.steps[step];

  useFocusEffect(useCallback(() => () => { void Speech.stop(); }, []));

  const speak = () => {
    void Speech.stop().then(() => Speech.speak(s.body, { language: 'zh-CN', rate: 0.85 }));
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.progress}>{Copy.practiceStep(step + 1, course.steps.length)}</Text>
      <Text style={styles.title}>{s.title}</Text>
      <Text style={styles.body}>{s.body}</Text>

      <View style={styles.stepsRow}>
        {course.steps.map((_, i) => (
          <View key={i} style={[styles.stepDot, i === step && styles.stepDotActive]}>
            <Text style={[styles.stepNumber, i === step && styles.stepNumberActive]}>{i + 1}</Text>
          </View>
        ))}
      </View>

      <View style={styles.actions}>
        {step > 0 && <Button title={Copy.practiceBack} variant="secondary" onPress={() => setStep((x) => x - 1)} />}
        <Button title={Copy.practiceGuide} variant="secondary" onPress={speak} icon={<Icon name="play" size={18} color={Colors.primary} />} />
        <Button
          title={step === course.steps.length - 1 ? '完成活动，记录发现' : Copy.practiceNext}
          onPress={() => {
            if (step === course.steps.length - 1) {
              router.push({ pathname: '/course/record', params });
            } else {
              setStep((x) => x + 1);
            }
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
    marginBottom: 16,
  },
  body: {
    fontSize: 16,
    color: Colors.muted,
    lineHeight: 28,
    marginBottom: 24,
  },
  stepsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  stepDot: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: Colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stepDotActive: {
    backgroundColor: Colors.primary,
  },
  stepNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
  },
  stepNumberActive: {
    color: Colors.surface,
  },
  actions: {
    gap: 12,
  },
});
