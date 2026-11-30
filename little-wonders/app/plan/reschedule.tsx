import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { dateLabel, nextStudy } from '@/utils/date';

export default function RescheduleScreen() {
  const { state, planDate, setRestDate } = useApp();
  const next = nextStudy(planDate, state);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.adjustDayTitle}</Text>
      <Text style={styles.date}>{dateLabel(planDate, true)}</Text>
      <Text style={styles.message}>{next ? Copy.nextStudyDate(dateLabel(next, true)) : Copy.noNextStudy}</Text>

      <Button
        title={Copy.restOnDay}
        onPress={() => {
          setRestDate(planDate, true);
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
});
