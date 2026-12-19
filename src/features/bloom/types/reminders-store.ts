import type { RemindersPermission } from '@/features/bloom/types/reminders';

export interface RemindersUiState {
  permission: RemindersPermission | null;
  setPermission: (permission: RemindersPermission | null) => void;
}
