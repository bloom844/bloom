import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

import type { BloomHabit, BloomTask } from '@/features/bloom/types/bloom';
import type { ReminderPayload, RemindersPermission } from '@/features/bloom/types/reminders';
import { formatTime, fromDateKey, timeToMinutes } from '@/features/bloom/utils/date';

const CHANNEL_ID = 'bloom-reminders';
const HABIT_PREFIX = 'bloom-habit-';
const TASK_PREFIX = 'bloom-task-';
const BLOOM_PREFIX = 'bloom-';

interface DesiredReminder {
  id: string;
  title: string;
  body: string;
  data: ReminderPayload;
  trigger: Notifications.DailyTriggerInput | Notifications.DateTriggerInput;
}

let configurePromise: Promise<void> | null = null;
let syncQueue: Promise<void> = Promise.resolve();

const serialize = (run: () => Promise<void>): Promise<void> => {
  syncQueue = syncQueue.then(run, run).catch(() => undefined);
  return syncQueue;
};

export const configureReminders = (): Promise<void> => {
  if (Platform.OS === 'web') return Promise.resolve();
  if (configurePromise) return configurePromise;
  Notifications.setNotificationHandler({
    handleNotification: async () => ({
      shouldShowBanner: true,
      shouldShowList: true,
      shouldPlaySound: true,
      shouldSetBadge: false,
    }),
  });
  const channelSetup =
    Platform.OS === 'android'
      ? Notifications.setNotificationChannelAsync(CHANNEL_ID, {
          name: 'Gentle reminders',
          description: 'Daily habit nudges and task reminders',
          importance: Notifications.AndroidImportance.DEFAULT,
        }).catch(() => undefined)
      : Promise.resolve();
  configurePromise = channelSetup.then(() => undefined);
  return configurePromise;
};

const readPermission = (settings: Notifications.NotificationPermissionsStatus): RemindersPermission => {
  const iosStatus = settings.ios?.status;
  const iosAllowed =
    iosStatus === Notifications.IosAuthorizationStatus.AUTHORIZED ||
    iosStatus === Notifications.IosAuthorizationStatus.PROVISIONAL ||
    iosStatus === Notifications.IosAuthorizationStatus.EPHEMERAL;
  if (settings.granted || iosAllowed) return 'granted';
  if (settings.status === 'denied') return 'denied';
  return 'undetermined';
};

export const getRemindersPermission = async (): Promise<RemindersPermission> => {
  if (Platform.OS === 'web') return 'unavailable';
  try {
    const settings = await Notifications.getPermissionsAsync();
    return readPermission(settings);
  } catch {
    return 'unavailable';
  }
};

export const requestRemindersPermission = async (): Promise<RemindersPermission> => {
  if (Platform.OS === 'web') return 'unavailable';
  await configureReminders();
  const current = await getRemindersPermission();
  if (current === 'granted') return 'granted';
  if (current === 'unavailable') return 'unavailable';
  try {
    const result = await Notifications.requestPermissionsAsync({
      ios: { allowAlert: true, allowBadge: false, allowSound: true },
      android: {},
    });
    return readPermission(result);
  } catch {
    return 'denied';
  }
};

const habitReminder = (habit: BloomHabit): DesiredReminder | null => {
  const minutes = timeToMinutes(habit.reminder);
  if (!Number.isFinite(minutes) || minutes < 0 || minutes >= 24 * 60) return null;
  return {
    id: `${HABIT_PREFIX}${habit.id}`,
    title: habit.name,
    body: habit.note.trim() || 'A gentle moment to check in today.',
    data: { kind: 'habit', id: habit.id },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: Math.floor(minutes / 60),
      minute: minutes % 60,
      channelId: CHANNEL_ID,
    },
  };
};

const taskReminder = (task: BloomTask, now: number): DesiredReminder | null => {
  if (task.done) return null;
  const minutes = timeToMinutes(task.time);
  if (!Number.isFinite(minutes) || minutes < 0 || minutes >= 24 * 60) return null;
  const when = fromDateKey(task.dueDate);
  when.setHours(Math.floor(minutes / 60), minutes % 60, 0, 0);
  if (when.getTime() <= now) return null;
  return {
    id: `${TASK_PREFIX}${task.id}`,
    title: task.title,
    body: `Due at ${formatTime(task.time)}.`,
    data: { kind: 'task', id: task.id, date: task.dueDate },
    trigger: {
      type: Notifications.SchedulableTriggerInputTypes.DATE,
      date: when,
      channelId: CHANNEL_ID,
    },
  };
};

export const buildReminders = (habits: BloomHabit[], tasks: BloomTask[], now: number): DesiredReminder[] => {
  const habitItems = habits
    .map(habitReminder)
    .filter((item): item is DesiredReminder => item !== null);
  const taskItems = tasks
    .map((task) => taskReminder(task, now))
    .filter((item): item is DesiredReminder => item !== null);
  return [...habitItems, ...taskItems];
};

export const syncReminders = (input: {
  enabled: boolean;
  permission: RemindersPermission | null;
  habits: BloomHabit[];
  tasks: BloomTask[];
}): Promise<void> => {
  if (Platform.OS === 'web') return Promise.resolve();
  return serialize(async () => {
    await configureReminders();
    const permission = await getRemindersPermission();
    const desired =
      input.enabled && permission === 'granted' ? buildReminders(input.habits, input.tasks, Date.now()) : [];
    const scheduled = await Notifications.getAllScheduledNotificationsAsync();
    const bloomScheduled = scheduled.filter((request) => request.identifier.startsWith(BLOOM_PREFIX));
    const desiredIDs = new Set(desired.map((item) => item.id));
    for (const request of bloomScheduled) {
      if (desiredIDs.has(request.identifier)) continue;
      await Notifications.cancelScheduledNotificationAsync(request.identifier).catch(() => undefined);
    }
    for (const item of desired) {
      await Notifications.scheduleNotificationAsync({
        identifier: item.id,
        content: {
          title: item.title,
          body: item.body,
          sound: 'default',
          data: { ...item.data },
        },
        trigger: item.trigger,
      }).catch(() => undefined);
    }
  });
};

export const readReminderPayload = (data: unknown): ReminderPayload | null => {
  if (!data || typeof data !== 'object') return null;
  const record = data as Record<string, unknown>;
  const kind = record.kind;
  const id = record.id;
  if (kind !== 'habit' && kind !== 'task') return null;
  if (typeof id !== 'string' || id.length === 0) return null;
  const date = typeof record.date === 'string' ? record.date : undefined;
  return { kind, id, date };
};
