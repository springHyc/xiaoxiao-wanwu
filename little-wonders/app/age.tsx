import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { ageRange, ageStageLabel } from '@/utils/date';

const AGES = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

export default function AgeScreen() {
  const { state, saveState } = useApp();
  const [age, setAge] = useState(state.age);

  const save = () => {
    saveState({ age });
    router.back();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.selectAgeTitle}</Text>
      <Text style={styles.subtitle}>{Copy.selectAgeSubtitle(state.name)}</Text>

      <View style={styles.grid}>
        {AGES.map((a) => (
          <Pressable
            key={a}
            style={[styles.ageChip, age === a && styles.ageActive]}
            onPress={() => setAge(a)}>
            <Text style={[styles.ageText, age === a && styles.ageTextActive]}>{Copy.ageLabel(a)}</Text>
          </Pressable>
        ))}
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryText}>{`${ageRange(age)} · ${ageStageLabel(age)}`}</Text>
      </View>

      <Button title={Copy.saveAge} onPress={save} />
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
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 22,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 22,
  },
  ageChip: {
    width: 68,
    height: 48,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  ageActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  ageText: {
    fontSize: 15,
    color: Colors.text,
  },
  ageTextActive: {
    color: Colors.surface,
    fontWeight: '600',
  },
  summary: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  summaryText: {
    fontSize: 15,
    fontWeight: '600',
    color: Colors.text,
  },
});
