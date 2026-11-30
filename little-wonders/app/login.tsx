import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { ScrollView } from '@/components/Themed';
import { Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';

export default function LoginScreen() {
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [agreed, setAgreed] = useState(false);

  const login = () => {
    if (!/^1\d{10}$/.test(phone)) return;
    if (code !== '123456') return;
    if (!agreed) return;
    router.replace('/parent/space');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>{Copy.loginTitle}</Text>

      <TextInput style={styles.input} placeholder={Copy.phoneHint} keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
      <View style={styles.codeRow}>
        <TextInput style={[styles.input, styles.codeInput]} placeholder={Copy.smsHint} value={code} onChangeText={setCode} />
        <Button title={Copy.sendCode} variant="secondary" onPress={() => {}} />
      </View>

      <Pressable style={styles.agreeRow} onPress={() => setAgreed((v) => !v)}>
        <View style={[styles.checkbox, agreed && styles.checkboxActive]} />
        <Text style={styles.agreeText}>{Copy.loginAgreement}</Text>
      </Pressable>

      <Button title={Copy.agreeLogin} onPress={login} disabled={!agreed} />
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
    marginBottom: 30,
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
  codeRow: {
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  codeInput: {
    flex: 1,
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
