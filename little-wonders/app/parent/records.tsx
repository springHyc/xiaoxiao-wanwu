import { router } from 'expo-router';
import { Image, StyleSheet, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { getCourse } from '@/data/courses';
import { useApp } from '@/store/AppContext';
import { courseOnDate } from '@/store/model';
import { dateLabel } from '@/utils/date';
import { observationPhotoUri } from '@/utils/observationPhoto';

export default function RecordsScreen() {
  const { state, today } = useApp();
  const course = courseOnDate(state, today) ?? getCourse(state.records[state.records.length - 1]?.courseId ?? 'seed');

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.recordCount(state.records.length)}</Text>
      {state.records.length === 0 && <Text style={styles.note}>{Copy.emptyRecordsHint}</Text>}
      {[...state.records].reverse().map((record) => (
        <View key={record.id} style={styles.card}>
          <Text style={styles.date}>{record.date ? dateLabel(record.date, true) : '旧版记录 · 日期未知'}</Text>
          <Text style={styles.lesson}>{getCourse(record.courseId).title}</Text>
          {record.stage ? <Text style={styles.note}>{record.stage}</Text> : null}
          {record.note ? <Text style={styles.note}>{record.note}</Text> : null}
          {record.photo ? <Image style={styles.photo} source={{ uri: observationPhotoUri(record.photo) }} /> : null}
        </View>
      ))}
      <Button title={Copy.addNewRecord} onPress={() => router.push({ pathname: '/course/record', params: { id: course.id } })} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 22, paddingBottom: 100, gap: 14 },
  title: { fontSize: 22, fontWeight: '700', color: Colors.text },
  card: { backgroundColor: Colors.surface, borderRadius: 18, padding: 16, gap: 7 },
  date: { fontSize: 12, color: Colors.muted },
  lesson: { fontSize: 16, fontWeight: '700', color: Colors.text },
  note: { fontSize: 14, color: Colors.text, lineHeight: 21 },
  photo: { width: '100%', height: 180, borderRadius: 12 },
});
