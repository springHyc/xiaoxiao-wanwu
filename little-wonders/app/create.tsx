import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Keyboard, Pressable, StyleSheet, TextInput, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import { DateField } from '@/components/ui/DateField';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { type Child } from '@/store/model';
import { ageFromBirthday, dateKey } from '@/utils/date';

export default function CreateProfileScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { family, today, saveProfile } = useApp();
  const current = family.children.find((child) => child.id === id);
  const [name, setName] = useState(current?.name ?? '');
  const [birthday, setBirthday] = useState(current?.birthday ?? '');
  const [school, setSchool] = useState<Child['school']>(current?.school ?? 'kindergarten');
  const [error, setError] = useState('');

  const birthYearGuess = new Date().getFullYear() - (current?.age ?? 5);
  const submit = () => {
    const childName = name.trim();
    if (!childName) return setError(Copy.childNameRequired);
    const age = ageFromBirthday(birthday);
    if (age === null) return setError('请选择出生日期。');
    if (age < 3 || age > 12) return setError(Copy.childAgeUnsupported);

    Keyboard.dismiss();
    saveProfile({ name: childName, age, birthday, school }, current?.id);
    if (current) router.back();
    else router.replace('/plan/create');
  };

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>{current ? '编辑孩子档案' : Copy.childProfile}</Text>
      <TextInput
        style={styles.input}
        accessibilityLabel={Copy.childNameHint}
        placeholder={Copy.childNameHint}
        value={name}
        maxLength={12}
        onChangeText={(value) => { setName(value); setError(''); }}
      />
      <DateField value={birthday} label="出生日期" initial={dateKey(new Date(birthYearGuess, 0, 1))}
        min={dateKey(new Date(new Date().getFullYear() - 13, 0, 1))} max={today}
        onChange={(date) => { setBirthday(date); setError(''); }} />
      <View style={styles.schoolRow}>
        {(['kindergarten', 'primary'] as const).map((value) => (
          <Pressable key={value} accessibilityRole="button" accessibilityState={{ selected: school === value }}
            style={[styles.schoolChip, school === value && styles.schoolActive]} onPress={() => setSchool(value)}>
            <Text style={[styles.schoolText, school === value && styles.schoolTextActive]}>
              {value === 'kindergarten' ? Copy.kindergarten : Copy.primarySchool}
            </Text>
          </Pressable>
        ))}
      </View>
      {!current && <Text style={styles.note}>请由家长创建档案。昵称、生日和学习记录存储在本机。</Text>}
      {error ? <Text accessibilityRole="alert" style={styles.error}>{error}</Text> : null}
      <Button title={current ? Copy.save : Copy.nextStep} onPress={submit} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 22, paddingTop: 36, paddingBottom: 42 },
  title: { fontSize: 24, fontWeight: '700', color: Colors.text, marginBottom: 24 },
  input: { backgroundColor: Colors.surface, borderRadius: 14, padding: 14, fontSize: 15, color: Colors.text, marginBottom: 14, borderWidth: 1, borderColor: Colors.border },
  schoolRow: { flexDirection: 'row', gap: 10, marginBottom: 18 },
  schoolChip: { flex: 1, backgroundColor: Colors.surface, borderRadius: 14, padding: 14, alignItems: 'center', borderWidth: 1, borderColor: Colors.border },
  schoolActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  schoolText: { fontSize: 14, color: Colors.text },
  schoolTextActive: { color: Colors.surface, fontWeight: '600' },
  note: { marginBottom: 16, color: Colors.muted, fontSize: 13 },
  error: { marginBottom: 12, color: Colors.danger, fontSize: 13 },
});
