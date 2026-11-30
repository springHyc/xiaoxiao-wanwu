import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { dateLabel } from '@/utils/date';

const OPTIONS = [3, 4, 8];

export default function ScheduleCourseScreen() {
  const { state, saveState } = useApp();
  const [day, setDay] = useState(OPTIONS[1]);
  const [mode, setMode] = useState<'postpone' | 'replace'>('postpone');

  const confirm = () => {
    saveState({ selectedDay: day });
    router.push('/plan');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.scheduleTitle}</Text>
      <Text style={styles.subtitle}>{Copy.scheduleSubtitle}</Text>

      {OPTIONS.map((d) => (
        <Pressable
          key={d}
          style={[styles.dayRow, day === d && styles.dayRowActive]}
          onPress={() => setDay(d)}>
          <Text style={[styles.dayText, day === d && styles.dayTextActive]}>{dateLabel(d)}</Text>
        </Pressable>
      ))}

      <Text style={styles.section}>{Copy.conflictTitle}</Text>
      <Pressable
        style={[styles.modeRow, mode === 'postpone' && styles.modeRowActive]}
        onPress={() => setMode('postpone')}>
        <Text style={styles.modeText}>{Copy.conflictPostpone}</Text>
      </Pressable>
      <Pressable
        style={[styles.modeRow, mode === 'replace' && styles.modeRowActive]}
        onPress={() => setMode('replace')}>
        <Text style={styles.modeText}>{Copy.conflictReplace}</Text>
      </Pressable>

      <Button title={Copy.joinOnDay(day)} onPress={confirm} />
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
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 18,
  },
  dayRow: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayRowActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.mint,
  },
  dayText: {
    fontSize: 15,
    color: Colors.text,
  },
  dayTextActive: {
    fontWeight: '600',
    color: Colors.primary,
  },
  section: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginTop: 12,
    marginBottom: 12,
  },
  modeRow: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  modeRowActive: {
    borderColor: Colors.primary,
    backgroundColor: Colors.mint,
  },
  modeText: {
    fontSize: 14,
    color: Colors.text,
  },
});
