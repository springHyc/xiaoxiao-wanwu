import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { getCourse } from '@/data/courses';
import { useApp } from '@/store/AppContext';

export default function FavoriteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { state } = useApp();
  const course = getCourse(id || 'seed');

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.courseAddedTitle}</Text>
      <View style={[styles.card, { backgroundColor: course.color }]}>
        <Text style={styles.category}>{course.category}</Text>
        <Text style={styles.courseTitle}>{course.title}</Text>
      </View>
      <Button title={Copy.joinPlan} onPress={() => router.push('/course/schedule')} />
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
  card: {
    borderRadius: 22,
    padding: 24,
    marginBottom: 20,
  },
  category: {
    fontSize: 12,
    color: Colors.primary,
    marginBottom: 8,
  },
  courseTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
  },
});
