export type Course = {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  duration: number;
  ageMin: number;
  ageMax: number;
  color: string;
};

export const COURSES: Course[] = [
  {
    id: 'seed',
    title: '一颗种子的旅行',
    subtitle: '它怎样变成一棵大树？',
    category: '自然探索',
    duration: 6,
    ageMin: 3,
    ageMax: 12,
    color: '#E1EEE5',
  },
  {
    id: 'moon',
    title: '月亮为什么会变样？',
    subtitle: '看一看天空的脸谱',
    category: '自然科学',
    duration: 5,
    ageMin: 4,
    ageMax: 10,
    color: '#E8F0FA',
  },
  {
    id: 'time',
    title: '古人怎么知道几点了？',
    subtitle: '时间的小秘密',
    category: '人文历史',
    duration: 7,
    ageMin: 6,
    ageMax: 12,
    color: '#FDF3E7',
  },
  {
    id: 'emotion',
    title: '我和我的情绪朋友',
    subtitle: '生气的时候可以做什么？',
    category: '社会情感',
    duration: 5,
    ageMin: 3,
    ageMax: 8,
    color: '#F3E8F7',
  },
];

export function getCourse(id: string) {
  return COURSES.find((c) => c.id === id) || COURSES[0];
}

export function getRecommendedCourses(age: number) {
  return COURSES.filter((c) => age >= c.ageMin && age <= c.ageMax);
}
