import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { taskImage } from '@/data/courseImages';
import { useLesson } from '@/utils/useLesson';

export default function PracticePrepScreen() {
  const { course, params } = useLesson();
  const [ready, setReady] = useState<Record<string, boolean>>({});

  const readyCount = course.materials.filter((m) => ready[m]).length;
  const allReady = readyCount === course.materials.length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.eyebrow}>任务 3 / 3</Text>
      <Text style={styles.title}>{course.id === 'seed' ? '种下一个小小的期待' : course.title}</Text>
      <Text style={styles.subtitle}>{course.id === 'seed' ? '我的发芽实验 · 亲子准备约4分钟' : course.subtitle}</Text>
      {taskImage(course.id, 'practice') && <Image source={taskImage(course.id, 'practice')}
        style={styles.taskImage} resizeMode="cover" accessibilityLabel={`${course.title}亲子活动插画`} />}
      <View style={styles.hero}>
        <Icon name="sprout" size={30} color={Colors.primary} />
        <Text style={styles.heroTitle}>请邀请一位大人陪你一起完成。</Text>
        <Text style={styles.heroText}>{course.id === 'seed'
          ? '今天先种下，之后的学习日再来看看变化。'
          : '一起动手试一试，看看会发现什么。'}</Text>
      </View>

      {course.materials.length > 0 && (
        <View style={styles.materialHeader}>
          <Text style={styles.materialHeading}>准备好这些小材料</Text>
          <Text style={styles.materialProgress}>已准备 {readyCount} / {course.materials.length}</Text>
        </View>
      )}

      {course.materials.map((m) => (
        <Pressable
          key={m}
          accessibilityRole="checkbox"
          accessibilityState={{ checked: !!ready[m] }}
          accessibilityLabel={m}
          accessibilityHint="双击切换材料准备状态"
          style={({ pressed }) => [styles.materialItem, ready[m] && styles.materialReady,
            pressed && styles.materialPressed]}
          onPress={() => setReady((r) => ({ ...r, [m]: !r[m] }))}>
          <View style={[styles.checkbox, ready[m] && styles.checkboxReady]}>
            {ready[m] && <Text style={styles.checkmark}>✓</Text>}
          </View>
          <Text style={[styles.materialText, ready[m] && styles.materialTextReady]}>{m}</Text>
          <Text style={[styles.materialStatus, ready[m] && styles.materialStatusReady]}>
            {ready[m] ? '已准备' : '待勾选'}
          </Text>
        </Pressable>
      ))}

      {course.id === 'seed' && <Text style={styles.safety}>安全提醒：种子不是零食，不要放入口鼻。操作后洗手；有发霉现象请让大人处理。</Text>}
      <View style={styles.actions}>
        <Button
          title={course.materials.length
            ? (allReady ? '材料齐了，开始实验' : `还需勾选 ${course.materials.length - readyCount} 项材料`)
            : '开始活动'}
          onPress={() => router.push({ pathname: '/course/practice', params })}
          disabled={!allReady}
        />
        {course.materials.length > 0 && (
          <Button title="暂时没材料，改天再做" variant="secondary"
            onPress={() => router.push({ pathname: '/course/schedule', params })} />
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 6,
    paddingBottom: 48,
  },
  eyebrow: { color: Colors.primary, fontSize: 12, fontWeight: '600', marginBottom: 7 },
  title: {
    fontSize: 27,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 18,
  },
  taskImage: { width: '100%', height: 185, borderRadius: 16, marginBottom: 18 },
  hero: { backgroundColor: Colors.mint, borderRadius: 16, padding: 20, gap: 11, marginBottom: 22 },
  heroTitle: { color: Colors.text, fontSize: 22, lineHeight: 30, fontWeight: '700' },
  heroText: { color: Colors.muted, fontSize: 13, lineHeight: 20 },
  materialHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  materialHeading: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  materialProgress: {
    fontSize: 13,
    fontWeight: '600',
    color: Colors.primary,
  },
  materialItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  materialPressed: {
    opacity: 0.8,
  },
  materialReady: {
    borderColor: Colors.primary,
    backgroundColor: Colors.mint,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: Colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxReady: {
    backgroundColor: Colors.primary,
  },
  checkmark: {
    color: Colors.surface,
    fontSize: 20,
    fontWeight: '700',
    lineHeight: 24,
  },
  materialText: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
  },
  materialTextReady: {
    fontWeight: '600',
    color: Colors.primary,
  },
  materialStatus: {
    fontSize: 12,
    color: Colors.muted,
  },
  materialStatusReady: {
    fontWeight: '600',
    color: Colors.primary,
  },
  actions: {
    gap: 12,
    marginTop: 10,
  },
  safety: { color: '#A85B34', fontSize: 12, lineHeight: 19, marginTop: 12 },
});
