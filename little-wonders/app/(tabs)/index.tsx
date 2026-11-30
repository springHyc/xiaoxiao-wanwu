import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { dateLabel } from '@/utils/date';

const TASKS = [
  { id: 1, title: Copy.taskListen, subtitle: Copy.taskListenSub, icon: 'play' },
  { id: 2, title: Copy.taskSpeak, subtitle: Copy.taskSpeakSub, icon: 'search' },
  { id: 3, title: Copy.taskDo, subtitle: Copy.taskDoSub, icon: 'leaf' },
];

export default function TodayScreen() {
  const { state } = useApp();
  const allDone = state.done.length >= 3;

  const startToday = () => {
    if (allDone) {
      router.push('/parent/progress');
    } else if (!state.done.includes(1)) {
      router.push('/course/story');
    } else if (!state.done.includes(2)) {
      router.push('/course/quiz');
    } else {
      router.push('/course/practice-prep');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.brand}>{Copy.appName}</Text>
        <Pressable style={styles.childChip} onPress={() => router.push('/parent/children')}>
          <Icon name="sprout" size={16} color={Colors.primary} />
          <Text style={styles.childText}>{Copy.childAge(state.name, state.age)}</Text>
          <Icon name="chevronDown" size={14} color={Colors.muted} />
        </Pressable>
      </View>

      <View style={styles.greeting}>
        <Text style={styles.dateLabel}>{`${dateLabel(state.selectedDay)} · ${Copy.todayDiscoverySuffix}`}</Text>
        <Text style={styles.title}>{Copy.homeGreeting}</Text>
        <Text style={styles.subtitle}>{Copy.homeSubtitle}</Text>
      </View>

      <Card style={styles.topicCard}>
        <View style={styles.topicImage} />
        <View style={styles.topicInfo}>
          <Text style={styles.topicCategory}>{Copy.todayTopicLabel}</Text>
          <Text style={styles.topicTitle}>{Copy.todayTopicTitle}</Text>
          <Text style={styles.topicDesc}>{Copy.todayTopicDesc}</Text>
          <Button
            title={allDone ? Copy.allDone : state.done.length ? Copy.continueTasks : Copy.startAudioStory}
            onPress={startToday}
            icon={<Icon name="arrowRight" size={18} color={Colors.surface} />}
          />
        </View>
      </Card>

      <View style={styles.tasksSection}>
        <View style={styles.tasksHeader}>
          <Text style={styles.sectionTitle}>{Copy.todayTasks}</Text>
          <Text style={styles.progressText}>{Copy.progressCount(state.done.length, 3)}</Text>
        </View>
        {TASKS.map((task) => {
          const done = state.done.includes(task.id);
          return (
            <Pressable
              key={task.id}
              style={[styles.taskItem, done && styles.taskDone]}
              onPress={() => {
                if (task.id === 1) router.push('/course/story');
                else if (task.id === 2) router.push('/course/quiz');
                else router.push('/course/practice-prep');
              }}>
              <View style={styles.taskIcon}>
                <Icon name={done ? 'check' : task.icon} size={22} color={Colors.primary} />
              </View>
              <View style={styles.taskBody}>
                <Text style={styles.taskTitle}>{task.title}</Text>
                <Text style={styles.taskSubtitle}>{task.subtitle}</Text>
              </View>
              <Text style={styles.taskNumber}>0{task.id}</Text>
            </Pressable>
          );
        })}
      </View>

      <Pressable style={styles.planLink} onPress={() => router.push('/plan')}>
        <Text style={styles.planHint}>{Copy.planHint}</Text>
        <Text style={styles.planAction}>{Copy.adjustPlan}</Text>
      </Pressable>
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
    height: 180,
    backgroundColor: '#D5E8AD',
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
