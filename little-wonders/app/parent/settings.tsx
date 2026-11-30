import { router } from 'expo-router';
import { useState } from 'react';
import { Platform, StyleSheet, Switch, TextInput, View } from 'react-native';

import { ScrollView, Text } from '@/components/Themed';
import { Button } from '@/components/ui/Button';
import Colors from '@/constants/Colors';
import Copy from '@/constants/Copy';
import { useApp } from '@/store/AppContext';
import { askReminderPermission, syncReminders } from '@/utils/reminders';

export default function ParentSettingsScreen() {
  const { family, activeChild, saveReminder, resetState, hasPin, lockParent } = useApp();
  const [time, setTime] = useState(family.remindTime);
  const [message, setMessage] = useState('');
  const [working, setWorking] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);
  const validTime = /^([01]\d|2[0-3]):[0-5]\d$/.test(time);

  const updateReminder = async (enabled: boolean) => {
    if (enabled && !validTime) return setMessage('请填写有效的时间，例如 19:30。');
    setWorking(true);
    setMessage('');
    try {
      if (enabled && !(await askReminderPermission())) {
        setMessage('请在手机的系统设置里允许小小万物发送通知。');
        return;
      }
      const remindTime = validTime ? time : family.remindTime;
      await syncReminders({ ...family, reminder: enabled, remindTime });
      saveReminder(enabled, remindTime);
      setMessage(enabled ? '提醒已保存，每个学习日按此时间通知。' : '学习提醒已关闭。');
    } catch {
      setMessage('学习提醒未能更新，请重试。');
    } finally {
      setWorking(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.title}>{Copy.settings}</Text>
      {Platform.OS !== 'web' && activeChild && (
        <>
          <View style={styles.row}>
            <Text>{Copy.reminder}</Text>
            <Switch accessibilityLabel={Copy.reminder} value={family.reminder} disabled={working} onValueChange={updateReminder} />
          </View>
          <View style={styles.row}>
            <Text>提醒时间</Text>
            <TextInput style={styles.input} accessibilityLabel="提醒时间" value={time} onChangeText={setTime}
              placeholder="19:30" maxLength={5} />
            <Button title="保存时间" variant="secondary" disabled={working || time === family.remindTime}
              onPress={() => {
                if (!validTime) return setMessage('请填写有效的时间，例如 19:30。');
                if (family.reminder) void updateReminder(true);
                else {
                  saveReminder(false, time);
                  setMessage('提醒时间已保存。');
                }
              }} />
          </View>
        </>
      )}
      {Platform.OS !== 'web' && (
        <Button title={hasPin ? '修改家长密码' : '设置家长密码'} variant="secondary"
          onPress={() => router.push({ pathname: '/parent/pin', params: { setup: '1' } })} />
      )}
      {hasPin && (
        <Button title="锁定家长空间" variant="secondary" onPress={() => { lockParent(); router.dismissTo('/'); }} />
      )}
      <Text style={styles.note}>孩子档案、学习记录和照片保存在这台设备上。卸载前请保留需要的记录。</Text>
      {message ? <Text style={styles.note} accessibilityRole="alert">{message}</Text> : null}

      {!confirmReset ? (
        <Button title={Copy.reset} variant="ghost" onPress={() => setConfirmReset(true)} />
      ) : (
        <>
          <Text style={styles.warning}>清除后会删除本机的孩子档案、计划、收藏和学习记录。</Text>
          <Button title={Copy.confirmReset} disabled={working}
            onPress={async () => {
              setWorking(true);
              try {
                await resetState();
                router.dismissTo('/');
              } catch {
                setMessage('本机数据未能清除，请重试。');
                setWorking(false);
              }
            }} />
          <Button title={Copy.cancel} variant="ghost" onPress={() => setConfirmReset(false)} />
        </>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 22, paddingBottom: 100, gap: 12 },
  title: { fontSize: 22, fontWeight: '700', color: Colors.text, marginBottom: 6 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6, backgroundColor: Colors.surface, borderRadius: 16, padding: 12 },
  input: { minWidth: 54, padding: 6, fontSize: 16, color: Colors.text },
  note: { color: Colors.muted, lineHeight: 21 },
  warning: { color: Colors.danger, lineHeight: 21 },
});
