import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Platform, StyleSheet, TextInput } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import { useApp } from '@/store/AppContext';

export default function PinScreen() {
  const { setup } = useLocalSearchParams<{ setup?: string }>();
  const { hasPin, parentUnlocked, setParentPin, unlockParent } = useApp();
  const setting = !hasPin || (setup === '1' && parentUnlocked);
  const [pin, changePin] = useState('');
  const [confirmation, setConfirmation] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  const submit = async () => {
    if (!/^\d{4,6}$/.test(pin)) return setError('请输入 4 到 6 位数字。');
    if (!setting) {
      if (unlockParent(pin)) router.replace('/(tabs)/parent');
      else {
        changePin('');
        setError('密码不正确，请重试。');
      }
      return;
    }
    if (pin !== confirmation) return setError('两次输入的密码不一致。');
    setSaving(true);
    try {
      await setParentPin(pin);
      router.replace('/(tabs)/parent');
    } catch {
      setError('密码未能保存，请重试。');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>{setting ? '设置家长密码' : '家长验证'}</Text>
      {Platform.OS === 'web' ? (
        <Text>请在手机 App 里设置家长密码。</Text>
      ) : (
        <>
          <TextInput style={styles.input} placeholder={setting ? '输入 4 到 6 位数字' : '输入家长密码'}
            keyboardType="number-pad" maxLength={6} secureTextEntry value={pin}
            onChangeText={(value) => { changePin(value.replace(/\D/g, '')); setError(''); }} />
          {setting && (
            <TextInput style={styles.input} placeholder="再次输入密码" keyboardType="number-pad" maxLength={6}
              secureTextEntry value={confirmation} onChangeText={(value) => { setConfirmation(value.replace(/\D/g, '')); setError(''); }} />
          )}
          {error ? <Text style={styles.error} accessibilityRole="alert">{error}</Text> : null}
          <Button title={setting ? '保存密码' : '解锁家长空间'} onPress={submit} disabled={saving} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 22, paddingTop: 36, gap: 14 },
  title: { fontSize: 24, fontWeight: '700', color: Colors.text, marginBottom: 8 },
  input: { fontSize: 17, padding: 14, backgroundColor: Colors.surface, borderColor: Colors.border, borderWidth: 1, borderRadius: 14 },
  error: { color: Colors.danger },
});
