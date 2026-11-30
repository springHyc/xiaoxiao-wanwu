import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { ageRange } from '@/utils/date';

const MENU = [
  { key: 'profile', label: Copy.childProfile, icon: 'user', route: '/create' },
  { key: 'plan', label: Copy.planTitle, icon: 'calendar', route: '/plan/settings' },
  { key: 'progress', label: Copy.growthManual, icon: 'book', route: '/parent/progress' },
  { key: 'records', label: Copy.myRecords, icon: 'leaf', route: '/parent/records' },
  { key: 'favorites', label: Copy.favorites, icon: 'heart', route: '/parent/favorites' },
  { key: 'reminder', label: Copy.reminder, icon: 'bell', route: '/parent/settings' },
  { key: 'settings', label: Copy.settings, icon: 'settings', route: '/parent/settings' },
  { key: 'about', label: Copy.about, icon: 'compass', route: '/parent/settings' },
  { key: 'logout', label: Copy.logout, icon: 'x', route: '/login' },
];

export default function ParentSpaceScreen() {
  const { state } = useApp();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>{Copy.parentSpace}</Text>
        <Pressable style={styles.childChip} onPress={() => router.push('/parent/children')}>
          <Text style={styles.childText}>{Copy.childAge(state.name, state.age)}</Text>
          <Icon name="chevronDown" size={14} color={Colors.muted} />
        </Pressable>
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryLabel}>{Copy.currentProfile}</Text>
        <Text style={styles.summaryValue}>{`${ageRange(state.age)} · ${state.name}`}</Text>
        <Text style={styles.summaryPlan}>{Copy.learningPlanSummary(state.days.length, state.minutes)}</Text>
      </View>

      {MENU.map((item) => (
        <Pressable key={item.key} style={styles.menuItem} onPress={() => router.push(item.route)}>
          <Icon name={item.icon} size={20} color={Colors.primary} />
          <Text style={styles.menuLabel}>{item.label}</Text>
          <Icon name="chevronRight" size={18} color={Colors.muted} />
        </Pressable>
      ))}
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  childChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 18,
    paddingVertical: 7,
    paddingHorizontal: 10,
    gap: 6,
  },
  childText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.text,
  },
  summary: {
    backgroundColor: Colors.surface,
    borderRadius: 22,
    padding: 18,
    marginBottom: 20,
    gap: 6,
  },
  summaryLabel: {
    fontSize: 12,
    color: Colors.muted,
  },
  summaryValue: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
  summaryPlan: {
    fontSize: 13,
    color: Colors.muted,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  menuLabel: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
    color: Colors.text,
  },
});
