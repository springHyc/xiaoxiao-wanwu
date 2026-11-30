import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { progressStats } from '@/store/model';

export default function ProgressScreen() {
  const { state, today } = useApp();
  const stats = progressStats(state, today);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.growthTitle}</Text>
      <Text style={styles.subtitle}>{Copy.growthSubtitle}</Text>

      <View style={styles.statsRow}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.completed}</Text>
          <Text style={styles.statLabel}>{Copy.statFound}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{state.records.length}</Text>
          <Text style={styles.statLabel}>{Copy.statRecords}</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{stats.streak}</Text>
          <Text style={styles.statLabel}>{Copy.statStreak}</Text>
        </View>
      </View>

      <Pressable style={styles.linkCard} onPress={() => router.push('/parent/records')}>
        <Text style={styles.linkTitle}>{Copy.myRecords}</Text>
        <Text style={styles.linkSubtitle}>{Copy.viewRecords}</Text>
      </Pressable>

      <Button title={Copy.backToToday} variant="secondary" onPress={() => router.push('/')} />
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
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 22,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },
  statCard: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.muted,
  },
  linkCard: {
    backgroundColor: Colors.mint,
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
  },
  linkTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  linkSubtitle: {
    fontSize: 12,
    color: Colors.muted,
  },
});
