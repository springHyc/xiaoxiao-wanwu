import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { DateField } from '@/components/ui/DateField';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { WEEKDAYS } from '@/utils/date';

export default function PlanSettingsScreen() {
  const { state, today, saveState } = useApp();
  const [draft, setDraft] = useState({
    days: state.days, minutes: state.minutes, holidays: state.holidays, vacations: state.vacations,
    vacationStart: state.vacationStart, vacationEnd: state.vacationEnd,
  });
  const year = today.slice(0, 4);
  const customRange = Boolean(draft.vacationStart || draft.vacationEnd);
  const invalidRange = customRange && (!draft.vacationStart || !draft.vacationEnd || draft.vacationStart > draft.vacationEnd);

  const toggleDay = (day: number) => {
    setDraft((d) => ({
      ...d,
      days: d.days.includes(day) ? d.days.filter((x) => x !== day) : [...d.days, day],
    }));
  };

  const save = () => {
    saveState({ ...draft });
    router.back();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.planTitle}</Text>

      <Text style={styles.section}>{Copy.weeklyStudyDays}</Text>
      <View style={styles.daysRow}>
        {WEEKDAYS.map((label, idx) => {
          const day = idx === 0 ? 0 : idx;
          const active = draft.days.includes(day);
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

      <Text style={styles.section}>{Copy.dailyStudyDuration}</Text>
      <View style={styles.minutesRow}>
        {[10, 15, 20].map((m) => (
          <Pressable
            key={m}
            style={[styles.minuteChip, draft.minutes === m && styles.minuteActive]}
            onPress={() => setDraft((d) => ({ ...d, minutes: m }))}>
            <Text style={[styles.minuteText, draft.minutes === m && styles.minuteTextActive]}>{Copy.minuteLabel(m)}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>{Copy.holidaySkip}</Text>
        <Switch
          value={draft.holidays}
          onValueChange={(v) => setDraft((d) => ({ ...d, holidays: v }))}
          trackColor={{ false: Colors.border, true: Colors.primary }}
        />
      </View>

      <View style={styles.row}>
        <Text style={styles.label}>{Copy.vacationSkip}</Text>
        <Switch
          value={draft.vacations}
          onValueChange={(v) => setDraft((d) => ({ ...d, vacations: v }))}
          trackColor={{ false: Colors.border, true: Colors.primary }}
        />
      </View>

      {draft.vacations && (
        <View style={styles.vacationDates}>
          <Text style={styles.section}>{customRange ? '自定义暑假日期' : '默认每年 7 月 1 日至 8 月 31 日'}</Text>
          {customRange ? (
            <>
              <Text style={styles.label}>开始日期</Text>
              <DateField value={draft.vacationStart ?? ''} label="暑假开始日期" initial={`${year}-07-01`}
                onChange={(date) => setDraft((current) => ({ ...current, vacationStart: date || undefined }))} />
              <Text style={styles.label}>结束日期</Text>
              <DateField value={draft.vacationEnd ?? ''} label="暑假结束日期" initial={`${year}-08-31`}
                onChange={(date) => setDraft((current) => ({ ...current, vacationEnd: date || undefined }))} />
              <Button title="使用默认暑假" variant="ghost"
                onPress={() => setDraft((current) => ({ ...current, vacationStart: undefined, vacationEnd: undefined }))} />
            </>
          ) : (
            <Button title="自定义暑假日期" variant="secondary"
              onPress={() => setDraft((current) => ({
                ...current, vacationStart: `${year}-07-01`, vacationEnd: `${year}-08-31`,
              }))} />
          )}
          {invalidRange && <Text style={{ color: Colors.danger }}>请选择有效的起止日期。</Text>}
        </View>
      )}
      <Button title={Copy.savePlan} onPress={save} disabled={draft.vacations && invalidRange} />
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
    marginBottom: 20,
  },
  section: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 12,
    marginTop: 8,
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
    marginBottom: 20,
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
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  label: {
    fontSize: 15,
    color: Colors.text,
  },
  vacationDates: {
    gap: 6,
    marginBottom: 15,
  },
});
