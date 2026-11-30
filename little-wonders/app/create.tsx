import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';

export default function CreateProfileScreen() {
  const { saveState } = useApp();
  const [name, setName] = useState('');
  const [birthday, setBirthday] = useState('');
  const [school, setSchool] = useState('kindergarten');
  const [agreed, setAgreed] = useState(true);

  const next = () => {
    if (!name.trim()) return;
    if (!agreed) return;
    const parts = birthday.split('-').map(Number);
    const age = 2026 - parts[0] - (parts[1] > 6 ? 1 : 0);
    if (!Number.isFinite(age) || age < 3 || age > 12) return;
    saveState({ name: name.trim().slice(0, 12), age });
    router.push('/plan/create');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.childProfile}</Text>

      <TextInput style={styles.input} placeholder={Copy.childNameHint} value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder={Copy.birthdayHint} value={birthday} onChangeText={setBirthday} />

      <View style={styles.schoolRow}>
        <Pressable
          style={[styles.schoolChip, school === 'kindergarten' && styles.schoolActive]}
          onPress={() => setSchool('kindergarten')}>
          <Text style={[styles.schoolText, school === 'kindergarten' && styles.schoolTextActive]}>{Copy.kindergarten}</Text>
        </Pressable>
        <Pressable
          style={[styles.schoolChip, school === 'primary' && styles.schoolActive]}
          onPress={() => setSchool('primary')}>
          <Text style={[styles.schoolText, school === 'primary' && styles.schoolTextActive]}>{Copy.primarySchool}</Text>
        </Pressable>
      </View>

      <Pressable style={styles.agreeRow} onPress={() => setAgreed((v) => !v)}>
        <View style={[styles.checkbox, agreed && styles.checkboxActive]} />
        <Text style={styles.agreeText}>{Copy.guardianAuth}</Text>
      </Pressable>

      <Button title={Copy.nextStep} onPress={next} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 22,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 24,
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 14,
    fontSize: 15,
    color: Colors.text,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  schoolRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  schoolChip: {
    flex: 1,
    backgroundColor: Colors.surface,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
  },
  schoolActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  schoolText: {
    fontSize: 14,
    color: Colors.text,
  },
  schoolTextActive: {
    color: Colors.surface,
    fontWeight: '600',
  },
  agreeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 24,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  checkboxActive: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  agreeText: {
    fontSize: 13,
    color: Colors.text,
  },
});
