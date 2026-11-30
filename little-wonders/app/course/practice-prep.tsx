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

  const allReady = course.materials.every((m) => ready[m]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.subtitle}>{course.materials.length ? '和家长一起准备材料。' : '这个活动可以直接开始。'}</Text>

      {course.materials.map((m) => (
        <Pressable
          key={m}
          style={[styles.materialItem, ready[m] && styles.materialReady]}
          onPress={() => setReady((r) => ({ ...r, [m]: !r[m] }))}>
          <Text style={[styles.materialText, ready[m] && styles.materialTextReady]}>{m}</Text>
        </Pressable>
      ))}

      <View style={styles.actions}>
        <Button
          title={course.materials.length ? Copy.materialReady : '开始活动'}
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
  materialItem: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  materialReady: {
    borderColor: Colors.primary,
    backgroundColor: Colors.mint,
  },
  materialText: {
    fontSize: 16,
    color: Colors.text,
  },
  materialTextReady: {
    fontWeight: '600',
    color: Colors.primary,
  },
  actions: {
    gap: 12,
    marginTop: 10,
  },
});
