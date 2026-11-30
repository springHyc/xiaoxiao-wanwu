import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { dateLabel } from '@/utils/date';

export default function AddRestDateScreen() {
  const { state, saveState } = useApp();
  const [selected, setSelected] = useState(5);

  const add = () => {
    if (!state.restDates.includes(selected)) {
      saveState({ restDates: [...state.restDates, selected] });
    }
    router.back();
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.addRestDateTitle}</Text>
      <Text style={styles.subtitle}>{Copy.addRestDateSubtitle}</Text>
      <View style={styles.grid}>
        {Array.from({ length: 30 }, (_, i) => i + 1).map((d) => (
          <Pressable
            key={d}
            style={[styles.cell, selected === d && styles.cellActive]}
            onPress={() => setSelected(d)}>
            <Text style={[styles.cellText, selected === d && styles.cellTextActive]}>{d}</Text>
          </Pressable>
        ))}
      </View>
      <Text style={styles.preview}>{dateLabel(selected)}</Text>
      <Button title={Copy.add} onPress={add} />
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
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 18,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  cell: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  cellActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  cellText: {
    fontSize: 14,
    color: Colors.text,
  },
  cellTextActive: {
    color: Colors.surface,
    fontWeight: '600',
  },
  preview: {
    fontSize: 14,
    color: Colors.muted,
    marginBottom: 20,
  },
});
