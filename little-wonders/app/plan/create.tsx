import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';

export default function CreatePlanScreen() {
  const { state, saveState } = useApp();
  const [minutes, setMinutes] = useState(state.minutes);
  const [days, setDays] = useState(state.days);

  const toggleDay = (day: number) => {
    setDays((d) => (d.includes(day) ? d.filter((x) => x !== day) : [...d, day]));
  };

  const save = () => {
    saveState({ minutes, days });
    router.dismissTo('/');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.planCreateTitle}</Text>
      <Text style={styles.subtitle}>{Copy.planCreateSubtitle}</Text>

      <Text style={styles.section}>{Copy.weeklyStudyDays}</Text>
      <View style={styles.daysRow}>
        {Copy.weekdayShort.map((label, idx) => {
          const day = idx === 6 ? 0 : idx + 1;
          const active = days.includes(day);
          return (
            <Pressable
              key={label}
              style={[styles.dayChip, active && styles.dayActive]}
              onPress={() => toggleDay(day)}>
              <Text style={[styles.dayText, active && styles.dayTextActive]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.section}>{Copy.dailyDuration}</Text>
      <View style={styles.minutesRow}>
        {[10, 15, 20].map((m) => (
          <Pressable
            key={m}
            style={[styles.minuteChip, minutes === m && styles.minuteActive]}
            onPress={() => setMinutes(m)}>
            <Text style={[styles.minuteText, minutes === m && styles.minuteTextActive]}>{Copy.minuteLabel(m)}</Text>
          </Pressable>
        ))}
      </View>

      <Button title={Copy.createPlan} onPress={save} disabled={days.length === 0} />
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
    marginBottom: 22,
  },
  section: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
  },
  daysRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 20,
  },
  dayChip: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  dayActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  dayText: {
    fontSize: 13,
    color: Colors.muted,
  },
  dayTextActive: {
    color: Colors.surface,
    fontWeight: '600',
  },
  minutesRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 24,
  },
  minuteChip: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  minuteActive: {
    backgroundColor: Colors.mint,
    borderColor: Colors.primary,
  },
  minuteText: {
    fontSize: 14,
    color: Colors.text,
  },
  minuteTextActive: {
    fontWeight: '600',
    color: Colors.primary,
  },
});
