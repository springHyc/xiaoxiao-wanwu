import { router, useLocalSearchParams } from 'expo-router';
import { Image, Linking, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { getCourse } from '@/data/courses';
import { courseImage } from '@/data/courseImages';
import { useApp } from '@/store/AppContext';

export default function CourseDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state, today, activeChild, toggleFavorite } = useApp();
  const course = getCourse(id || 'seed');
  const params = { id: course.id, date: today };
  const favorite = state.favorites.includes(course.id);
  const image = courseImage(course.id);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {image && <Image source={image} style={styles.cover} resizeMode="cover" />}
      <View style={[styles.hero, { backgroundColor: course.color }]}>
        <Text style={styles.category}>{course.category}</Text>
        <Text style={styles.title}>{course.title}</Text>
        <Text style={styles.subtitle}>{course.subtitle}</Text>
      </View>

      <View style={styles.metaRow}>
        <Text style={styles.metaText}>{Copy.courseDurationLabel(course.duration)}</Text>
        <Text style={styles.metaText}>{course.ageMin}–{course.ageMax}岁</Text>
      </View>

      <View style={styles.actions}>
        <Button
          title={Copy.startExploring}
          onPress={() => router.push({ pathname: '/course/story', params })}
          icon={<Icon name="play" size={18} color={Colors.surface} />}
        />
        {activeChild && (
          <>
            <Button
              title={favorite ? '取消收藏' : Copy.addToFavorites}
              variant="secondary"
              onPress={() => toggleFavorite(course.id)}
              icon={<Icon name="heart" size={18} color={Colors.primary} />}
            />
            <Button title={Copy.scheduleCourseTitle} variant="secondary"
              onPress={() => router.push({ pathname: '/course/schedule', params })} />
          </>
        )}
        {course.source && (
          <Button title={course.source.name} variant="ghost"
            onPress={() => { if (course.source) void Linking.openURL(course.source.url); }} />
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
  cover: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 22,
    marginBottom: 18,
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
