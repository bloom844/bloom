export type RemindersPermission = 'granted' | 'denied' | 'undetermined' | 'unavailable';

export interface ReminderPayload {
  kind: 'habit' | 'task';
  id: string;
  date?: string;
}
