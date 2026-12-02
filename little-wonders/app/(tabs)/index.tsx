import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { courseImage, taskImage } from '@/data/courseImages';
import { useApp } from '@/store/AppContext';
import { courseOnDate } from '@/store/model';
import { dateLabel, formatChildAge, isStudy, nextStudy } from '@/utils/date';

const TASKS = [
  { id: 1, title: '看一看', subtitle: '动画故事', kind: 'story', route: '/course/story' },
  { id: 2, title: '想一想', subtitle: '互动挑战', kind: 'quiz', route: '/course/quiz' },
  { id: 3, title: '做一做', subtitle: '亲子探索', kind: 'practice', route: '/course/practice-prep' },
] as const;

export default function TodayScreen() {
  const { ready, state, activeChild, today, selectPlanDate } = useApp();
  const lesson = activeChild ? courseOnDate(state, today) : undefined;
  const done = lesson ? state.progress[today]?.[lesson.id] ?? [] : [];
  const review = lesson && Object.entries(state.progress).some(([day, lessons]) =>
    day < today && lessons[lesson.id]?.length === 3);
  const nextTask = TASKS.find((task) => !done.includes(task.id));
  const next = activeChild && !lesson ? nextStudy(today, state) : null;

  if (ready && !activeChild) {
    return <ScrollView style={styles.container} contentContainerStyle={styles.welcomeContent}>
      <Text style={styles.welcomeBrand}>{Copy.appName}</Text>
      <Text style={styles.welcomeTitle}>{Copy.welcomeTitle}</Text>
      <Text style={styles.welcomeSubtitle}>{Copy.welcomeSubtitle}</Text>
      <Image source={courseImage('seed')} style={styles.welcomeImage} resizeMode="cover" />
      <View style={styles.welcomeFeatures}>{Copy.welcomeFeatures.map(([title, subtitle], index) => (
        <View key={title} style={styles.welcomeFeature}>
          <View style={styles.welcomeFeatureIcon}>
            <Icon name={['play', 'puzzle', 'sprout'][index]} color={Colors.primary} size={22} />
          </View>
          <View style={styles.welcomeFeatureBody}>
            <Text style={styles.welcomeFeatureTitle}>{title}</Text>
            <Text style={styles.welcomeFeatureSubtitle}>{subtitle}</Text>
          </View>
          <Icon name="chevronRight" color={Colors.primary} size={16} />
        </View>
      ))}</View>
      <Text style={styles.welcomePlan}>{Copy.welcomePlan}</Text>
      <Button title={Copy.welcomeStart} onPress={() => router.push('/create')} />
      <View style={styles.welcomeBrowse}><Button title={Copy.welcomeBrowse} variant="secondary" onPress={() => router.push('/discover')} /></View>
      <Text style={styles.welcomePrivacy}>孩子档案与学习记录保存在本机，由家长管理。</Text>
    </ScrollView>;
  }

  const openPlan = () => {
    selectPlanDate(null);
    router.push('/plan');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.brand}>{Copy.appName}</Text>
        {activeChild && (
          <Pressable style={styles.childChip} onPress={() => router.push('/parent/children')}>
            <Icon name="sprout" size={16} color={Colors.primary} />
            <Text style={styles.childText}>{Copy.childAge(state.name, formatChildAge(state.birthday, state.age))}</Text>
            <Icon name="chevronDown" size={14} color={Colors.muted} />
          </Pressable>
        )}
      </View>

      <View style={styles.greeting}>
        <Text style={styles.dateLabel}>{dateLabel(today)}  ·  {Copy.homeDateNote}</Text>
        <Text style={styles.title}>{Copy.homeGreeting}</Text>
        <Text style={styles.subtitle}>{Copy.homeSubtitle}</Text>
      </View>

      {!ready ? <Text>正在读取本机档案…</Text> : !activeChild ? (
        <Card style={styles.topicInfo}>
          <Text style={styles.topicTitle}>为孩子建立学习档案</Text>
          <Text style={styles.topicDesc}>填写生日，获取适合年龄的课程。</Text>
          <Button title={Copy.addChild} onPress={() => router.push('/create')} />
        </Card>
      ) : lesson ? (
        <>
          <Card style={styles.topicCard}>
            <View style={[styles.topicImage, { backgroundColor: lesson.color }]}>
              {courseImage(lesson.id)
                ? <Image source={courseImage(lesson.id)} style={styles.topicImageBlock} resizeMode="cover" />
                : <Icon name="book" size={48} color={Colors.primary} />}
            </View>
            <View style={styles.topicInfo}>
              <Text style={styles.topicCategory}>{review ? '复习  /  今日主题' : Copy.homeTopicMeta(lesson.category)}</Text>
              <Text style={styles.topicTitle}>{lesson.title}</Text>
              <Text style={styles.topicDesc}>{lesson.id === 'seed' ? Copy.homeSeedSubtitle : lesson.subtitle}</Text>
              <Button
                title={!nextTask ? Copy.allDone : Copy.homeStart(state.minutes)}
                onPress={() => nextTask
                  ? router.push({ pathname: nextTask.route, params: { id: lesson.id, date: today } })
                  : router.push('/parent/progress')}
                icon={<Icon name="arrowRight" size={18} color={Colors.surface} />}
                iconPosition="after"
              />
            </View>
          </Card>
          <View style={styles.tasksSection}>
            <View style={styles.tasksHeader}>
              <Text style={styles.sectionTitle}>{Copy.todayTasks}</Text>
              <Text style={styles.progressText}>{Copy.progressCount(done.length, 3)}</Text>
            </View>
            {TASKS.map((task) => {
              const complete = done.includes(task.id);
              return (
                <Pressable key={task.id} style={[styles.taskItem, complete && styles.taskDone]}
                  onPress={() => router.push({ pathname: task.route, params: { id: lesson.id, date: today } })}>
                  {taskImage(lesson.id, task.kind) && <Image source={taskImage(lesson.id, task.kind)}
                    style={styles.taskThumb} resizeMode="cover" accessibilityLabel={`${lesson.title}${task.title}插画`} />}
                  <View style={styles.taskBody}>
                    <Text style={styles.taskTitle}>{lesson.id === 'seed' ? Copy.homeTaskLabels[task.id - 1][0] : `${task.title} · ${lesson.title}`}</Text>
                    <Text style={styles.taskSubtitle}>{lesson.id === 'seed' ? Copy.homeTaskLabels[task.id - 1][1] : `${task.subtitle} · 约${Math.ceil(lesson.duration / 3)}分钟`}</Text>
                  </View>
                  <Text style={styles.taskNumber}>{String(task.id).padStart(2, '0')}</Text>
                </Pressable>
              );
            })}
          </View>
        </>
      ) : (
        <Card style={styles.topicInfo}>
          <Text style={styles.topicTitle}>{!isStudy(today, state) ? Copy.restDayTitle : Copy.noCourseForDay}</Text>
          <Text style={styles.topicDesc}>{next ? Copy.nextStudyDate(dateLabel(next, true)) : Copy.noNextStudy}</Text>
          <Button title={Copy.viewPlanButton} variant="secondary" onPress={openPlan} />
        </Card>
      )}

      {activeChild && (
        <Pressable style={styles.planLink} onPress={openPlan}>
          <Text style={styles.planHint}>{Copy.planHint}</Text>
          <Text style={styles.planAction}>{Copy.adjustPlan}</Text>
        </Pressable>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  welcomeContent: { paddingHorizontal: 22, paddingTop: 28, paddingBottom: 48 },
  welcomeBrand: { color: Colors.primary, fontSize: 12, fontWeight: '600', marginBottom: 18 },
  welcomeTitle: { color: Colors.text, fontSize: 27, fontWeight: '700', lineHeight: 38, maxWidth: 300, marginBottom: 8 },
  welcomeSubtitle: { color: Colors.muted, fontSize: 13, marginBottom: 16 },
  welcomeImage: { width: '100%', height: 185, borderRadius: 17, marginBottom: 18 },
  welcomeFeatures: { marginBottom: 14 },
  welcomeFeature: { minHeight: 67, flexDirection: 'row', alignItems: 'center', gap: 12, borderBottomWidth: 1, borderBottomColor: Colors.border },
  welcomeFeatureIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: Colors.surface, alignItems: 'center', justifyContent: 'center' },
  welcomeFeatureBody: { flex: 1, gap: 3 },
  welcomeFeatureTitle: { color: Colors.text, fontSize: 14, fontWeight: '600' },
  welcomeFeatureSubtitle: { color: Colors.muted, fontSize: 11 },
  welcomePlan: { color: Colors.muted, fontSize: 12, marginBottom: 12 },
  welcomeBrowse: { marginTop: 10 },
  welcomePrivacy: { color: Colors.muted, fontSize: 10, textAlign: 'center', lineHeight: 16, marginTop: 16 },
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 6,
    paddingBottom: 104,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  brand: {
    fontSize: 21,
    fontWeight: '700',
    color: Colors.text,
  },
  childChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: 18,
    paddingVertical: 7,
    paddingHorizontal: 10,
    gap: 7,
  },
  childText: {
    fontSize: 12,
    fontWeight: '500',
    color: Colors.text,
  },
  greeting: {
    marginBottom: 18,
    gap: 7,
  },
  dateLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
  title: {
    fontSize: 27,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.muted,
  },
  topicCard: {
    padding: 0,
    marginBottom: 22,
  },
  topicImage: {
    height: 172,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  topicImageBlock: {
    width: '100%',
    height: '100%',
  },
  topicInfo: {
    padding: 18,
    gap: 9,
  },
  topicCategory: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.primary,
  },
  topicTitle: {
    fontSize: 23,
    fontWeight: '700',
    color: Colors.text,
  },
  topicDesc: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 2,
  },
  tasksSection: {
    gap: 8,
    marginBottom: 18,
  },
  tasksHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: Colors.text,
  },
  progressText: {
    fontSize: 12,
    color: Colors.muted,
  },
  taskItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  taskDone: {
    opacity: 0.7,
  },
  taskThumb: { width: 64, height: 48, borderRadius: 10 },
  taskBody: {
    flex: 1,
    gap: 3,
  },
  taskTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.text,
  },
  taskSubtitle: {
    fontSize: 11,
    color: Colors.muted,
  },
  taskNumber: {
    fontSize: 12,
    color: Colors.muted,
  },
  planLink: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  planHint: {
    fontSize: 12,
    color: Colors.muted,
  },
  planAction: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primary,
  },
});
