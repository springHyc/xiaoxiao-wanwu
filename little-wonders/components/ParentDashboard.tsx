import { Href, router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView, Text } from '@/components/Themed';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { addDays, ageRange, formatChildAge, localDate } from '@/utils/date';

const MENU: { label: string; icon: string; route: Href }[] = [
  { label: Copy.planTitle, icon: 'calendar', route: '/plan/settings' },
  { label: Copy.growthManual, icon: 'book', route: '/parent/progress' },
  { label: Copy.favorites, icon: 'heart', route: '/parent/favorites' },
  { label: Copy.reminder, icon: 'bell', route: '/parent/settings' },
  { label: Copy.myRecords, icon: 'leaf', route: '/parent/records' },
];

export function ParentDashboard() {
  const { state, activeChild, today } = useApp();
  const weekday = (localDate(today).getDay() + 6) % 7;
  const weekStart = addDays(today, -weekday);
  const weekProgress = Object.entries(state.progress).filter(([date]) => date >= weekStart && date <= today);
  const exploredDays = weekProgress.filter(([, lessons]) =>
    Object.values(lessons).some((tasks) => tasks.length > 0)).length;
  const taskCount = weekProgress.reduce((sum, [, lessons]) =>
    sum + Object.values(lessons).reduce((count, tasks) => count + tasks.length, 0), 0);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.intro}>
        <View style={styles.introTop}>
          <Text style={styles.eyebrow}>{Copy.parentSpace}</Text>
          <Pressable onPress={() => router.push('/parent/settings')} accessibilityRole="button">
            <Text style={styles.eyebrow}>{Copy.settings}</Text>
          </Pressable>
        </View>
        <Text style={styles.title}>{Copy.parentTitle}</Text>
        <Text style={styles.subtitle}>{Copy.parentSubtitle}</Text>
      </View>

      <Pressable style={styles.profile} onPress={() => router.push('/parent/children')} accessibilityRole="button">
        <Icon name="sprout" size={42} color={Colors.primary} />
        <View style={styles.profileBody}>
          <Text style={styles.profileName}>{activeChild ? Copy.childAge(state.name, formatChildAge(state.birthday, state.age)) : Copy.addChild}</Text>
          <Text style={styles.profileMeta}>{activeChild ? ageRange(state.age) + ' · ' + Copy.currentProfile : Copy.childProfile}</Text>
        </View>
        <Icon name="chevronRight" size={20} color={Colors.primary} />
      </Pressable>
      <View style={styles.profileActions}>
        <Pressable style={styles.softButton} onPress={() => router.push('/parent/children')} accessibilityRole="button">
          <Text style={styles.softButtonText}>{Copy.switchChild}</Text>
        </Pressable>
        <Pressable style={styles.softButton} onPress={() => router.push('/create')} accessibilityRole="button">
          <Text style={styles.softButtonText}>{Copy.addChild}</Text>
        </Pressable>
      </View>

      {activeChild && <View style={styles.week}>
        <Text style={styles.sectionTitle}>{Copy.parentFootprints}</Text>
        <View style={styles.stats}>
          <View style={styles.stat}><Text style={styles.statValue}>{exploredDays} 天</Text><Text style={styles.statLabel}>{Copy.parentExplored}</Text></View>
          <View style={styles.stat}><Text style={styles.statValue}>{taskCount} 个</Text><Text style={styles.statLabel}>{Copy.parentTasks}</Text></View>
          <View style={styles.stat}><Text style={styles.statValue}>{exploredDays * state.minutes} 分</Text><Text style={styles.statLabel}>{Copy.parentPlannedMinutes}</Text></View>
        </View>
      </View>}

      <View style={styles.menu}>
        {MENU.filter((item) => activeChild || item.route === '/parent/settings').map((item) => (
          <Pressable key={item.label} style={styles.menuRow} onPress={() => router.push(item.route)} accessibilityRole="button">
            <Icon name={item.icon} size={20} color={Colors.primary} />
            <Text style={styles.menuText}>{item.label}</Text>
            <Icon name="chevronRight" size={16} color={Colors.primary} />
          </Pressable>
        ))}
      </View>
      <View style={styles.tip}>
        <Text style={styles.tipLabel}>{Copy.parentTipTitle}</Text>
        <Text style={styles.tipText}>{Copy.parentTip}</Text>
        <Text style={styles.tipDetail}>{Copy.parentTipDetail}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 22, paddingTop: 6, paddingBottom: 104 },
  intro: { gap: 6, marginBottom: 20 },
  introTop: { flexDirection: 'row', justifyContent: 'space-between' },
  eyebrow: { color: Colors.primary, fontSize: 12, fontWeight: '600' },
  title: { color: Colors.text, fontSize: 27, fontWeight: '700' },
  subtitle: { color: Colors.muted, fontSize: 13 },
  profile: { flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: Colors.mint, borderRadius: 20, padding: 18, marginBottom: 12 },
  profileBody: { flex: 1, gap: 5 },
  profileName: { color: Colors.text, fontSize: 20, fontWeight: '700' },
  profileMeta: { color: Colors.muted, fontSize: 12 },
  profileActions: { flexDirection: 'row', gap: 12, marginBottom: 22 },
  softButton: { flex: 1, height: 52, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.mint, borderRadius: 15 },
  softButtonText: { color: Colors.primary, fontSize: 13, fontWeight: '600' },
  week: { gap: 14, marginBottom: 16 },
  sectionTitle: { color: Colors.text, fontSize: 18, fontWeight: '700' },
  stats: { flexDirection: 'row', gap: 10 },
  stat: { flex: 1, backgroundColor: Colors.surface, borderRadius: 14, padding: 12, gap: 5 },
  statValue: { color: Colors.text, fontSize: 21, fontWeight: '700' },
  statLabel: { color: Colors.muted, fontSize: 11 },
  menu: { marginBottom: 18 },
  menuRow: { minHeight: 50, flexDirection: 'row', alignItems: 'center', gap: 13, borderBottomWidth: 1, borderBottomColor: Colors.border },
  menuText: { flex: 1, color: Colors.text, fontSize: 14, fontWeight: '500' },
  tip: { backgroundColor: Colors.mint, borderRadius: 16, padding: 17, gap: 7 },
  tipLabel: { color: Colors.primary, fontSize: 13, fontWeight: '600' },
  tipText: { color: Colors.text, fontSize: 17, fontWeight: '600' },
  tipDetail: { color: Colors.muted, fontSize: 12 },
});
