import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { COURSES } from '@/data/courses';
import { useApp } from '@/store/AppContext';

export default function FavoritesScreen() {
  const { state } = useApp();
  const favorites = state.favorite ? COURSES.slice(0, 2) : [];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.favorites}</Text>
      {favorites.length === 0 && <Text style={styles.empty}>{Copy.favoritesEmpty}</Text>}
      {favorites.map((course) => (
        <Pressable
          key={course.id}
          style={[styles.card, { backgroundColor: course.color }]}
          onPress={() => router.push({ pathname: '/course/detail', params: { id: course.id } })}>
          <Text style={styles.category}>{course.category}</Text>
          <Text style={styles.courseTitle}>{course.title}</Text>
        </Pressable>
      ))}
      <Button title={Copy.joinPlan} variant="secondary" onPress={() => router.push('/course/schedule')} />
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
    marginBottom: 16,
  },
  empty: {
    fontSize: 14,
    color: Colors.muted,
    marginBottom: 20,
  },
  card: {
    borderRadius: 18,
    padding: 18,
    marginBottom: 12,
  },
  category: {
    fontSize: 12,
    color: Colors.primary,
    marginBottom: 6,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: Colors.text,
  },
});
