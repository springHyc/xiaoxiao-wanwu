import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { taskImage } from '@/data/courseImages';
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
      <Text style={styles.eyebrow}>任务 3 / 3</Text>
      <Text style={styles.title}>{s.title}</Text>
      <Text style={styles.progress}>{Copy.practiceStep(step + 1, course.steps.length)}</Text>

      <View style={styles.stepsRow}>
        {course.steps.map((_, i) => {
          const current = i === step;
          return (
            <Pressable key={i} style={[styles.stepItem, current && styles.stepCurrent]}
              onPress={() => setStep(i)} accessibilityRole="button">
              <Text style={[styles.stepText, current && styles.stepTextCurrent]}>{i + 1} {course.id === 'seed'
                ? ['湿润纸巾', '放入绿豆', '等待观察'][i]
                : course.steps[i].title}</Text>
            </Pressable>
          );
        })}
      </View>
      {taskImage(course.id, 'practice') && <Image source={taskImage(course.id, 'practice')}
        style={styles.stepImage} resizeMode="cover" accessibilityLabel={`${course.title}亲子活动插画`} />}
      <Text style={styles.body}>{s.body}</Text>
      <Pressable style={styles.speakButton} onPress={speak} accessibilityRole="button">
        <Icon name="play" size={16} color={Colors.primary} />
        <Text style={styles.speakText}>听这一步怎么做</Text>
      </Pressable>
      {course.id === 'seed' && <View style={styles.tip}>
        <Text style={styles.tipTitle}>小提醒：湿润就好，不要泡在水里</Text>
        <Text style={styles.tipText}>种子也需要空气。如果杯底有积水，请大人帮忙倒掉一些。</Text>
      </View>}

      <View style={styles.actions}>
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
        {step > 0 && <Button title={Copy.practiceBack} variant="secondary" onPress={() => setStep((x) => x - 1)} />}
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
  progress: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 18,
  },
  title: {
    fontSize: 27,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 6,
  },
  body: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    lineHeight: 32,
    marginBottom: 12,
  },
  stepsRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 18,
  },
  stepItem: {
    flex: 1,
    minHeight: 30,
    borderRadius: 10,
    backgroundColor: Colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  stepCurrent: { backgroundColor: Colors.primary },
  stepText: { color: Colors.primary, fontSize: 10 },
  stepTextCurrent: { color: Colors.surface },
  stepImage: { width: '100%', height: 210, borderRadius: 14, marginBottom: 17 },
  speakButton: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 16 },
  speakText: { color: Colors.primary, fontSize: 13 },
  tip: { backgroundColor: Colors.mint, borderRadius: 14, padding: 16, gap: 8, marginBottom: 16 },
  tipTitle: { color: Colors.text, fontSize: 14, fontWeight: '600' },
  tipText: { color: Colors.muted, fontSize: 13, lineHeight: 20 },
  actions: {
    gap: 12,
  },
});
