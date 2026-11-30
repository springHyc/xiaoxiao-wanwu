import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { MonthCalendar } from '@/components/ui/MonthCalendar';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { courseOnDate } from '@/store/model';
import { dateLabel, isStudy, nextStudy } from '@/utils/date';
import { useLesson } from '@/utils/useLesson';

export default function ScheduleCourseScreen() {
  const { activeChild, state, today, selectPlanDate, addCourseToPlan } = useApp();
  const { course } = useLesson();
  const [day, setDay] = useState(() => isStudy(today, state) ? today : nextStudy(today, state) ?? today);
  const [mode, setMode] = useState<'postpone' | 'replace'>('postpone');
  const scheduled = courseOnDate(state, day);
  const change = scheduled && scheduled.id !== course.id;
  const locked = Boolean(scheduled && state.progress[day]?.[scheduled.id]?.length && change);
  const available = day >= today && isStudy(day, state);
  const canPostpone = !change || Boolean(nextStudy(day, state));

  const confirm = () => {
    addCourseToPlan(day, course.id, mode);
    selectPlanDate(day);
    router.dismissTo('/plan');
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.scheduleTitle}</Text>
      <Text style={styles.subtitle}>{course.title}</Text>
      {!activeChild ? <Button title={Copy.addChild} onPress={() => router.push('/create')} /> : (
        <>
          <MonthCalendar selected={day} today={today} onSelect={setDay}
            getMark={(date) => date >= today && !isStudy(date, state) ? Copy.restDayMark : ''} />
          {!available
            ? <Text style={styles.subtitle}>请选择今天或之后的学习日。</Text>
            : locked
              ? <Text style={styles.subtitle}>这一天的课程已经开始，请选另一天。</Text>
              : change && (
                <View style={styles.options}>
                  <Text style={styles.subtitle}>原定课程：{scheduled.title}</Text>
                  {([['postpone', Copy.conflictPostpone], ['replace', Copy.conflictReplace]] as const).map(([value, label]) => (
                    <Pressable key={value} accessibilityRole="button" accessibilityState={{ selected: value === mode }}
                      style={[styles.option, mode === value && styles.selected]} onPress={() => setMode(value)}>
                      <Text>{label}</Text>
                    </Pressable>
                  ))}
                  {!canPostpone && mode === 'postpone' && <Text style={styles.subtitle}>{Copy.noNextStudy}</Text>}
                </View>
              )}
          <Button title={Copy.joinOnDay(dateLabel(day, true))} onPress={confirm}
            disabled={!available || locked || (mode === 'postpone' && !canPostpone)} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 22, paddingBottom: 100 },
  title: { fontSize: 22, fontWeight: '700', color: Colors.text, marginBottom: 6 },
  subtitle: { fontSize: 14, color: Colors.muted, marginBottom: 12 },
  options: { gap: 8, marginBottom: 16 },
  option: { padding: 14, borderWidth: 1, borderColor: Colors.border, borderRadius: 12, backgroundColor: Colors.surface },
  selected: { backgroundColor: Colors.mint, borderColor: Colors.primary },
});
