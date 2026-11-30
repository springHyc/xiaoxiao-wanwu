import { router } from 'expo-router';
import { Image, StyleSheet, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { MonthCalendar } from '@/components/ui/MonthCalendar';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { holidayName } from '@/data/holidays';
import { courseImage } from '@/data/courseImages';
import { useApp } from '@/store/AppContext';
import { courseOnDate } from '@/store/model';
import { dateLabel, isStudy, nextStudy } from '@/utils/date';

export default function PlanScreen() {
  const { ready, state, activeChild, today, planDate, selectPlanDate, setRestDate } = useApp();
  const parentRest = state.restDates.includes(planDate);
  const study = isStudy(planDate, state);
  const lesson = courseOnDate(state, planDate);
  const next = study ? null : nextStudy(planDate, state);

  if (!activeChild) {
    return (
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>{Copy.planTitle}</Text>
        {ready && <Button title={Copy.addChild} onPress={() => router.push('/create')} />}
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.planTitle}</Text>
      <Text style={styles.subtitle}>{Copy.learningPlanSummary(state.days.length, state.minutes)}</Text>
      <MonthCalendar selected={planDate} today={today} onSelect={(date) => selectPlanDate(date === today ? null : date)}
        getMark={(date) => {
          if (state.restDates.includes(date)) return Copy.restDayMark;
          const holiday = state.holidays ? holidayName(date) : undefined;
          if (holiday) return holiday;
          if (date < state.startedOn && !state.assignments[date]) return '';
          return isStudy(date, state) ? '•' : Copy.restDayMark;
        }}
      />

      <View style={styles.detailCard}>
        {lesson && courseImage(lesson.id) && (
          <Image source={courseImage(lesson.id)} style={styles.detailImage} resizeMode="cover" />
        )}
        <Text style={styles.detailDate}>{dateLabel(planDate, true)}</Text>
        <Text style={styles.detailStatus}>
          {parentRest ? Copy.parentRestDay : !study ? Copy.restDay : lesson ? Copy.studyDay : Copy.noCourseForDay}
        </Text>
        {lesson && <Text style={styles.detailMessage}>{lesson.title} · 约{lesson.duration}分钟</Text>}
        {!study && (
          <Text style={styles.detailMessage}>{next ? Copy.nextStudyDate(dateLabel(next, true)) : Copy.noNextStudy}</Text>
        )}
        {parentRest && planDate >= today ? (
          <Button title={Copy.restoreStudy} variant="secondary" onPress={() => setRestDate(planDate, false)} />
        ) : null}
        {lesson && (
          <Button title={Copy.viewContent} variant="secondary"
            onPress={() => router.push({ pathname: '/course/detail', params: { id: lesson.id, date: planDate } })} />
        )}
        {study && planDate >= today && (
          <Button title={Copy.adjustDayTitle} variant="ghost" onPress={() => router.push('/plan/reschedule')} />
        )}
      </View>

      <View style={styles.actions}>
        <Button title={Copy.addRestDate} variant="secondary" onPress={() => router.push('/plan/add-date')} />
        <Button title={Copy.planDays} variant="secondary" onPress={() => router.push('/plan/settings')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 22, paddingBottom: 120 },
  title: { fontSize: 21, fontWeight: '700', color: Colors.text, marginBottom: 8 },
  subtitle: { fontSize: 13, color: Colors.muted, marginBottom: 20 },
  detailCard: { backgroundColor: Colors.surface, borderRadius: 22, padding: 18, gap: 8, marginBottom: 14, overflow: 'hidden' },
  detailImage: { width: '100%', aspectRatio: 16 / 9, borderRadius: 16, marginBottom: 4 },
  detailDate: { fontSize: 12, fontWeight: '600', color: Colors.primary },
  detailStatus: { fontSize: 17, fontWeight: '700', color: Colors.text },
  detailMessage: { fontSize: 13, color: Colors.muted },
  actions: { gap: 10 },
});
