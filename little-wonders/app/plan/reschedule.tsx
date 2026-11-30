import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { dateLabel, nextStudy, prettyDate } from '@/utils/date';

export default function RescheduleScreen() {
  const { state, saveState } = useApp();
  const d = state.selectedDay;
  const temp = { ...state, restDates: [...state.restDates, d] };
  const next = nextStudy(d, temp) || 0;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.adjustDayTitle}</Text>
      <Text style={styles.date}>{Copy.yearDate(dateLabel(d))}</Text>
      <Text style={styles.message}>{Copy.rescheduleMessage(dateLabel(d), prettyDate(next))}</Text>

      <View style={styles.timeline}>
        <Text style={styles.timelineItem}>{prettyDate(d)}</Text>
        <Text style={styles.timelineArrow}>↓</Text>
        <Text style={styles.timelineItem}>{prettyDate(next)}</Text>
      </View>

      <Button
        title={Copy.restOnDay(d)}
        onPress={() => {
          saveState({ restDates: [...state.restDates, d] });
          router.push('/plan/confirm');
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
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  date: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 12,
  },
  message: {
    fontSize: 14,
    color: Colors.muted,
    lineHeight: 24,
    marginBottom: 24,
  },
  timeline: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 18,
    marginBottom: 24,
    alignItems: 'center',
  },
  timelineItem: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.text,
  },
  timelineArrow: {
    fontSize: 18,
    color: Colors.muted,
    marginVertical: 8,
  },
});
