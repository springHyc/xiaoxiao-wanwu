import * as Crypto from 'expo-crypto';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { RECORD_STAGES } from '@/data/experiment';
import { useApp } from '@/store/AppContext';
import { dateKey } from '@/utils/date';
import { saveObservationPhoto } from '@/utils/observationPhoto';
import { useLesson } from '@/utils/useLesson';

export default function RecordScreen() {
  const { addObservation, completeTask, activeChild } = useApp();
  const { course, params } = useLesson();
  const [stage, setStage] = useState('');
  const [note, setNote] = useState('');
  const [photo, setPhoto] = useState<ImagePicker.ImagePickerAsset>();
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const busy = useRef(false);

  const takePhoto = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: 'images', allowsEditing: true, quality: 0.55, base64: Platform.OS === 'web',
      });
      if (!result.canceled) {
        setPhoto(result.assets[0]);
        setError('');
      }
    } catch {
      setError('无法打开照片图库，请重试。');
    }
  };

  const save = async () => {
    if (busy.current || !activeChild) return;
    if (!stage && !note.trim() && !photo) return setError('写下一句观察、选择结果或添加照片。');
    busy.current = true;
    setSaving(true);
    setError('');
    try {
      const id = Crypto.randomUUID();
      const storedPhoto = photo ? await saveObservationPhoto(photo, id) : undefined;
      addObservation({ id, courseId: course.id, stage, note: note.trim(), date: dateKey(), photo: storedPhoto });
      completeTask(course.id, 3, params.date);
      router.replace({ pathname: '/course/complete', params });
    } catch {
      setError('照片未能保存，请重试或移除照片。');
    } finally {
      busy.current = false;
      setSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>{Copy.recordTitle}</Text>
      <Text style={styles.subtitle}>{course.title}</Text>
      {course.id === 'seed' && (
        <View style={styles.stagesRow}>
          {RECORD_STAGES.map((option) => (
            <Pressable key={option} style={[styles.stageChip, stage === option && styles.stageActive]}
              onPress={() => { setStage(option); setError(''); }}>
              <Text style={[styles.stageText, stage === option && styles.stageTextActive]}>{option}</Text>
            </Pressable>
          ))}
        </View>
      )}
      <TextInput style={styles.input} multiline value={note} placeholder={Copy.recordHint}
        onChangeText={(text) => { setNote(text); setError(''); }} />
      <Pressable style={styles.photoButton} onPress={takePhoto}>
        {photo ? <Image source={{ uri: photo.uri }} style={styles.photo} />
          : <Text style={styles.photoText}>{Copy.photoUpload}</Text>}
      </Pressable>
      {photo && <Button title="移除照片" variant="ghost" onPress={() => setPhoto(undefined)} />}
      {error ? <Text style={{ color: Colors.danger, marginBottom: 12 }} accessibilityRole="alert">{error}</Text> : null}
      {activeChild ? <Button title={Copy.saveRecord} onPress={save} disabled={saving} />
        : <Button title={Copy.addChild} onPress={() => router.push('/create')} />}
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
