import { router } from 'expo-router';
import { Pressable, StyleSheet, Switch, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';

export default function ParentSettingsScreen() {
  const { state, saveState, resetState } = useApp();

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.settings}</Text>

      <View style={styles.row}>
        <Text style={styles.label}>{Copy.reminder}</Text>
        <Switch
          value={state.reminder}
          onValueChange={(v) => saveState({ reminder: v })}
          trackColor={{ false: Colors.border, true: Colors.primary }}
        />
      </View>

      <Pressable style={styles.row} onPress={() => router.push('/parent/children')}>
        <Text style={styles.label}>{Copy.switchProfile}</Text>
        <Text style={styles.value}>{Copy.childAge(state.name, state.age)}</Text>
      </Pressable>

      <Pressable style={styles.row} onPress={() => router.push('/plan/settings')}>
        <Text style={styles.label}>{Copy.settingsPlan}</Text>
        <Text style={styles.value}>{Copy.weeklyMinutes(state.days.length, state.minutes)}</Text>
      </Pressable>

      <View style={styles.divider} />

      <Button title={Copy.reset} variant="ghost" onPress={resetState} />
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
  title: {
    fontSize: 22,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 10,
  },
  label: {
    fontSize: 15,
    fontWeight: '500',
    color: Colors.text,
  },
  value: {
    fontSize: 13,
    color: Colors.muted,
  },
  divider: {
    height: 20,
  },
});
