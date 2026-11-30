import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useLesson } from '@/utils/useLesson';

export default function PracticePrepScreen() {
  const { course, params } = useLesson();
  const [ready, setReady] = useState<Record<string, boolean>>({});

  const readyCount = course.materials.filter((m) => ready[m]).length;
  const allReady = readyCount === course.materials.length;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.subtitle}>{course.materials.length
        ? '和家长一起准备材料，备好一项就点一下勾选框。'
        : '这个活动可以直接开始。'}</Text>

      {course.materials.length > 0 && (
        <View style={styles.materialHeader}>
          <Text style={styles.materialHeading}>需要的材料</Text>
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

      <View style={styles.actions}>
        <Button
          title={course.materials.length
            ? (allReady ? Copy.materialReady : `还需勾选 ${course.materials.length - readyCount} 项材料`)
            : '开始活动'}
          onPress={() => router.push({ pathname: '/course/practice', params })}
          disabled={!allReady}
        />
        {course.materials.length > 0 && (
          <Button title={Copy.noMaterial} variant="ghost"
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
    padding: 22,
    paddingBottom: 120,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 22,
  },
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
});
