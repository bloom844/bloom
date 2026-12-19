import { useBloomActions } from '@/features/bloom/hooks/use-bloom-actions';
import { useBloomNavigate } from '@/features/bloom/hooks/use-bloom-navigate';
import { useWeekSummaries } from '@/features/bloom/hooks/use-bloom-data';
import { useBloomStore } from '@/features/bloom/store/bloom-store';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import { addDays, formatWeekRange, todayKey } from '@/features/bloom/utils/date';
import { startOfSundayWeek, totalCompletions } from '@/features/bloom/utils/display';

export function useHabitsScreen() {
  const today = todayKey();
  const habits = useBloomStore((state) => state.habits);
  const showHabitStats = useBloomUiStore((state) => state.showHabitStats);
  const toggleHabitStats = useBloomUiStore((state) => state.toggleHabitStats);
  const weekStartOffset = useBloomUiStore((state) => state.weekStartOffset);
  const shiftWeek = useBloomUiStore((state) => state.shiftWeek);
  const openSheet = useBloomUiStore((state) => state.openSheet);
  const { tickHabit } = useBloomActions();
  const { goToCalendarDay } = useBloomNavigate();

  const weekStart = addDays(startOfSundayWeek(today), weekStartOffset * 7);
  const weekSummary = useWeekSummaries(weekStart);

  const doneTodayCount = habits.filter((habit) => (habit.logs[today] ?? 0) > 0).length;
  const maxStreak = habits.reduce((highest, habit) => Math.max(highest, habit.streak), 0);
  const completions = totalCompletions(habits);

  function openAddHabit() {
    openSheet('add-habit');
  }

  function openHabitSheet(id: string) {
    openSheet('habit', id);
  }

  function viewToday() {
    goToCalendarDay(today);
  }

  return {
    today,
    habits,
    doneTodayCount,
    maxStreak,
    completions,
    weekSummary,
    weekLabel: formatWeekRange(weekStart),
    showHabitStats,
    toggleHabitStats,
    shiftWeek,
    tickHabit,
    openAddHabit,
    openHabitSheet,
    viewToday,
  };
}
