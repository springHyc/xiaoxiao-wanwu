import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Crypto from 'expo-crypto';
import * as SecureStore from 'expo-secure-store';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { AppState as NativeAppState, Platform } from 'react-native';

import { ageFromBirthday, dateKey } from '@/utils/date';
import { removeObservationPhoto } from '@/utils/observationPhoto';
import { syncReminders } from '@/utils/reminders';
import {
  changeRestDate, emptyFamily, migrateFamily, newChild, recordTask, scheduleCourse,
  type Child, type Family, type Observation,
} from './model';

const STORAGE_KEY = 'little-wonders-state-v1';
const PIN_KEY = 'little-wonders-parent-pin';

type ProfileInput = Pick<Child, 'name' | 'age' | 'birthday' | 'school'>;
type AppContextType = {
  ready: boolean;
  state: Child;
  family: Family;
  activeChild: Child | undefined;
  today: string;
  planDate: string;
  selectPlanDate: (date: string | null) => void;
  setRestDate: (date: string, rest: boolean) => void;
  saveState: (patch: Partial<Child>) => void;
  saveProfile: (input: ProfileInput, id?: string) => void;
  selectChild: (id: string) => void;
  addObservation: (record: Observation) => void;
  toggleFavorite: (courseId: string) => void;
  addCourseToPlan: (date: string, courseId: string, mode: 'postpone' | 'replace') => void;
  completeTask: (courseId: string, task: number, date?: string) => void;
  saveReminder: (reminder: boolean, time?: string) => void;
  resetState: () => Promise<void>;
  pinReady: boolean;
  hasPin: boolean;
  parentUnlocked: boolean;
  setParentPin: (pin: string) => Promise<void>;
  unlockParent: (pin: string) => boolean;
  lockParent: () => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [family, setFamily] = useState(emptyFamily);
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState(() => dateKey());
  const [selectedDate, selectPlanDate] = useState<string | null>(null);
  const [pin, setPin] = useState<string | null>(null);
  const [pinReady, setPinReady] = useState(Platform.OS === 'web');
  const [parentUnlocked, setParentUnlocked] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const updateToday = () => {
      const now = new Date();
      setToday(dateKey(now));
      clearTimeout(timer);
      const midnight = new Date(now);
      midnight.setHours(24, 0, 0, 0);
      timer = setTimeout(updateToday, midnight.getTime() - now.getTime());
    };
    updateToday();
    const subscription = NativeAppState.addEventListener('change', (status) => {
      if (status === 'active') updateToday();
      if (status === 'background') setParentUnlocked(false);
    });
    return () => {
      clearTimeout(timer);
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => { if (raw) setFamily(migrateFamily(JSON.parse(raw), dateKey())); })
      .catch((error) => console.warn('Failed to load local data:', error))
      .finally(() => setReady(true));

    if (Platform.OS !== 'web') {
      SecureStore.getItemAsync(PIN_KEY)
        .then(setPin)
        .catch((error) => console.warn('Failed to load the parent PIN:', error))
        .finally(() => setPinReady(true));
    }
  }, []);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(family))
        .catch((error) => console.warn('Failed to save local data:', error));
      syncReminders(family).catch((error) => console.warn('Failed to update local notifications:', error));
    }
  }, [family, ready, today]);

  const activeChild = family.children.find((child) => child.id === family.activeId) ?? family.children[0];
  const state = activeChild ? {
    ...activeChild,
    age: activeChild.birthday ? ageFromBirthday(activeChild.birthday) ?? activeChild.age : activeChild.age,
  } : newChild('', { name: '', age: 6, school: 'primary' }, today);

  const update = (fn: (child: Child) => Child) => {
    if (!activeChild) return;
    setFamily((current) => ({
      ...current,
      children: current.children.map((child) => child.id === activeChild.id ? fn(child) : child),
    }));
  };

  const saveProfile = (input: ProfileInput, id?: string) => {
    const childId = id ?? Crypto.randomUUID();
    setFamily((current) => ({
      ...current,
      activeId: childId,
      children: id
        ? current.children.map((child) => child.id === id ? { ...child, ...input } : child)
        : [...current.children, newChild(childId, input, dateKey())],
    }));
    selectPlanDate(null);
  };

  const selectChild = (id: string) => {
    setFamily((current) => ({ ...current, activeId: id }));
    selectPlanDate(null);
  };

  const setParentPin = async (value: string) => {
    await SecureStore.setItemAsync(PIN_KEY, value);
    setPin(value);
    setParentUnlocked(true);
  };

  const unlockParent = (value: string) => {
    if (pin !== value) return false;
    setParentUnlocked(true);
    return true;
  };

  const resetState = async () => {
    if (pin) await SecureStore.deleteItemAsync(PIN_KEY);
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(emptyFamily));
    for (const child of family.children) {
      for (const record of child.records) {
        try {
          removeObservationPhoto(record.photo);
        } catch (error) {
          console.warn('Failed to remove a local observation photo:', error);
        }
      }
    }
    setPin(null);
    setParentUnlocked(false);
    setFamily(emptyFamily);
    selectPlanDate(null);
  };

  return (
    <AppContext.Provider value={{
      ready, state, family, activeChild, today, planDate: selectedDate ?? today, selectPlanDate,
      saveProfile, selectChild, resetState, setParentPin, unlockParent, pinReady,
      hasPin: pin !== null, parentUnlocked, lockParent: () => setParentUnlocked(false),
      saveState: (patch) => update((child) => ({ ...child, ...patch })),
      setRestDate: (date, rest) => update((child) => changeRestDate(child, date, rest)),
      addObservation: (record) => update((child) => ({ ...child, records: [...child.records, record] })),
      toggleFavorite: (courseId) => update((child) => ({
        ...child,
        favorites: child.favorites.includes(courseId)
          ? child.favorites.filter((id) => id !== courseId)
          : [...child.favorites, courseId],
      })),
      addCourseToPlan: (date, courseId, mode) => update((child) => scheduleCourse({ ...child, age: state.age }, date, courseId, mode)),
      completeTask: (courseId, task, date = dateKey()) => update((child) =>
        recordTask({ ...child, age: state.age }, courseId, date, task)),
      saveReminder: (reminder, time) => setFamily((current) => ({
        ...current, reminder, remindTime: time ?? current.remindTime,
      })),
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
