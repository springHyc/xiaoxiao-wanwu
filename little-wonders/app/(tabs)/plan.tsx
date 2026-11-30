import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { dateLabel, isStudy, nextStudy, prettyDate, WEEKDAYS } from '@/utils/date';

export default function PlanScreen() {
  const { state, saveState } = useApp();

  const selectDay = (d: number) => {
    saveState({ selectedDay: d });
  };

  const rest = !isStudy(state.selectedDay, state);
  const parentRest = state.restDates.includes(state.selectedDay);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.calendarTitle}</Text>
      <Text style={styles.subtitle}>{Copy.learningPlanSummary(state.days.length, state.minutes)}</Text>

      <View style={styles.calendar}>
        <View style={styles.weekdayHeader}>
          {WEEKDAYS.map((d) => (
            <Text key={d} style={styles.weekdayText}>
              {d}
            </Text>
          ))}
        </View>
        <View style={styles.daysGrid}>
          {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => {
            const selected = d === state.selectedDay;
            const study = isStudy(d, state);
            return (
              <Pressable
                key={d}
                style={[
                  styles.dayCell,
                  selected && styles.daySelected,
                  !selected && !study && styles.dayRest,
                ]}
                onPress={() => selectDay(d)}>
                <Text style={[styles.dayText, selected && styles.dayTextSelected]}>{d}</Text>
                <Text style={[styles.dayMark, selected && styles.dayTextSelected]}>
                  {d === 19 && state.holidays ? Copy.holidayDragonBoat : study ? '•' : Copy.restDayMark}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      <View style={styles.detailCard}>
        <Text style={styles.detailDate}>{Copy.yearDate(dateLabel(state.selectedDay))}</Text>
        <Text style={styles.detailStatus}>
          {parentRest ? Copy.parentRestDay : rest ? Copy.restDay : Copy.studyDay}
        </Text>
        <Text style={styles.detailMessage}>{rest ? Copy.restDayMessage : Copy.studyDayMessage}</Text>
        {!rest && <Text style={styles.detailTasks}>{Copy.tasksDuration(state.minutes)}</Text>}
        {rest && (
          <Text style={styles.detailPostpone}>{Copy.contentPostponed(prettyDate(nextStudy(state.selectedDay, state) || 0))}</Text>
        )}
        <Button
          title={parentRest ? Copy.restoreStudy : Copy.viewContent}
          variant="secondary"
          onPress={() => {
            if (parentRest) {
              saveState({ restDates: state.restDates.filter((d) => d !== state.selectedDay) });
            } else if (rest) {
              router.push('/plan/reschedule');
            } else {
              router.push('/');
            }
          }}
        />
      </View>

      <Button
        title={Copy.planDays}
        variant="secondary"
        onPress={() => router.push('/plan/settings')}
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
    fontSize: 21,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 20,
  },
  calendar: {
    backgroundColor: Colors.surface,
    borderRadius: 22,
    padding: 16,
    marginBottom: 18,
  },
  weekdayHeader: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 10,
  },
  weekdayText: {
    fontSize: 12,
    color: Colors.muted,
    width: 36,
    textAlign: 'center',
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  dayCell: {
    width: 36,
    height: 44,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
    backgroundColor: Colors.background,
  },
  daySelected: {
    backgroundColor: Colors.primary,
  },
  dayRest: {
    backgroundColor: '#EEF2EF',
  },
  dayText: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.text,
  },
  dayTextSelected: {
    color: Colors.surface,
  },
  dayMark: {
    fontSize: 10,
    color: Colors.primary,
    marginTop: 2,
  },
  detailCard: {
    backgroundColor: Colors.surface,
    borderRadius: 22,
    padding: 18,
    gap: 8,
    marginBottom: 14,
  },
  detailDate: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  detailStatus: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  detailMessage: {
    fontSize: 13,
    color: Colors.muted,
  },
  detailTasks: {
    fontSize: 13,
    color: Colors.text,
    marginBottom: 8,
  },
  detailPostpone: {
    fontSize: 12,
    color: Colors.muted,
    marginBottom: 8,
  },
});
