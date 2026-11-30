import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useContext, useEffect, useState } from 'react';

import Copy from '@/constants/Copy';

export type RecordItem = {
  stage: string;
  note: string;
  date: string;
};

export type AppState = {
  name: string;
  age: number;
  done: number[];
  days: number[];
  holidays: boolean;
  vacations: boolean;
  minutes: number;
  restDates: number[];
  selectedDay: number;
  records: RecordItem[];
  favorite: boolean;
  reminder: boolean;
  remindTime: string;
  vacationStart: string;
  vacationEnd: string;
  child: number;
  photo: string | null;
  onboarded: boolean;
};

const STORAGE_KEY = 'little-wonders-state-v1';

export const defaultState: AppState = {
  name: Copy.defaultChildName,
  age: 6,
  done: [],
  days: [1, 2, 3, 4, 5],
  holidays: true,
  vacations: true,
  minutes: 15,
  restDates: [5],
  selectedDay: 5,
  records: [],
  favorite: true,
  reminder: true,
  remindTime: '19:30',
  vacationStart: '2026-07-01',
  vacationEnd: '2026-08-31',
  child: 0,
  photo: null,
  onboarded: false,
};

type AppContextType = {
  state: AppState;
  setState: React.Dispatch<React.SetStateAction<AppState>>;
  saveState: (patch: Partial<AppState>) => void;
  resetState: () => void;
  completeTask: (task: number) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (raw) {
          try {
            const parsed = JSON.parse(raw);
            setState((s) => ({ ...s, ...parsed }));
          } catch {}
        }
      })
      .finally(() => setReady(true));
  }, []);

  useEffect(() => {
    if (ready) {
      AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state, ready]);

  const saveState = (patch: Partial<AppState>) => {
    setState((s) => ({ ...s, ...patch }));
  };

  const resetState = () => {
    setState(defaultState);
  };

  const completeTask = (task: number) => {
    setState((s) => ({
      ...s,
      done: s.done.includes(task) ? s.done : [...s.done, task],
    }));
  };

  if (!ready) return null;

  return (
    <AppContext.Provider value={{ state, setState, saveState, resetState, completeTask }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
