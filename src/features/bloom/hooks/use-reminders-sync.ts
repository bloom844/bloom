import { useEffect } from 'react';
import { AppState } from 'react-native';

import { useBloomStore } from '@/features/bloom/store/bloom-store';
import { useRemindersUiStore } from '@/features/bloom/store/reminders-store';
import { configureReminders, getRemindersPermission, syncReminders } from '@/features/bloom/utils/reminders';

export const useRemindersSync = (): void => {
  const hydrated = useBloomStore((state) => state.hydrated);
  const remindersEnabled = useBloomStore((state) => state.remindersEnabled);
  const habits = useBloomStore((state) => state.habits);
  const tasks = useBloomStore((state) => state.tasks);
  const setPermission = useRemindersUiStore((state) => state.setPermission);

  useEffect(() => {
    configureReminders();
    getRemindersPermission().then(setPermission);
    const subscription = AppState.addEventListener('change', (next) => {
      if (next !== 'active') return;
      getRemindersPermission().then(setPermission);
    });
    return () => subscription.remove();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    let cancelled = false;
    getRemindersPermission().then((next) => {
      if (cancelled) return;
      setPermission(next);
      syncReminders({ enabled: remindersEnabled, permission: next, habits, tasks });
    });
    return () => {
      cancelled = true;
    };
  }, [hydrated, remindersEnabled, habits, tasks]);
};
