import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import * as Speech from 'expo-speech';

const STORY_TEXT = Copy.storyText;
const TOTAL_SECONDS = 360;

export default function StoryScreen() {
  const { completeTask } = useApp();
  const [playing, setPlaying] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [subtitles, setSubtitles] = useState(true);

  useEffect(() => {
    let timer: ReturnType<typeof setInterval> | null = null;
    if (playing) {
      timer = setInterval(() => {
        setSeconds((s) => {
          const next = Math.min(TOTAL_SECONDS, s + 1);
          if (next >= TOTAL_SECONDS) {
            completeTask(1);
            router.push('/course/story-end');
          }
          return next;
        });
      }, 1000);
    }
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [playing]);

  const togglePlay = () => setPlaying((p) => !p);

  const speakText = () => {
    Speech.speak(STORY_TEXT, { language: 'zh-CN', rate: 0.85 });
  };

  const formatTime = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.visual} />

      <Text style={styles.subtitle}>{Copy.storySubtitle}</Text>
      <Text style={styles.title}>{Copy.storyTitle}</Text>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${(seconds / TOTAL_SECONDS) * 100}%` }]} />
      </View>
      <Text style={styles.timeText}>{`${formatTime(seconds)} / 06:00`}</Text>

      <View style={styles.controls}>
        <Pressable style={styles.controlButton} onPress={speakText}>
          <Icon name="play" size={22} color={Colors.primary} />
          <Text style={styles.controlLabel}>{Copy.audioOnly}</Text>
        </Pressable>
        <Pressable style={styles.mainControl} onPress={togglePlay}>
          <Icon name={playing ? 'pause' : 'play'} size={48} color={Colors.primary} />
        </Pressable>
        <Pressable style={styles.controlButton} onPress={() => setSubtitles((s) => !s)}>
          <Icon name="search" size={22} color={Colors.primary} />
          <Text style={styles.controlLabel}>{`${Copy.subtitleToggle} ${subtitles ? Copy.subtitleOn : Copy.subtitleOff}`}</Text>
        </Pressable>
      </View>

      {subtitles && (
        <View style={styles.subtitleCard}>
          <Text style={styles.subtitleText}>{STORY_TEXT}</Text>
        </View>
      )}

      <Button
        title={Copy.demoFinish}
        variant="secondary"
        onPress={() => {
          completeTask(1);
          router.push('/course/story-end');
        }}
      />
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
  visual: {
    height: 260,
    backgroundColor: '#D5E8AD',
    borderRadius: 22,
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 12,
    color: Colors.muted,
    marginBottom: 6,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 20,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: Colors.primary,
    borderRadius: 3,
  },
  timeText: {
    fontSize: 12,
    color: Colors.muted,
    marginBottom: 24,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    marginBottom: 24,
  },
  mainControl: {
    padding: 12,
  },
  controlButton: {
    alignItems: 'center',
    gap: 6,
  },
  controlLabel: {
    fontSize: 11,
    color: Colors.muted,
  },
  subtitleCard: {
    backgroundColor: Colors.primaryDark,
    borderRadius: 16,
    padding: 18,
    marginBottom: 18,
  },
  subtitleText: {
    color: '#DCEADF',
    fontSize: 15,
    lineHeight: 24,
  },
});
