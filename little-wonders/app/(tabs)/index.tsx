import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { courseImage } from '@/data/courseImages';
import { useApp } from '@/store/AppContext';
import { courseOnDate } from '@/store/model';
import { dateLabel, isStudy, nextStudy } from '@/utils/date';

const TASKS = [
  { id: 1, title: '听一听', subtitle: '听故事或和家长一起读', icon: 'play', route: '/course/story' },
  { id: 2, title: '想一想', subtitle: '说说你的理由，再选答案', icon: 'search', route: '/course/quiz' },
  { id: 3, title: '做一做', subtitle: '亲手试试，记下发现', icon: 'leaf', route: '/course/practice-prep' },
] as const;

export default function TodayScreen() {
  const { ready, state, activeChild, today, selectPlanDate } = useApp();
  const lesson = activeChild ? courseOnDate(state, today) : undefined;
  const done = lesson ? state.progress[today]?.[lesson.id] ?? [] : [];
  const review = lesson && Object.entries(state.progress).some(([day, lessons]) =>
    day < today && lessons[lesson.id]?.length === 3);
  const nextTask = TASKS.find((task) => !done.includes(task.id));
  const next = activeChild && !lesson ? nextStudy(today, state) : null;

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
            <Text style={styles.childText}>{Copy.childAge(state.name, state.age)}</Text>
            <Icon name="chevronDown" size={14} color={Colors.muted} />
          </Pressable>
        )}
      </View>

      <View style={styles.greeting}>
        <Text style={styles.dateLabel}>{dateLabel(today)}</Text>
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
              <Text style={styles.topicCategory}>{review ? '复习' : lesson.category} · 约{lesson.duration}分钟</Text>
              <Text style={styles.topicTitle}>{lesson.title}</Text>
              <Text style={styles.topicDesc}>{lesson.subtitle}</Text>
              <Button
                title={!nextTask ? Copy.allDone : done.length ? Copy.continueTasks : '开始探索'}
                onPress={() => nextTask
                  ? router.push({ pathname: nextTask.route, params: { id: lesson.id, date: today } })
                  : router.push('/parent/progress')}
                icon={<Icon name="arrowRight" size={18} color={Colors.surface} />}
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
                  <View style={styles.taskIcon}>
                    <Icon name={complete ? 'check' : task.icon} size={22} color={Colors.primary} />
                  </View>
                  <View style={styles.taskBody}>
                    <Text style={styles.taskTitle}>{task.title}</Text>
                    <Text style={styles.taskSubtitle}>{task.subtitle}</Text>
                  </View>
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
    marginBottom: 20,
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
    marginBottom: 22,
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
    height: 126,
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
    marginBottom: 8,
  },
  tasksSection: {
    gap: 12,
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
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  taskDone: {
    opacity: 0.7,
  },
  taskIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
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
