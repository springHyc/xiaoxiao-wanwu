import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { getCourse } from '@/data/courses';
import { useApp } from '@/store/AppContext';
import { ageRange } from '@/utils/date';

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, saveState } = useApp();
  const course = getCourse(id || 'seed');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Pressable style={styles.backButton} onPress={() => router.back()}>
        <Icon name="chevronLeft" size={24} color={Colors.text} />
        <Text style={styles.backText}>{Copy.discover}</Text>
      </Pressable>

      <View style={[styles.hero, { backgroundColor: course.color }]}>
        <Text style={styles.category}>{course.category}</Text>
        <Text style={styles.title}>{course.title}</Text>
        <Text style={styles.subtitle}>{course.subtitle}</Text>
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.metaText}>{Copy.courseDurationLabel(course.duration)}</Text>
        <Text style={styles.metaText}>{ageRange(state.age)}</Text>
      </View>

      <View style={styles.actions}>
        <Button
          title={Copy.startExploring}
          onPress={() => router.push('/course/story')}
          icon={<Icon name="play" size={18} color={Colors.surface} />}
        />
        <Button
          title={state.favorite ? Copy.courseAddedTitle : Copy.addToFavorites}
          variant="secondary"
          onPress={() => saveState({ favorite: !state.favorite })}
          icon={<Icon name="heart" size={18} color={Colors.primary} />}
        />
        <Button
          title={Copy.scheduleCourseTitle}
          variant="secondary"
          onPress={() => router.push('/course/schedule')}
        />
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
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 4,
  },
  backText: {
    fontSize: 14,
    color: Colors.text,
  },
  hero: {
    borderRadius: 22,
    padding: 24,
    marginBottom: 18,
    minHeight: 220,
    justifyContent: 'flex-end',
  },
  category: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
    marginBottom: 8,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.muted,
  },
  metaRow: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 22,
  },
  metaText: {
    fontSize: 13,
    color: Colors.muted,
  },
  actions: {
    gap: 12,
  },
});
