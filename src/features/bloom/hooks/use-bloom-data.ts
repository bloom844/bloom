import type { BloomHabit } from '@/features/bloom/types/bloom';
import { useBloomStore } from '@/features/bloom/store/bloom-store';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import { addDays, todayKey } from '@/features/bloom/utils/date';

export function useToday(): string {
  return todayKey();
}

export function useCalendarSelection(): { today: string; selectedDate: string; setSelectedDate: (key: string) => void } {
  const today = todayKey();
  const selected = useBloomUiStore((state) => state.selectedDate);
  const setSelectedDate = useBloomUiStore((state) => state.setSelectedDate);
  return { today, selectedDate: selected || today, setSelectedDate };
}

export function useHabitDay(habitID: string, day: string): number {
  return useBloomStore((state) => {
    const habit = state.habits.find((item) => item.id === habitID);
    return habit?.logs[day] ?? 0;
  });
}

export function habitDoneOn(habit: BloomHabit, day: string): boolean {
  return (habit.logs[day] ?? 0) >= Math.max(1, habit.target);
}

export function useWeekProgress(day: string): { completed: number; total: number } {
  const habits = useBloomStore((state) => state.habits);
  let completed = 0;
  for (const habit of habits) {
    if (habitDoneOn(habit, day)) completed += 1;
  }
  return { completed, total: habits.length };
}

export function useWeekSummaries(startKey: string): { day: string; completed: number; total: number; ratio: number }[] {
  const habits = useBloomStore((state) => state.habits);
  return Array.from({ length: 7 }, (_, index) => {
    const day = addDays(startKey, index);
    let completed = 0;
    for (const habit of habits) {
      if (habitDoneOn(habit, day)) completed += 1;
    }
    const total = habits.length;
    return { day, completed, total, ratio: total > 0 ? completed / total : 0 };
  });
}
