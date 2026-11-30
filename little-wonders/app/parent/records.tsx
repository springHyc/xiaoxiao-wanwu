import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';

export default function RecordsScreen() {
  const { state } = useApp();
  const last = state.records[state.records.length - 1];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.recordCount(state.records.length)}</Text>
      <View style={styles.latestCard}>
        <Text style={styles.latestDate}>{last ? Copy.lastRecordDate(last.stage) : Copy.emptyRecords}</Text>
        <Text style={styles.latestNote}>{last ? last.note : Copy.emptyRecordsHint}</Text>
      </View>

      <Text style={styles.recordNext}>{Copy.recordNext(state.records.length)}</Text>

      <Button title={Copy.addNewRecord} onPress={() => router.push('/course/record')} />
      <Button title={Copy.viewExperimentSteps} variant="secondary" onPress={() => router.push('/course/practice')} />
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
    marginBottom: 16,
  },
  latestCard: {
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 18,
    gap: 8,
    marginBottom: 16,
  },
  latestDate: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
  },
  latestNote: {
    fontSize: 14,
    color: Colors.muted,
    lineHeight: 22,
  },
  recordNext: {
    fontSize: 12,
    color: Colors.muted,
    marginBottom: 20,
  },
});
