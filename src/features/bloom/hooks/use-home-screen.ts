import { useBloomActions } from '@/features/bloom/hooks/use-bloom-actions';
import { useBloomNavigate } from '@/features/bloom/hooks/use-bloom-navigate';
import { useBloomStore } from '@/features/bloom/store/bloom-store';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import type { BloomHabit, BloomTask } from '@/features/bloom/types/bloom';
import { addDays, todayKey } from '@/features/bloom/utils/date';

const PRIORITY_ORDER: Record<BloomTask['priority'], number> = { High: 0, Medium: 1, Low: 2 };

function computeDayStreak(habits: BloomHabit[], today: string): number {
  if (habits.length === 0) return 0;
  let streak = 0;
  for (let offset = 0; offset < 365; offset += 1) {
    const day = addDays(today, -offset);
    const kept = habits.some((habit) => (habit.logs[day] ?? 0) > 0);
    if (kept) {
      streak += 1;
      continue;
    }
    if (offset === 0) continue;
    break;
  }
  return streak;
}

export function useHomeScreen() {
  const today = todayKey();
  const tasks = useBloomStore((state) => state.tasks);
  const habits = useBloomStore((state) => state.habits);
  const openSheet = useBloomUiStore((state) => state.openSheet);
  const { completeTask, tickHabit } = useBloomActions();
  const { goTo, goToCalendarDay } = useBloomNavigate();

  const todayTasks = tasks.filter((task) => task.dueDate === today).sort((a, b) => a.time.localeCompare(b.time));
  const doneTasksToday = todayTasks.filter((task) => task.done).length;

  const openToday = todayTasks
    .filter((task) => !task.done)
    .sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] || a.time.localeCompare(b.time));
  const openUpcoming = tasks
    .filter((task) => !task.done && task.dueDate > today)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.time.localeCompare(b.time));
  const nextOpenTask = openToday[0] ?? openUpcoming[0] ?? null;
  const focusTask = openToday.length > 0 || openUpcoming.length > 0 || todayTasks.length > 0 ? nextOpenTask : null;
  const allClear = todayTasks.length > 0 && doneTasksToday === todayTasks.length && openUpcoming.length === 0;
  const agendaTasks = [...todayTasks, ...openUpcoming].slice(0, 5);

  const habitsDoneToday = habits.filter((habit) => (habit.logs[today] ?? 0) > 0).length;
  const totalItems = habits.length + todayTasks.length;
  const completedItems = habitsDoneToday + doneTasksToday;
  const progressRatio = totalItems > 0 ? completedItems / totalItems : 0;
  const progressPercent = Math.round(progressRatio * 100);
  const tasksRatio = todayTasks.length > 0 ? doneTasksToday / todayTasks.length : 0;
  const dayStreak = computeDayStreak(habits, today);

  const incompleteHabits = habits.filter((habit) => (habit.logs[today] ?? 0) < habit.target);
  const featureHabit =
    incompleteHabits.find((habit) => habit.icon === 'water') ??
    incompleteHabits[0] ??
    habits.find((habit) => habit.icon === 'water') ??
    habits[0] ??
    null;
  const featureCurrent = featureHabit ? (featureHabit.logs[today] ?? 0) : 0;
  const featureTarget = featureHabit ? featureHabit.target : 0;
  const featureRatio = featureTarget > 0 ? featureCurrent / featureTarget : 0;

  function openTaskSheet(id: string) {
    openSheet('task', id);
  }

  function openAddTask() {
    openSheet('add-task');
  }

  function logFeatureHabit() {
    if (featureHabit) tickHabit(featureHabit);
  }

  return {
    today,
    totalTasksToday: todayTasks.length,
    doneTasksToday,
    tasksRatio,
    agendaTasks,
    focusTask,
    allClear,
    featureHabit,
    featureCurrent,
    featureTarget,
    featureRatio,
    progressRatio,
    progressPercent,
    completedItems,
    totalItems,
    dayStreak,
    habitsDoneToday,
    completeTask,
    openTaskSheet,
    openAddTask,
    logFeatureHabit,
    goToHabits: () => goTo('habits'),
    goToCalendar: () => goToCalendarDay(today),
  };
}
