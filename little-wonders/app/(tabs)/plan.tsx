import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { MonthCalendar } from '@/components/ui/MonthCalendar';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { holidayName } from '@/data/holidays';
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
      <Text style={styles.eyebrow}>{Copy.planChildCalendar(state.name)}</Text>
      <Text style={styles.title}>{Copy.planHeading}</Text>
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
      <View style={styles.legend}>
        <Text style={styles.legendText}>● 学习日</Text>
        <Text style={styles.legendText}>休 周末 / 节假日</Text>
        <Text style={styles.legendText}>休 家长调休</Text>
      </View>

      <View style={styles.detailCard}>
        <View style={styles.detailHeading}>
          <Text style={styles.detailDate}>{dateLabel(planDate)}</Text>
          <Text style={styles.detailStatus}>
            {parentRest ? Copy.parentRestDay : !study ? Copy.restDay : lesson ? Copy.studyDay : Copy.noCourseForDay}
          </Text>
        </View>
        <Text style={styles.detailMessage}>{study ? lesson?.title ?? Copy.noCourseForDay : Copy.planRestMessage}</Text>
        {lesson && study && <Text style={styles.detailSubtext}>{lesson.category} · 约{lesson.duration}分钟</Text>}
        {!study && (
          <Text style={styles.detailSubtext}>{next ? Copy.nextStudyDate(dateLabel(next, true)) : Copy.noNextStudy}</Text>
        )}
        <View style={styles.detailActions}>
        {parentRest && planDate >= today && <View style={styles.detailAction}>
          <Button title={Copy.restoreStudy} variant="secondary" onPress={() => setRestDate(planDate, false)} />
        </View>}
        {lesson && study && <View style={styles.detailAction}>
          <Button title={Copy.viewContent} variant="secondary"
            onPress={() => router.push({ pathname: '/course/detail', params: { id: lesson.id, date: planDate } })} />
        </View>}
        {(study || parentRest) && planDate >= today && <View style={styles.detailAction}>
          <Button title={Copy.adjustDayTitle} variant="secondary" onPress={() => router.push('/plan/reschedule')} />
        </View>}
        </View>
      </View>

      <Button title={Copy.planEditRules} onPress={() => router.push('/plan/settings')} />
      <View style={styles.actions}><Button title={Copy.addRestDate} variant="ghost" onPress={() => router.push('/plan/add-date')} /></View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 22, paddingTop: 6, paddingBottom: 104 },
  eyebrow: { fontSize: 12, fontWeight: '600', color: Colors.primary, marginBottom: 7 },
  title: { fontSize: 26, fontWeight: '700', color: Colors.text, marginBottom: 7 },
  subtitle: { fontSize: 13, color: Colors.muted, marginBottom: 18 },
  legend: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 16 },
  legendText: { color: Colors.muted, fontSize: 10 },
  detailCard: { backgroundColor: Colors.mint, borderRadius: 18, padding: 18, gap: 10, marginBottom: 16 },
  detailHeading: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  detailDate: { fontSize: 17, fontWeight: '700', color: Colors.text },
  detailStatus: { fontSize: 11, fontWeight: '600', color: Colors.primary },
  detailMessage: { fontSize: 14, color: Colors.text },
  detailSubtext: { fontSize: 11, color: Colors.muted },
  detailActions: { flexDirection: 'row', gap: 12, marginTop: 4 },
  detailAction: { flex: 1 },
  actions: { marginTop: 8 },
});
