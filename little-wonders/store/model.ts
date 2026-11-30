import { getCourse, getRecommendedCourses } from '../data/courses';
import { addDays, isStudy, migrateRestDates, nextStudy, type StudyRules } from '../utils/date';

export type Observation = {
  id: string;
  courseId: string;
  date?: string;
  stage: string;
  note: string;
  photo?: string;
};

type Assignment = { courseId: string; advances: boolean; priority?: true };

export type Child = StudyRules & {
  id: string;
  name: string;
  age: number;
  birthday?: string;
  school: 'kindergarten' | 'primary';
  startedOn: string;
  minutes: number;
  favorites: string[];
  assignments: Record<string, Assignment>;
  startedCourses: Record<string, string>;
  progress: Record<string, Record<string, number[]>>;
  records: Observation[];
};

export type Family = {
  children: Child[];
  activeId: string | null;
  reminder: boolean;
  remindTime: string;
};

export const emptyFamily: Family = { children: [], activeId: null, reminder: false, remindTime: '19:30' };

export function newChild(id: string, info: Pick<Child, 'name' | 'age' | 'birthday' | 'school'>, today: string): Child {
  return {
    id, ...info, startedOn: today, days: [1, 2, 3, 4, 5], restDates: [],
    holidays: true, vacations: true, minutes: 15,
    favorites: [], assignments: {}, startedCourses: {}, progress: {}, records: [],
  };
}

type LegacyState = Partial<Pick<Child, 'name' | 'age' | 'days' | 'minutes' | 'holidays' | 'vacations' | 'vacationStart' | 'vacationEnd'>> & {
  restDates?: (string | number)[];
  done?: number[];
  records?: Pick<Observation, 'date' | 'stage' | 'note'>[];
  photo?: string;
};

export function migrateFamily(saved: LegacyState & Partial<Family>, today: string): Family {
  if (Array.isArray(saved.children)) return { ...emptyFamily, ...saved };

  const isPlaceholder = (saved.name === '豆豆' && saved.age === 6) || (saved.name === '果果' && saved.age === 9);
  if (!saved.name || !saved.age || (isPlaceholder && !saved.records?.length && !saved.done?.length)) return emptyFamily;

  const legacyVacation = saved.vacationStart === '2026-07-01' && saved.vacationEnd === '2026-08-31';
  const child = newChild('legacy', {
    name: saved.name, age: saved.age, school: saved.age < 6 ? 'kindergarten' : 'primary',
  }, today);
  return {
    ...emptyFamily,
    activeId: child.id,
    children: [{
      ...child,
      days: saved.days ?? child.days,
      minutes: saved.minutes ?? child.minutes,
      holidays: saved.holidays ?? child.holidays,
      vacations: saved.vacations ?? child.vacations,
      vacationStart: legacyVacation ? undefined : saved.vacationStart,
      vacationEnd: legacyVacation ? undefined : saved.vacationEnd,
      restDates: migrateRestDates((saved.restDates ?? []).filter((date) => date !== 5)),
      records: (saved.records ?? []).map((record, index, records) => ({
        ...record, id: `legacy-${index}`, courseId: 'seed',
        date: record.date === '2026-06-02' ? undefined : record.date,
        photo: index === records.length - 1 ? saved.photo ?? undefined : undefined,
      })),
    }],
  };
}

function planForDate(child: Child, date: string) {
  if (date < child.startedOn || !isStudy(date, child)) return undefined;
  const courses = getRecommendedCourses(child.age);
  if (!courses.length) return undefined;

  const deferred: { entry: Assignment; from: string }[] = [];
  let index = 0;
  for (let day = child.startedOn; day <= date; day = addDays(day, 1)) {
    const manual = child.assignments[day];
    if (!isStudy(day, child)) {
      if (manual && !child.progress[day]?.[manual.courseId]?.length) deferred.push({ entry: manual, from: day });
      continue;
    }
    const scheduled = manual ? { entry: manual, from: day } : undefined;
    // Existing lessons shift together when a day is skipped. A lesson explicitly
    // added to an occupied date afterwards can take that slot.
    if (scheduled && !manual?.priority) deferred.push(scheduled);
    const assignment = manual?.priority ? scheduled : deferred.shift();
    const id = assignment?.entry.courseId ?? child.startedCourses[day];
    if (day === date) return { course: id ? getCourse(id) : courses[index % courses.length], assignment };
    if (assignment?.entry.advances !== false) index++;
  }
}

export function courseOnDate(child: Child, date: string) {
  return planForDate(child, date)?.course;
}

export function recordTask(child: Child, courseId: string, date: string, task: number): Child {
  const lessons = child.progress[date] ?? {};
  const tasks = lessons[courseId] ?? [];
  if (tasks.includes(task)) return child;

  // Keep the selected lesson stable if the parent's weekly rules are changed later.
  const planned = courseOnDate(child, date);
  return {
    ...child,
    startedCourses: planned?.id === courseId ? { ...child.startedCourses, [date]: courseId } : child.startedCourses,
    progress: { ...child.progress, [date]: { ...lessons, [courseId]: [...tasks, task] } },
  };
}

function insertAssignment(child: Child, date: string, assignment: Assignment) {
  const assignments = { ...child.assignments };
  let day: string | null = date;
  let entry: Assignment | undefined = assignment;
  while (day && entry) {
    const existing: Assignment | undefined = assignments[day];
    assignments[day] = entry;
    entry = existing;
    if (entry) day = nextStudy(day, child);
  }
  return assignments;
}

export function scheduleCourse(child: Child, date: string, courseId: string, mode: 'postpone' | 'replace') {
  if (!isStudy(date, child)) return child;
  const plan = planForDate(child, date);
  const prior = plan?.course.id;
  if (prior === courseId || (prior && child.progress[date]?.[prior]?.length)) return child;

  const advances = plan?.assignment?.entry.advances ?? true;
  const deferredFrom = plan?.assignment && plan.assignment.from !== date ? plan.assignment.from : undefined;
  const next = nextStudy(date, child);
  if (deferredFrom) {
    const existing = child.assignments[date];
    if (existing && !next) return child;
    const assignments = existing && next ? insertAssignment(child, next, existing) : { ...child.assignments };
    if (mode === 'replace') delete assignments[deferredFrom];
    assignments[date] = { courseId, advances: mode === 'replace' && advances, priority: true };
    return { ...child, assignments };
  }

  if (mode === 'replace' || !prior) {
    return { ...child, assignments: { ...child.assignments, [date]: { courseId, advances } } };
  }

  if (!next) return child;
  const assignments = insertAssignment(child, next, { courseId: prior, advances });
  return { ...child, assignments: { ...assignments, [date]: { courseId, advances: false } } };
}

export function changeRestDate(child: Child, date: string, rest: boolean): Child {
  if (child.restDates.includes(date) === rest) return child;
  return {
    ...child,
    restDates: rest ? [...child.restDates, date] : child.restDates.filter((key) => key !== date),
  };
}

export function progressStats(child: Child, today: string) {
  const dates = new Set<string>();
  let completed = 0;
  for (const [date, lessons] of Object.entries(child.progress)) {
    for (const tasks of Object.values(lessons)) {
      if (tasks.length) dates.add(date);
      if ([1, 2, 3].every((task) => tasks.includes(task))) completed++;
    }
  }

  let streak = 0;
  let date = dates.has(today) ? today : addDays(today, -1);
  while (date >= child.startedOn || dates.has(date)) {
    if (dates.has(date)) streak++;
    else if (isStudy(date, child)) break;
    date = addDays(date, -1);
  }
  return { completed, streak };
}
