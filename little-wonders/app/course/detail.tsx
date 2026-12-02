import { router, useLocalSearchParams } from 'expo-router';
import { Image, Linking, Pressable, StyleSheet, View } from 'react-native';
import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { getCourse } from '@/data/courses';
import { courseImage, taskImage } from '@/data/courseImages';
import { useApp } from '@/store/AppContext';

const SEED_OUTCOMES = [
  '认识风和动物怎样帮助种子旅行',
  '知道发芽需要水、空气和适宜温度',
  '尝试观察、比较和记录变化',
];
const TASKS = [
  { label: '01 看一看', detail: '听听故事', kind: 'story' },
  { label: '02 想一想', detail: '回答小问题', kind: 'quiz' },
  { label: '03 做一做', detail: '动手探索', kind: 'practice' },
] as const;

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, today, activeChild, toggleFavorite } = useApp();
  const course = getCourse(id || 'seed');
  const params = { id: course.id, date: today };
  const favorite = state.favorites.includes(course.id);
  const outcomes = course.id === 'seed'
    ? SEED_OUTCOMES
    : course.story.slice(0, 3).map((paragraph) => paragraph.split(/[。！？]/)[0]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.topRow}>
        <Text style={styles.eyebrow}>{course.category}</Text>
        {activeChild && <Pressable onPress={() => toggleFavorite(course.id)} accessibilityRole="button">
          <Icon name="heart" color={Colors.primary} size={20} />
          <Text style={styles.favorite}>{favorite ? '已收藏' : '收藏'}</Text>
        </Pressable>}
      </View>
      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.meta}>{course.category} · 适合 {course.ageMin}–{course.ageMax} 岁 · 约 {course.duration} 分钟</Text>
      {courseImage(course.id) && <Image source={courseImage(course.id)} style={styles.cover} resizeMode="cover" />}
      <Text style={styles.question}>{course.id === 'seed' ? '种子没有脚，怎么去远方？' : course.subtitle}</Text>
      <Text style={styles.description}>{course.id === 'seed'
        ? '跟着蒲公英和苍耳，认识植物传播种子的方式，再亲手种下一颗绿豆。'
        : course.story[0]}</Text>
      <Text style={styles.sectionTitle}>这次会发现什么</Text>
      {outcomes.map((outcome) => <View key={outcome} style={styles.outcome}>
        <Icon name="check" size={15} color={Colors.primary} />
        <Text style={styles.outcomeText}>{outcome}</Text>
      </View>)}
      <View style={styles.taskList}>{TASKS.map((task) => (
        <View key={task.label} style={styles.taskRow}>
          {taskImage(course.id, task.kind) && <Image source={taskImage(course.id, task.kind)}
            style={styles.taskThumb} resizeMode="cover" accessibilityLabel={`${course.title}${task.label}插画`} />}
          <Text style={styles.taskText}>{task.label} · {task.detail}</Text>
          <Icon name="chevronRight" size={16} color={Colors.primary} />
        </View>
      ))}</View>
      {course.materials.length > 0 && <Text style={styles.materials}>亲子准备：{course.materials.join('、')}。</Text>}
      <View style={styles.actions}>
        <Button title={Copy.startExploring} onPress={() => router.push({ pathname: '/course/story', params })} />
        {activeChild && <Button title={Copy.scheduleCourseTitle} variant="secondary"
          onPress={() => router.push({ pathname: '/course/schedule', params })} />}
        {course.source && <Button title={course.source.name} variant="ghost"
          onPress={() => { if (course.source) void Linking.openURL(course.source.url); }} />}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 22, paddingTop: 6, paddingBottom: 48 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 },
  eyebrow: { color: Colors.primary, fontSize: 12, fontWeight: '600' },
  favorite: { color: Colors.primary, fontSize: 11, textAlign: 'center' },
  title: { color: Colors.text, fontSize: 27, fontWeight: '700', marginBottom: 6 },
  meta: { color: Colors.muted, fontSize: 12, marginBottom: 16 },
  cover: { width: '100%', height: 174, borderRadius: 16, marginBottom: 18 },
  question: { color: Colors.text, fontSize: 22, fontWeight: '700', marginBottom: 8 },
  description: { color: Colors.muted, fontSize: 14, lineHeight: 22, marginBottom: 20 },
  sectionTitle: { color: Colors.text, fontSize: 17, fontWeight: '700', marginBottom: 10 },
  outcome: { flexDirection: 'row', alignItems: 'flex-start', gap: 8, marginBottom: 7 },
  outcomeText: { flex: 1, color: Colors.text, fontSize: 13, lineHeight: 20 },
  taskList: { marginTop: 12 },
  taskRow: { minHeight: 50, flexDirection: 'row', alignItems: 'center', gap: 10, borderBottomWidth: 1, borderBottomColor: Colors.border },
  taskThumb: { width: 64, height: 48, borderRadius: 9 },
  taskText: { flex: 1, color: Colors.text, fontSize: 13, fontWeight: '500' },
  materials: { color: Colors.muted, fontSize: 12, marginTop: 15, marginBottom: 16 },
  actions: { gap: 10 },
});
