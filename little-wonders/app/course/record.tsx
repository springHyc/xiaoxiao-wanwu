import * as Crypto from 'expo-crypto';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { Image, Platform, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/components/ui/Icon';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { RECORD_STAGES } from '@/data/experiment';
import { useApp } from '@/store/AppContext';
import { dateKey } from '@/utils/date';
import { dateLabel } from '@/utils/date';
import { saveObservationPhoto } from '@/utils/observationPhoto';
import { useLesson } from '@/utils/useLesson';

export default function RecordScreen() {
  const { addObservation, completeTask, activeChild, state } = useApp();
  const { course, params } = useLesson();
  const [stage, setStage] = useState('');
  const [note, setNote] = useState('');
  const [photo, setPhoto] = useState<ImagePicker.ImagePickerAsset>();
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const busy = useRef(false);
  const recordNumber = state.records.filter((record) => record.courseId === course.id).length + 1;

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
      <Text style={styles.eyebrow}>亲子实验 · 观察记录</Text>
      <Text style={styles.title}>{course.id === 'seed' ? '今天，种子有什么变化？' : Copy.recordTitle}</Text>
      <Text style={styles.subtitle}>{course.title} · 第{recordNumber}次记录 · {dateLabel(params.date)}</Text>
      {course.id === 'seed' && (
        <View style={styles.stagePanel}>
          <Text style={styles.sectionTitle}>选一选你看到的样子</Text>
          <View style={styles.stagesRow}>
          {RECORD_STAGES.map((option) => (
            <Pressable key={option} style={[styles.stageChip, stage === option && styles.stageActive]}
              accessibilityRole="button" accessibilityState={{ selected: stage === option }}
              onPress={() => { setStage(option); setError(''); }}>
              <Icon name="sprout" size={22} color={stage === option ? Colors.surface : Colors.primary} />
              <Text style={[styles.stageText, stage === option && styles.stageTextActive]}>{option}</Text>
            </Pressable>
          ))}
          </View>
          <Text style={styles.stageHint}>没有变化也没关系，每颗种子有自己的节奏。</Text>
        </View>
      )}
      <Pressable style={styles.photoButton} onPress={takePhoto} accessibilityRole="button" accessibilityLabel={Copy.photoUpload}>
        {photo ? <Image source={{ uri: photo.uri }} style={styles.photo} />
          : <><Icon name="camera" size={25} color={Colors.primary} />
            <Text style={styles.photoText}>拍一张照片 / 从相册选择</Text>
            <Text style={styles.photoHint}>可跳过 · 仅保存在本机，不公开分享</Text></>}
      </Pressable>
      {photo && <Button title="移除照片" variant="ghost" onPress={() => setPhoto(undefined)} />}
      <Text style={styles.sectionTitle}>说说你的小发现</Text>
      <TextInput style={styles.input} multiline value={note} placeholder={Copy.recordHint}
        onChangeText={(text) => { setNote(text); setError(''); }} />
      <Text style={styles.reminderHint}>下一个学习日，再来看看新的变化。</Text>
      {error ? <Text style={{ color: Colors.danger, marginBottom: 12 }} accessibilityRole="alert">{error}</Text> : null}
      {activeChild ? <Button title={Copy.saveRecord} onPress={save} disabled={saving} />
        : <Button title={Copy.addChild} onPress={() => router.push('/create')} />}
      <Text style={styles.footerHint}>观察记录只保存在这台设备上。</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 6,
    paddingBottom: 48,
  },
  eyebrow: { color: Colors.primary, fontSize: 12, fontWeight: '600', marginBottom: 7 },
  title: {
    fontSize: 27,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 13,
    color: Colors.muted,
    marginBottom: 18,
  },
  sectionTitle: { color: Colors.text, fontSize: 17, fontWeight: '700', marginBottom: 10 },
  stagePanel: { backgroundColor: Colors.mint, borderRadius: 16, padding: 17, marginBottom: 12 },
  stagesRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 10,
  },
  stageChip: {
    flex: 1,
    minHeight: 70,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    borderRadius: 10,
    backgroundColor: '#D8E9DD',
  },
  stageActive: {
    backgroundColor: Colors.primary,
  },
  stageText: {
    fontSize: 11,
    color: Colors.text,
  },
  stageTextActive: {
    color: Colors.surface,
    fontWeight: '600',
  },
  stageHint: { color: Colors.muted, fontSize: 11 },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: 16,
    padding: 16,
    fontSize: 15,
    color: Colors.text,
    minHeight: 100,
    textAlignVertical: 'top',
    marginBottom: 12,
  },
  photoButton: {
    height: 108,
    backgroundColor: Colors.surface,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    overflow: 'hidden',
    gap: 5,
    borderWidth: 1,
    borderColor: Colors.border,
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
  photoHint: { color: Colors.muted, fontSize: 11 },
  reminderHint: { color: Colors.muted, fontSize: 12, marginBottom: 18 },
  footerHint: { color: Colors.muted, fontSize: 11, textAlign: 'center', marginTop: 12 },
});
