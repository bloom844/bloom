import { Linking } from 'react-native';
import { Presets } from 'react-native-pulsar';

import { useBloomStore } from '@/features/bloom/store/bloom-store';
import { useRemindersUiStore } from '@/features/bloom/store/reminders-store';
import { getRemindersPermission, requestRemindersPermission } from '@/features/bloom/utils/reminders';

export const useRemindersCard = (): {
  enabled: boolean;
  permission: string | null;
  habitCount: number;
  taskCount: number;
  toggle: (next: boolean) => Promise<void>;
  openSettings: () => void;
} => {
  const enabled = useBloomStore((state) => state.remindersEnabled);
  const setRemindersEnabled = useBloomStore((state) => state.setRemindersEnabled);
  const habits = useBloomStore((state) => state.habits);
  const tasks = useBloomStore((state) => state.tasks);
  const permission = useRemindersUiStore((state) => state.permission);
  const setPermission = useRemindersUiStore((state) => state.setPermission);

  const toggle = async (next: boolean): Promise<void> => {
    if (!next) {
      setRemindersEnabled(false);
      return;
    }
    const result = await requestRemindersPermission();
    setPermission(result);
    setRemindersEnabled(result === 'granted');
  };

  const openSettings = (): void => {
    Presets.System.selection();
    Linking.openSettings();
    getRemindersPermission().then(setPermission);
  };

  return {
    enabled,
    permission,
    habitCount: habits.length,
    taskCount: tasks.filter((task) => !task.done).length,
    toggle,
    openSettings,
  };
};
