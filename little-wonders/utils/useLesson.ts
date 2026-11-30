import { useLocalSearchParams } from 'expo-router';

import { getCourse } from '@/data/courses';
import { useApp } from '@/store/AppContext';

export function useLesson() {
  const { id, date } = useLocalSearchParams<{ id?: string; date?: string }>();
  const { today } = useApp();
  const course = getCourse(id ?? 'seed');
  const studyDate = date && /^\d{4}-\d{2}-\d{2}$/.test(date) && date <= today ? date : today;
  return { course, params: { id: course.id, date: studyDate } };
}
