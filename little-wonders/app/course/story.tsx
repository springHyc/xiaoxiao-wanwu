import * as Speech from 'expo-speech';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useRef, useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import { taskImage } from '@/data/courseImages';
import { useApp } from '@/store/AppContext';
import { useLesson } from '@/utils/useLesson';

export default function StoryScreen() {
  const { course, params } = useLesson();
  const { completeTask, activeChild } = useApp();
  const [playing, setPlaying] = useState(false);
  const [showText, setShowText] = useState(true);
  const [audioOnly, setAudioOnly] = useState(false);
  const [rate, setRate] = useState(1);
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
        rate,
        onDone: () => read(index + 1),
        onError: () => {
          if (token === run.current) {
            setPlaying(false);
            setError(true);
          }
        },
      });
    };

    read(section);
  };

  const next = () => {
    stop();
    completeTask(course.id, 1, params.date);
    router.push({ pathname: '/course/quiz', params });
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.category}>任务 1 / 3</Text>
      <Text style={styles.title}>{course.id === 'seed' ? '种子醒来了' : course.title}</Text>
      <Text style={styles.subtitle}>{course.id === 'seed' ? '听一听，种子的小秘密' : course.subtitle}</Text>
      <View style={styles.player}>
        {!audioOnly && taskImage(course.id, 'story') && <Image source={taskImage(course.id, 'story')} style={styles.cover} resizeMode="cover" />}
        {audioOnly && <View style={styles.audioPlaceholder}><Icon name="play" size={48} color={Colors.primary} /></View>}
        <View style={styles.playerControls}>
          {showText && <Text style={styles.caption} numberOfLines={2}>{course.story[section]}</Text>}
          <Pressable style={styles.playControl} onPress={play} accessibilityRole="button">
            <Icon name={playing ? 'pause' : 'play'} size={28} color={Colors.surface} />
            <Text style={styles.playText}>{playing ? '暂停朗读' : '播放故事'}</Text>
            <Text style={styles.playTime}>{section + 1} / {course.story.length}</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.playerOptions}>
        <Pressable style={styles.option} onPress={() => setShowText(!showText)} accessibilityRole="button">
          <Text style={styles.optionText}>字幕 {showText ? '已开' : '已关'}</Text>
        </Pressable>
        <Pressable style={styles.option} onPress={() => { stop(); setRate(rate >= 1.15 ? 0.85 : Math.round((rate + 0.15) * 100) / 100); }} accessibilityRole="button">
          <Text style={styles.optionText}>语速 {rate.toFixed(2)}×</Text>
        </Pressable>
        <Pressable style={styles.option} onPress={() => setAudioOnly(!audioOnly)} accessibilityRole="button">
          <Text style={styles.optionText}>{audioOnly ? '显示插画' : '仅听音频'}</Text>
        </Pressable>
      </View>
      <View style={styles.promptCard}>
        <Icon name="sprout" size={24} color={Colors.primary} />
        <Text style={styles.promptTitle}>{course.id === 'seed' ? '如果你是一颗种子，你想去哪里旅行？' : course.subtitle}</Text>
        <Text style={styles.promptSub}>可以说给身边的人听，不用急着回答。</Text>
      </View>
      <Text style={styles.sectionTitle}>故事章节</Text>
      {course.story.map((paragraph, index) => (
        <Pressable key={index} style={styles.chapter} onPress={() => { stop(); setSection(index); }} accessibilityRole="button">
          <Icon name={index < section ? 'check' : 'play'} size={20} color={Colors.primary} />
          <View style={styles.chapterBody}>
            <Text style={styles.chapterTitle}>{course.id === 'seed'
              ? ['01 种子的小房子', '02 谁带种子去旅行', '03 在新家慢慢发芽'][index] ?? '故事章节'
              : String(index + 1).padStart(2, '0') + ' · ' + paragraph.split(/[。！？]/)[0]}</Text>
            <Text style={styles.chapterStatus}>{index === section ? '正在探索' : index < section ? '已听过' : '待探索'}</Text>
          </View>
          <Icon name="chevronRight" size={16} color={Colors.primary} />
        </Pressable>
      ))}
      {error && <Text accessibilityRole="alert" style={styles.error}>朗读失败，可以继续阅读下方文字。</Text>}
      <Text style={styles.footerHint}>听完故事后，解锁「想一想」。</Text>
      <Button title="听完故事，去想一想" onPress={next} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { paddingHorizontal: 22, paddingTop: 6, paddingBottom: 48 },
  category: { fontSize: 12, fontWeight: '600', color: Colors.primary, marginBottom: 7 },
  title: { fontSize: 27, fontWeight: '700', color: Colors.text, marginBottom: 6 },
  subtitle: { color: Colors.muted, fontSize: 13, marginBottom: 18 },
  player: { borderRadius: 18, overflow: 'hidden', backgroundColor: Colors.primaryDark, marginBottom: 14 },
  cover: { width: '100%', height: 190 },
  audioPlaceholder: { height: 170, backgroundColor: Colors.mint, alignItems: 'center', justifyContent: 'center' },
  playerControls: { padding: 13, minHeight: 85, justifyContent: 'space-between' },
  caption: { color: Colors.surface, fontSize: 13, lineHeight: 19, marginBottom: 9 },
  playControl: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  playText: { flex: 1, color: Colors.surface, fontSize: 13 },
  playTime: { color: Colors.surface, fontSize: 11 },
  playerOptions: { flexDirection: 'row', gap: 9, marginBottom: 17 },
  option: { flex: 1, backgroundColor: Colors.surface, borderRadius: 11, paddingVertical: 10, alignItems: 'center' },
  optionText: { color: Colors.primary, fontSize: 11 },
  promptCard: { backgroundColor: Colors.mint, borderRadius: 16, padding: 17, gap: 9, marginBottom: 20 },
  promptTitle: { color: Colors.text, fontSize: 20, fontWeight: '700', lineHeight: 28 },
  promptSub: { color: Colors.muted, fontSize: 12 },
  sectionTitle: { color: Colors.text, fontSize: 16, fontWeight: '700', marginBottom: 8 },
  chapter: { minHeight: 58, flexDirection: 'row', alignItems: 'center', gap: 11, borderBottomWidth: 1, borderBottomColor: Colors.border },
  chapterBody: { flex: 1, gap: 4 },
  chapterTitle: { color: Colors.text, fontSize: 14, fontWeight: '500' },
  chapterStatus: { color: Colors.muted, fontSize: 11 },
  footerHint: { color: Colors.muted, fontSize: 12, marginTop: 16, marginBottom: 12 },
  error: { color: Colors.danger },
});
