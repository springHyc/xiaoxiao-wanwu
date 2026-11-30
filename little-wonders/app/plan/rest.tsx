import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { prettyDate } from '@/utils/date';

export default function RestScreen() {
  const { state } = useApp();
  const next = 8;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.illustration} />
      <Text style={styles.title}>{Copy.restDayTitle}</Text>
      <Text style={styles.subtitle}>{Copy.restDayMessage}</Text>
      <Text style={styles.message}>{Copy.contentPostponed(prettyDate(next))}</Text>
      <Button title={Copy.viewPlanButton} variant="secondary" onPress={() => router.push('/plan')} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 22,
    paddingBottom: 120,
  },
  illustration: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#EEF2EF',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.muted,
    marginBottom: 12,
  },
  message: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 30,
  },
});
