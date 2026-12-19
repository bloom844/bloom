import { create } from 'zustand';

import type { RemindersUiState } from '@/features/bloom/types/reminders-store';

export const useRemindersUiStore = create<RemindersUiState>()((set) => ({
  permission: null,
  setPermission: (permission) => set({ permission }),
}));
