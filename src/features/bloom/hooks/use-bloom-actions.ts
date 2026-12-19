import { useBloomStore } from '@/features/bloom/store/bloom-store';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import type { BloomHabit, BloomTask } from '@/features/bloom/types/bloom';
import { todayKey } from '@/features/bloom/utils/date';

/**
 * Shared completion actions. Every surface (Home, Habits, Tasks, Calendar, routine runner)
 * goes through these so the success haptic and the celebration card behave identically.
 */
export function useBloomActions() {
  const toggleTask = useBloomStore((state) => state.toggleTask);
  const incrementHabit = useBloomStore((state) => state.incrementHabit);
  const toggleHabitDone = useBloomStore((state) => state.toggleHabitDone);
  const toggleRoutineStep = useBloomStore((state) => state.toggleRoutineStep);
  const triggerCelebration = useBloomUiStore((state) => state.triggerCelebration);

  function completeTask(task: BloomTask) {
    toggleTask(task.id);
    if (!task.done) triggerCelebration({ title: task.title, kind: 'task' });
  }

  /** One tap on a habit circle: advances a counter habit by one, toggles a once-a-day habit. */
  function tickHabit(habit: BloomHabit, day?: string) {
    const targetDay = day ?? todayKey();
    const current = habit.logs[targetDay] ?? 0;
    if (habit.target <= 1) {
      toggleHabitDone(habit.id, targetDay);
      if (current < habit.target) triggerCelebration({ title: habit.name, kind: 'habit' });
      return;
    }
    incrementHabit(habit.id, targetDay);
    if (current < habit.target && current + 1 >= habit.target) {
      triggerCelebration({ title: habit.name, kind: 'habit' });
    }
  }

  /** Fills a habit to its full target (or clears it when it is already complete). */
  function completeHabit(habit: BloomHabit, day?: string) {
    const targetDay = day ?? todayKey();
    const current = habit.logs[targetDay] ?? 0;
    const complete = current >= habit.target;
    toggleHabitDone(habit.id, targetDay);
    if (!complete) triggerCelebration({ title: habit.name, kind: 'habit' });
  }

  /** Ticks or unticks a routine step; celebrates when the last open step of the day closes. */
  function tickStep(routineID: string, stepID: string, done: boolean, day?: string) {
    const targetDay = day ?? todayKey();
    toggleRoutineStep(routineID, stepID, targetDay);
    if (done) return;
    const routine = useBloomStore.getState().routines.find((item) => item.id === routineID);
    if (!routine) return;
    const completed = new Set([...(routine.completion[targetDay] ?? []), stepID]);
    const allDone = routine.steps.length > 0 && routine.steps.every((step) => completed.has(step.id));
    if (allDone) triggerCelebration({ title: `${routine.name} complete`, kind: 'routine' });
  }

  return { completeTask, tickHabit, completeHabit, tickStep, triggerCelebration };
}
