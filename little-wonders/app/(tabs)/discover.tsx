import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { COURSES, getRecommendedCourses } from '@/data/courses';
import { courseImage } from '@/data/courseImages';
import { useApp } from '@/store/AppContext';
import { ageRange, ageStageLabel } from '@/utils/date';

const TAGS = Copy.searchTags;

export default function DiscoverScreen() {
  const { state, activeChild } = useApp();
  const recommended = activeChild ? getRecommendedCourses(state.age) : COURSES;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.brand}>{Copy.appName}</Text>
        {activeChild && (
          <View style={styles.ageChip}>
            <Text style={styles.ageText}>{`${ageRange(state.age)} · ${ageStageLabel(state.age)}`}</Text>
          </View>
        )}
      </View>

      <Pressable style={styles.searchBar} onPress={() => router.push('/search')}>
        <Icon name="search" size={18} color={Colors.muted} />
        <Text style={styles.searchPlaceholder}>{Copy.searchPlaceholder}</Text>
      </Pressable>

      <View style={styles.tagsRow}>
        {TAGS.map((tag) => (
          <Pressable key={tag} style={styles.tag} onPress={() => router.push({ pathname: '/search', params: { q: tag } })}>
            <Text style={styles.tagText}>{tag}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.sectionTitle}>{activeChild ? '适龄推荐' : '全部主题'}</Text>
      {activeChild && <Text style={styles.sectionSubtitle}>{Copy.discoverSubtitle(state.name, ageRange(state.age))}</Text>}

      {recommended.map((course) => (
        <Pressable
          key={course.id}
          style={[styles.courseCard, { backgroundColor: course.color }]}
          onPress={() => router.push({ pathname: '/course/detail', params: { id: course.id } })}>
          {courseImage(course.id) && <Image source={courseImage(course.id)} style={styles.courseImage} resizeMode="cover" />}
          <View style={styles.courseMeta}>
            <Text style={styles.courseCategory}>{course.category}</Text>
            <Text style={styles.courseDuration}>{Copy.courseDurationLabel(course.duration)}</Text>
          </View>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <Text style={styles.courseSubtitle}>{course.subtitle}</Text>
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
    marginBottom: 18,
  },
  brand: {
    fontSize: 21,
    fontWeight: '700',
    color: Colors.text,
  },
  ageChip: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    paddingVertical: 6,
    paddingHorizontal: 12,
  },
  ageText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.text,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
    marginBottom: 12,
  },
  searchPlaceholder: {
    fontSize: 14,
    color: Colors.muted,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 22,
  },
  tag: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  tagText: {
    fontSize: 12,
    color: Colors.text,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  sectionSubtitle: {
    fontSize: 12,
    color: Colors.muted,
    marginBottom: 16,
  },
  courseCard: {
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    overflow: 'hidden',
  },
  courseImage: {
    width: '100%',
    height: 120,
    borderRadius: 14,
    marginBottom: 12,
  },
  courseMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  courseCategory: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primary,
  },
  courseDuration: {
    fontSize: 11,
    color: Colors.muted,
  },
  courseTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 4,
  },
  courseSubtitle: {
    fontSize: 13,
    color: Colors.muted,
  },
});
