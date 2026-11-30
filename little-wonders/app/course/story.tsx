import * as Speech from 'expo-speech';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Image, StyleSheet, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import { courseImage } from '@/data/courseImages';
import { useApp } from '@/store/AppContext';
import { useLesson } from '@/utils/useLesson';

export default function StoryScreen() {
  const { course, params } = useLesson();
  const { completeTask, activeChild } = useApp();
  const [playing, setPlaying] = useState(false);
  const [showText, setShowText] = useState(true);
  const [section, setSection] = useState(0);
  const [error, setError] = useState(false);
  const run = useRef(0);

  const stop = useCallback(() => {
    run.current++;
    setPlaying(false);
    void Speech.stop();
  }, []);
  useFocusEffect(useCallback(() => stop, [stop]));

  const play = () => {
    if (playing) return stop();
    setError(false);
    setPlaying(true);
    const token = ++run.current;

    const read = (index: number) => {
      if (token !== run.current) return;
      if (index === course.story.length) {
        setPlaying(false);
        if (activeChild) completeTask(course.id, 1, params.date);
        return;
      }
      setSection(index);
      Speech.speak(course.story[index], {
        language: 'zh-CN',
        rate: 0.85,
        onDone: () => read(index + 1),
        onError: () => {
          if (token === run.current) {
            setPlaying(false);
            setError(true);
          }
        },
      });
    };

    read(0);
  };

  const next = () => {
    stop();
    completeTask(course.id, 1, params.date);
    router.push({ pathname: '/course/quiz', params });
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      {courseImage(course.id) && (
        <View style={styles.coverWrap}>
          <Image source={courseImage(course.id)} style={styles.cover} resizeMode="contain" />
          <View style={[styles.coverTint, { backgroundColor: course.color }]} />
        </View>
      )}
      <Text style={styles.category}>{course.category}</Text>
      <Text style={styles.title}>{course.title}</Text>
      <View style={styles.actions}>
        <Button title={playing ? '停止朗读' : '朗读故事'} onPress={play} />
        <Button title={showText ? '隐藏故事文字' : '显示故事文字'} variant="secondary"
          onPress={() => setShowText((visible) => !visible)} />
      </View>
      {playing && <Text style={styles.category}>正在朗读第 {section + 1} / {course.story.length} 段</Text>}
      {error && <Text accessibilityRole="alert" style={styles.error}>朗读失败，可以继续阅读下方文字。</Text>}
      {showText && course.story.map((paragraph, index) => (
        <Text key={paragraph} style={[styles.paragraph, playing && section === index && styles.current]}>{paragraph}</Text>
      ))}
      <Button title="听读完成，去答题" variant="secondary" onPress={next} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 22, paddingBottom: 60, gap: 14 },
  coverWrap: {
    width: '100%',
    maxWidth: 240,
    aspectRatio: 1,
    alignSelf: 'center',
    overflow: 'hidden',
    borderRadius: 18,
    marginBottom: 4,
  },
  cover: { width: '100%', height: '100%' },
  coverTint: {
    ...StyleSheet.absoluteFill,
    opacity: 0.12,
  },
  category: { fontSize: 13, color: Colors.primary },
  title: { fontSize: 25, fontWeight: '700', color: Colors.text },
  actions: { gap: 8 },
  paragraph: { fontSize: 17, lineHeight: 28, color: Colors.text },
  current: { backgroundColor: Colors.mint },
  error: { color: Colors.danger },
});
