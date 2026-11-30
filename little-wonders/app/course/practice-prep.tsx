import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { EXPERIMENT_STEPS } from '@/data/experiment';

const MATERIALS = Copy.materials;

export default function PracticePrepScreen() {
  const [ready, setReady] = useState<Record<string, boolean>>({});

  const allReady = MATERIALS.every((m) => ready[m]);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.practicePrepTitle}</Text>
      <Text style={styles.subtitle}>{Copy.practicePrepSubtitle}</Text>

      {MATERIALS.map((m) => (
        <Pressable
          key={m}
          style={[styles.materialItem, ready[m] && styles.materialReady]}
          onPress={() => setReady((r) => ({ ...r, [m]: !r[m] }))}>
          <Text style={[styles.materialText, ready[m] && styles.materialTextReady]}>{m}</Text>
        </Pressable>
      ))}

      <View style={styles.actions}>
        <Button
          title={Copy.materialReady}
          onPress={() => router.push('/course/practice')}
          disabled={!allReady}
        />
        <Button
          title={Copy.noMaterial}
          variant="ghost"
          onPress={() => router.push('/course/schedule')}
        />
      </View>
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
  materialItem: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  materialReady: {
    borderColor: Colors.primary,
    backgroundColor: Colors.mint,
  },
  materialText: {
    fontSize: 16,
    color: Colors.text,
  },
  materialTextReady: {
    fontWeight: '600',
    color: Colors.primary,
  },
  actions: {
    gap: 12,
    marginTop: 10,
  },
});
