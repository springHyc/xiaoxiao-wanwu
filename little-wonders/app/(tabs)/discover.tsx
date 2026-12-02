import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, View } from 'react-native';
import { ScrollView, Text } from '@/components/Themed';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { COURSES, type Course } from '@/data/courses';
import { courseImage } from '@/data/courseImages';
import { useApp } from '@/store/AppContext';
import { ageRange } from '@/utils/date';

const AGE_GROUPS = [{ label: '3–5岁', age: 4 }, { label: '6–8岁', age: 7 }, { label: '9–12岁', age: 10 }];
const CATEGORIES = [Copy.categoryAll, Copy.categoryNature, Copy.categoryHuman];

function matchesCategory(course: Course, category: string) {
  if (category === Copy.categoryAll) return true;
  const nature = /自然|生命|宇宙|工程|科学|天文|地理/.test(course.category);
  const human = /人文|历史|社会|情感|语言|艺术|文学|文化|汉字/.test(course.category);
  return category === Copy.categoryNature ? nature : human;
}

export default function DiscoverScreen() {
  const { state, activeChild } = useApp();
  const [ageFilter, setAgeFilter] = useState<number | null>(null);
  const [ageOpen, setAgeOpen] = useState(false);
  const [category, setCategory] = useState(Copy.categoryAll);
  const age = ageFilter ?? state.age;
  const recommended = COURSES.filter((course) =>
    course.ageMin <= age && course.ageMax >= age && matchesCategory(course, category));
  const featured = recommended.find((course) => course.id === 'seed') ?? recommended[0];
  const questions = recommended.filter((course) => course.id !== featured?.id).slice(0, 3);
  const openCourse = (id: string) => router.push({ pathname: '/course/detail', params: { id } });

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.intro}>
        <Text style={styles.eyebrow}>{activeChild ? Copy.discoverSubtitle(state.name, ageRange(age)) : Copy.categoryAll + ' · ' + ageRange(age)}</Text>
        <Text style={styles.title}>{Copy.discoverTitle}</Text>
        <Text style={styles.subtitle}>{Copy.discoverIntro}</Text>
      </View>
      <Pressable style={styles.searchBar} onPress={() => router.push('/search')} accessibilityRole="button">
        <Icon name="search" size={19} color={Colors.primary} />
        <Text style={styles.searchPlaceholder}>{Copy.discoverSearchHint}</Text>
      </Pressable>
      <View style={styles.filters}>
        <Pressable style={styles.filter} onPress={() => setAgeOpen(!ageOpen)} accessibilityRole="button">
          <Text style={styles.filterText}>{ageRange(age)} ▾</Text>
        </Pressable>
        {CATEGORIES.map((item) => (
          <Pressable key={item} style={[styles.filter, category === item && styles.selectedFilter]}
            onPress={() => setCategory(item)} accessibilityRole="button">
            <Text style={[styles.filterText, category === item && styles.selectedText]}>{item}</Text>
          </Pressable>
        ))}
      </View>
      {ageOpen && <View style={styles.ageChoices}>{AGE_GROUPS.map((item) => (
        <Pressable key={item.label} style={[styles.ageChoice, ageRange(age) === item.label && styles.selectedFilter]}
          onPress={() => { setAgeFilter(item.age); setAgeOpen(false); }} accessibilityRole="button">
          <Text style={[styles.filterText, ageRange(age) === item.label && styles.selectedText]}>{item.label}</Text>
        </Pressable>
      ))}</View>}
      {featured && <Pressable style={styles.featuredCard} onPress={() => openCourse(featured.id)} accessibilityRole="button">
        {courseImage(featured.id) && <Image source={courseImage(featured.id)} style={styles.featuredImage} resizeMode="cover" />}
        <View style={styles.featuredContent}>
          <Text style={styles.featuredLabel}>{Copy.discoverFeatured}</Text>
          <Text style={styles.featuredTitle}>{featured.title}</Text>
          <Text style={styles.featuredMeta}>{featured.category} · 3个任务 · {featured.duration}分钟</Text>
        </View>
      </Pressable>}
      <Text style={styles.sectionTitle}>{Copy.discoverQuestions}</Text>
      {questions.map((course, index) => (
        <Pressable key={course.id} style={styles.courseRow} onPress={() => openCourse(course.id)} accessibilityRole="button">
          <Icon name={index === 0 ? 'orbit' : index === 1 ? 'landmark' : 'heart'} size={25} color={Colors.primary} />
          <View style={styles.courseBody}>
            <Text style={styles.courseTitle}>{course.title}</Text>
            <Text style={styles.courseMeta}>{course.category} · {ageRange(age)} · {course.duration}分钟</Text>
          </View>
          <Icon name="chevronRight" size={16} color={Colors.primary} />
        </Pressable>
      ))}
      <Pressable onPress={() => router.push('/search')} accessibilityRole="button">
        <Text style={styles.moreHint}>{Copy.discoverFilterHint}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { paddingHorizontal: 22, paddingTop: 6, paddingBottom: 104 },
  intro: { gap: 6, marginBottom: 18 },
  eyebrow: { color: Colors.primary, fontSize: 12, fontWeight: '600' },
  title: { color: Colors.text, fontSize: 27, fontWeight: '700' },
  subtitle: { color: Colors.muted, fontSize: 13 },
  searchBar: { minHeight: 42, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 14, backgroundColor: Colors.surface, borderRadius: 14, marginBottom: 12 },
  searchPlaceholder: { color: Colors.muted, fontSize: 12 },
  filters: { flexDirection: 'row', gap: 8, marginBottom: 16 },
  filter: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: Colors.surface, borderRadius: 12, minHeight: 30 },
  filterText: { color: Colors.text, fontSize: 11, fontWeight: '500' },
  selectedFilter: { backgroundColor: Colors.primary },
  selectedText: { color: Colors.surface },
  ageChoices: { flexDirection: 'row', gap: 8, marginBottom: 14 },
  ageChoice: { flex: 1, alignItems: 'center', justifyContent: 'center', minHeight: 34, backgroundColor: Colors.surface, borderRadius: 10 },
  featuredCard: { backgroundColor: Colors.mint, borderRadius: 20, overflow: 'hidden', marginBottom: 20 },
  featuredImage: { width: '100%', height: 165 },
  featuredContent: { padding: 16, gap: 6 },
  featuredLabel: { color: Colors.primary, fontSize: 11, fontWeight: '600' },
  featuredTitle: { color: Colors.text, fontSize: 22, fontWeight: '700' },
  featuredMeta: { color: Colors.muted, fontSize: 12 },
  sectionTitle: { color: Colors.text, fontSize: 18, fontWeight: '700', marginBottom: 8 },
  courseRow: { minHeight: 62, flexDirection: 'row', alignItems: 'center', gap: 13, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: Colors.border },
  courseBody: { flex: 1, gap: 4 },
  courseTitle: { color: Colors.text, fontSize: 15, fontWeight: '600' },
  courseMeta: { color: Colors.muted, fontSize: 12 },
  moreHint: { color: Colors.muted, fontSize: 11, marginTop: 16 },
});
