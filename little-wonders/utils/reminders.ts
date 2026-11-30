import { Platform } from 'react-native';

import { type Family } from '../store/model';
import { addDays, dateKey, isStudy } from './date';

const CHANNEL_ID = 'study-reminders';
const PREFIX = 'little-wonders-study-';
let pending = Promise.resolve();

export async function askReminderPermission() {
  if (Platform.OS === 'web') return false;
  const api = await import('expo-notifications');
  if (Platform.OS === 'android') {
    await api.setNotificationChannelAsync(CHANNEL_ID, {
      name: '学习提醒',
      importance: api.AndroidImportance.DEFAULT,
    });
  }
  const { granted } = await api.getPermissionsAsync();
  return granted || (await api.requestPermissionsAsync()).granted;
}

export function syncReminders(family: Family) {
  if (Platform.OS === 'web') return Promise.resolve();

  const run = async () => {
    const api = await import('expo-notifications');
    const current = (await api.getAllScheduledNotificationsAsync())
      .filter((item) => item.content.data?.source === CHANNEL_ID);
    const wanted = new Map<string, Date>();
    if (family.reminder && (await api.getPermissionsAsync()).granted) {
      const now = new Date();
      const [hours, minutes] = family.remindTime.split(':').map(Number);
      for (let offset = 0; offset < 30; offset++) {
        const day = addDays(dateKey(now), offset);
        if (!family.children.some((child) => child.startedOn <= day && isStudy(day, child))) continue;
        const [year, month, date] = day.split('-').map(Number);
        const localTime = new Date(year, month - 1, date, hours, minutes);
        if (localTime > now) wanted.set(`${PREFIX}${localTime.getTime()}`, localTime);
      }
    }

    for (const scheduled of current) {
      if (wanted.has(scheduled.identifier)) wanted.delete(scheduled.identifier);
      else await api.cancelScheduledNotificationAsync(scheduled.identifier);
    }
    for (const [identifier, date] of wanted) {
      await api.scheduleNotificationAsync({
        identifier,
        content: { title: '小小万物', body: '今天的探索可以开始啦。', data: { source: CHANNEL_ID } },
        trigger: { type: api.SchedulableTriggerInputTypes.DATE, date, channelId: CHANNEL_ID },
      });
    }
  };

  pending = pending.catch(() => {}).then(run);
  return pending;
}
