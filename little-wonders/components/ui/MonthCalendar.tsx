import { Pressable, StyleSheet, View } from 'react-native';

import { Text } from '@/components/Themed';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { dateLabel, monthCells, monthLabel, monthStart, WEEKDAYS } from '@/utils/date';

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
        <Pressable accessibilityRole="button" accessibilityLabel={Copy.previousMonth} style={styles.arrow}
          onPress={() => moveMonth(-1)}>
          <Icon name="chevronLeft" />
        </Pressable>
        <Text style={styles.month}>{monthLabel(selected)}</Text>
        <Pressable accessibilityRole="button" accessibilityLabel={Copy.nextMonth} style={styles.arrow}
          onPress={() => moveMonth(1)}>
          <Icon name="chevronRight" />
        </Pressable>
      </View>
      <Pressable accessibilityRole="button" style={styles.todayLink} onPress={() => onSelect(today)}>
        <Text style={styles.todayText}>{Copy.backToToday}</Text>
      </Pressable>
      <View style={styles.week}>
        {WEEKDAYS.map((day) => <Text key={day} style={styles.weekday}>{day}</Text>)}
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
                  style={[styles.day, day === today && styles.currentDay, active && styles.activeDay]}
                  onPress={() => onSelect(day)}>
                  <Text style={[styles.dayText, active && styles.activeText]}>{Number(day.slice(-2))}</Text>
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
  calendar: { backgroundColor: Colors.surface, borderRadius: 22, padding: 12, marginBottom: 18 },
  monthHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  arrow: { width: 44, height: 44, alignItems: 'center', justifyContent: 'center' },
  month: { fontSize: 16, fontWeight: '700', color: Colors.text },
  todayLink: { alignSelf: 'center', paddingHorizontal: 12, paddingVertical: 6, marginBottom: 6 },
  todayText: { fontSize: 12, color: Colors.primary, fontWeight: '600' },
  week: { flexDirection: 'row' },
  weekday: { flex: 1, textAlign: 'center', color: Colors.muted, fontSize: 12, marginBottom: 8 },
  cell: { flex: 1, paddingHorizontal: 2 },
  day: {
    height: 44,
    marginBottom: 4,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.background,
  },
  currentDay: { borderColor: Colors.primary },
  activeDay: { backgroundColor: Colors.primary },
  dayText: { fontSize: 14, fontWeight: '500', color: Colors.text },
  mark: { fontSize: 10, color: Colors.primary },
  activeText: { color: Colors.surface },
});
