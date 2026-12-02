import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { dateLabel, monthCells, monthLabel, monthStart } from '@/utils/date';

type Props = {
  selected: string;
  today: string;
  onSelect: (date: string) => void;
  getMark?: (date: string) => string;
};

export function MonthCalendar({ selected, today, onSelect, getMark }: Props) {
  const cells = monthCells(selected);
  const moveMonth = (offset: number) => {
    const month = monthStart(selected, offset);
    onSelect(month === monthStart(today) ? today : month);
  };

  return (
    <View style={styles.calendar}>
      <View style={styles.monthHeader}>
        <Text style={styles.month}>{monthLabel(selected)}</Text>
        <View style={styles.monthActions}>
        <Pressable accessibilityRole="button" accessibilityLabel={Copy.previousMonth} style={styles.arrow}
          onPress={() => moveMonth(-1)}>
          <Icon name="chevronLeft" />
        </Pressable>
        <Pressable accessibilityRole="button" style={styles.todayLink} onPress={() => onSelect(today)}>
          <Text style={styles.todayText}>{Copy.backToToday}</Text>
        </Pressable>
        <Pressable accessibilityRole="button" accessibilityLabel={Copy.nextMonth} style={styles.arrow}
          onPress={() => moveMonth(1)}>
          <Icon name="chevronRight" />
        </Pressable>
        </View>
      </View>
      <View style={styles.week}>
        {Copy.weekdayShort.map((day) => <Text key={day} style={styles.weekday}>{day}</Text>)}
      </View>
      {Array.from({ length: cells.length / 7 }, (_, week) => (
        <View key={week} style={styles.week}>
          {cells.slice(week * 7, (week + 1) * 7).map((day, column) => {
            if (!day) return <View key={column} style={styles.cell} />;
            const active = selected === day;
            const mark = getMark?.(day);
            return (
              <View key={day} style={styles.cell}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={dateLabel(day, true)}
                  accessibilityState={{ selected: active }}
                  style={[styles.day, mark && mark !== '•' && styles.restDay, day === today && styles.currentDay, active && styles.activeDay]}
                  onPress={() => onSelect(day)}>
                  <Text style={[styles.dayText, mark && mark !== '•' && styles.restText, active && styles.activeText]}>{Number(day.slice(-2))}</Text>
                  {mark ? <Text style={[styles.mark, active && styles.activeText]}>{mark}</Text> : null}
                </Pressable>
              </View>
            );
          })}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  calendar: { backgroundColor: Colors.surface, borderRadius: 20, padding: 16, marginBottom: 12 },
  monthHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  monthActions: { flexDirection: 'row', alignItems: 'center' },
  arrow: { width: 28, height: 34, alignItems: 'center', justifyContent: 'center' },
  month: { fontSize: 19, fontWeight: '700', color: Colors.text },
  todayLink: { paddingHorizontal: 5, paddingVertical: 6 },
  todayText: { fontSize: 11, color: Colors.primary, fontWeight: '600' },
  week: { flexDirection: 'row' },
  weekday: { flex: 1, textAlign: 'center', color: Colors.muted, fontSize: 11, marginBottom: 8 },
  cell: { flex: 1, paddingHorizontal: 2 },
  day: {
    height: 45,
    marginBottom: 3,
    borderRadius: 9,
    borderWidth: 1,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
  },
  restDay: { backgroundColor: '#F1F4F2' },
  restText: { color: Colors.muted },
  currentDay: { borderColor: Colors.primary },
  activeDay: { backgroundColor: Colors.primary },
  dayText: { fontSize: 14, fontWeight: '500', color: Colors.text },
  mark: { fontSize: 10, color: Colors.primary },
  activeText: { color: Colors.surface },
});
