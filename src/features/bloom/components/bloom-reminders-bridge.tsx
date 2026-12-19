import { useReminderResponse } from '@/features/bloom/hooks/use-reminder-response';
import { useRemindersSync } from '@/features/bloom/hooks/use-reminders-sync';

export function BloomRemindersBridge() {
  useRemindersSync();
  useReminderResponse();
  return null;
}
