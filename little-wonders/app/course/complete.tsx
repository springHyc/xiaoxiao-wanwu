import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { courseOnDate } from '@/store/model';
import { dateLabel, nextStudy } from '@/utils/date';
import { useLesson } from '@/utils/useLesson';

const SEED_DISCOVERIES = [
  '听懂了种子怎样旅行',
  '帮蒲公英找到了风朋友',
  '亲手给绿豆安了一个新家',
];

export default function CompleteScreen() {
  const { state, activeChild } = useApp();
  const { course, params } = useLesson();
  const done = state.progress[params.date]?.[course.id] ?? [];
  const nextDate = nextStudy(params.date, state);
  const nextCourse = nextDate ? courseOnDate(state, nextDate) : null;
  const discoveries = course.id === 'seed'
    ? SEED_DISCOVERIES
    : ['看过了今天的故事', '认真想过一个问题', '和家长一起动手探索'];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>今日探索完成</Text>
      <Text style={styles.title}>{activeChild ? state.name + '，今天的你好棒！' : '今天的你好棒！'}</Text>
      <Text style={styles.subtitle}>不是为了打卡，是又认识了世界一点点</Text>
      <View style={styles.hero}>
        <Icon name="sprout" size={50} color={Colors.primary} />
        <Text style={styles.heroTitle}>{course.id === 'seed' ? '种子的旅行家' : course.title}</Text>
        <Text style={styles.heroText}>今天的新发现，已收进成长手册。</Text>
      </View>
      <View style={styles.stats}>
        <View style={styles.stat}><Text style={styles.statValue}>{done.length} / 3</Text><Text style={styles.statLabel}>小任务完成</Text></View>
        <View style={styles.stat}><Text style={styles.statValue}>{course.duration} 分钟</Text><Text style={styles.statLabel}>计划学习</Text></View>
      </View>
      <Text style={styles.sectionTitle}>今天的好奇心足迹</Text>
      {discoveries.map((item, index) => (
        <View key={item} style={styles.discovery}>
          <Icon name={done.includes(index + 1) ? 'check' : 'play'} size={17} color={Colors.primary} />
          <Text style={styles.discoveryText}>{item}</Text>
        </View>
      ))}
      {nextDate && <View style={styles.nextCard}>
        <Text style={styles.nextLabel}>下一次 · {dateLabel(nextDate)}</Text>
        <Text style={styles.nextTitle}>{nextCourse?.title ?? Copy.noCourseForDay}</Text>
        <Text style={styles.nextDetail}>今天就到这里，去玩一会儿吧。</Text>
      </View>}
      <View style={styles.actions}>
        <Button title="收好发现，回到今天" onPress={() => router.dismissTo('/')} />
        <Button title="和家长看看成长手册" variant="secondary" onPress={() => router.push('/parent/progress')} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 22, paddingTop: 40, paddingBottom: 48 },
  eyebrow: { color: Colors.primary, fontSize: 12, fontWeight: '600', marginBottom: 7 },
  title: { color: Colors.text, fontSize: 27, fontWeight: '700', marginBottom: 6 },
  subtitle: { color: Colors.muted, fontSize: 13, marginBottom: 20 },
  hero: { backgroundColor: Colors.mint, borderRadius: 18, padding: 20, gap: 9, marginBottom: 12 },
  heroTitle: { color: Colors.text, fontSize: 25, fontWeight: '700' },
  heroText: { color: Colors.primary, fontSize: 12 },
  stats: { flexDirection: 'row', gap: 12, marginBottom: 20 },
  stat: { flex: 1, backgroundColor: Colors.surface, borderRadius: 14, padding: 16, gap: 5 },
  statValue: { color: Colors.text, fontSize: 24, fontWeight: '700' },
  statLabel: { color: Colors.muted, fontSize: 12 },
  sectionTitle: { color: Colors.text, fontSize: 18, fontWeight: '700', marginBottom: 11 },
  discovery: { flexDirection: 'row', alignItems: 'center', gap: 9, marginBottom: 9 },
  discoveryText: { color: Colors.text, fontSize: 14 },
  nextCard: { backgroundColor: Colors.surface, borderRadius: 15, padding: 17, gap: 7, marginTop: 14, marginBottom: 14 },
  nextLabel: { color: Colors.primary, fontSize: 12, fontWeight: '600' },
  nextTitle: { color: Colors.text, fontSize: 19, fontWeight: '700' },
  nextDetail: { color: Colors.muted, fontSize: 13 },
  actions: { gap: 10 },
});
