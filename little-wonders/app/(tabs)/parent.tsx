import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { ParentDashboard } from '@/components/ParentDashboard';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';

export default function ParentTabScreen() {
  const { hasPin, parentUnlocked } = useApp();
  if (!hasPin || parentUnlocked) return <ParentDashboard />;
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.title}>{Copy.parent}</Text>
        <Text style={styles.subtitle}>管理孩子档案、学习计划和观察记录。</Text>
      </View>
      <Button title={Copy.parentSpace}
        onPress={() => router.push(hasPin && !parentUnlocked ? '/parent/pin' : '/parent/space')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 22,
    paddingTop: 80,
    alignItems: 'center',
    gap: 20,
  },
  header: {
    alignItems: 'center',
    gap: 10,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.muted,
    textAlign: 'center',
  },
});
