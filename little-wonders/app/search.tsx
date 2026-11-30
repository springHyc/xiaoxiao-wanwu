import { router, useLocalSearchParams } from 'expo-router';
import { useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { COURSES } from '@/data/courses';
import { courseImage } from '@/data/courseImages';

const TAGS = Copy.searchTags;

export default function SearchScreen() {
  const { q } = useLocalSearchParams<{ q?: string }>();
  const [query, setQuery] = useState(q ?? '');
  const results = useMemo(() => {
    const term = query.trim().toLocaleLowerCase();
    if (!term) return COURSES;
    return COURSES.filter((course) => [course.title, course.subtitle, course.category, ...course.tags]
      .some((label) => label.toLocaleLowerCase().includes(term)));
  }, [query]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <View style={styles.searchBar}>
        <Icon name="search" size={18} color={Colors.muted} />
        <TextInput
          style={styles.input}
          placeholder={Copy.searchPlaceholder}
          value={query}
          onChangeText={setQuery}
          autoFocus
        />
        <Pressable onPress={() => setQuery('')}>
          <Icon name="x" size={18} color={Colors.muted} />
        </Pressable>
      </View>

      <View style={styles.tagsRow}>
        {TAGS.map((tag) => (
          <Pressable key={tag} style={styles.tag} onPress={() => setQuery(tag)}>
            <Text style={styles.tagText}>{tag}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.resultText}>{Copy.searchResultCount(results.length)}</Text>

      {results.map((course) => (
        <Pressable
          key={course.id}
          style={[styles.card, { backgroundColor: course.color }]}
          onPress={() => router.push({ pathname: '/course/detail', params: { id: course.id } })}>
          {courseImage(course.id) && <Image source={courseImage(course.id)} style={styles.cardImage} resizeMode="cover" />}
          <View style={styles.cardBody}>
            <Text style={styles.category}>{course.category}</Text>
            <Text style={styles.courseTitle}>{course.title}</Text>
          </View>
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
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 4,
    gap: 10,
    marginBottom: 14,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: Colors.text,
    paddingVertical: 10,
  },
  tagsRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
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
  resultText: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 14,
  },
  card: {
    borderRadius: 18,
    padding: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    overflow: 'hidden',
  },
  cardImage: {
    width: 64,
    height: 64,
    borderRadius: 14,
  },
  cardBody: {
    flex: 1,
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
