import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { RECORD_STAGES } from '@/data/experiment';
import * as ImagePicker from 'expo-image-picker';

export default function RecordScreen() {
  const { saveState, state, completeTask } = useApp();
  const [stage, setStage] = useState(RECORD_STAGES[0]);
  const [note, setNote] = useState(Copy.recordDefaultNote);
  const [photo, setPhoto] = useState<string | null>(state.photo);

  const takePhoto = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: 'images',
      allowsEditing: true,
      quality: 0.7,
    });
    if (!result.canceled) {
      setPhoto(result.assets[0].uri);
    }
  };

  const save = () => {
    const record = { stage, note: note.trim(), date: '2026-06-02' };
    saveState({
      records: [...state.records, record],
      photo,
    });
    completeTask(3);
    router.push('/course/complete');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.recordTitle}</Text>
      <Text style={styles.subtitle}>{Copy.recordQuestion}</Text>

      <View style={styles.stagesRow}>
        {RECORD_STAGES.map((s) => (
          <Pressable
            key={s}
            style={[styles.stageChip, stage === s && styles.stageActive]}
            onPress={() => setStage(s)}>
            <Text style={[styles.stageText, stage === s && styles.stageTextActive]}>{s}</Text>
          </Pressable>
        ))}
      </View>

      <TextInput
        style={styles.input}
        multiline
        numberOfLines={4}
        value={note}
        onChangeText={setNote}
        placeholder={Copy.recordHint}
      />

      <Pressable style={styles.photoButton} onPress={takePhoto}>
        {photo ? (
          <Image source={{ uri: photo }} style={styles.photo} />
        ) : (
          <Text style={styles.photoText}>{Copy.photoUpload}</Text>
        )}
      </Pressable>

      <Button title={Copy.saveRecord} onPress={save} />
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
    marginBottom: 22,
  },
  stagesRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  stageChip: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    borderRadius: 14,
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  stageActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  stageText: {
    fontSize: 13,
    color: Colors.text,
  },
  stageTextActive: {
    color: Colors.surface,
    fontWeight: '600',
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    fontSize: 15,
    color: Colors.text,
    minHeight: 120,
    textAlignVertical: 'top',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  photoButton: {
    height: 160,
    backgroundColor: Colors.mint,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    overflow: 'hidden',
  },
  photoText: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '500',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
});
