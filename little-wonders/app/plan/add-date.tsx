import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { MonthCalendar } from '@/components/ui/MonthCalendar';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { dateLabel } from '@/utils/date';

export default function AddRestDateScreen() {
  const { state, today, planDate, selectPlanDate, setRestDate } = useApp();
  const [selected, setSelected] = useState(planDate < today ? today : planDate);

  const add = () => {
    setRestDate(selected, true);
    selectPlanDate(selected);
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.addRestDateTitle}</Text>
      <Text style={styles.subtitle}>{Copy.addRestDateSubtitle}</Text>
      <MonthCalendar selected={selected} today={today} onSelect={setSelected}
        getMark={(date) => state.restDates.includes(date) ? Copy.restDayMark : ''} />
      <Text style={styles.preview}>{dateLabel(selected, true)}</Text>
      <Button title={Copy.add} onPress={add} disabled={selected < today || state.restDates.includes(selected)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 22, paddingBottom: 120 },
  title: { fontSize: 22, fontWeight: '700', color: Colors.text, marginBottom: 6 },
  subtitle: { fontSize: 13, color: Colors.muted, marginBottom: 18 },
  preview: { fontSize: 14, color: Colors.muted, marginBottom: 20 },
});
