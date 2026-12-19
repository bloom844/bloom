import { useBloomActions } from '@/features/bloom/hooks/use-bloom-actions';
import { useBloomStore } from '@/features/bloom/store/bloom-store';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import { ROUTINE_TYPES } from '@/features/bloom/types/bloom';
import { todayKey } from '@/features/bloom/utils/date';

export function useRoutinesScreen() {
  const today = todayKey();
  const routines = useBloomStore((state) => state.routines);
  const activeRoutineType = useBloomUiStore((state) => state.activeRoutineType);
  const setActiveRoutineType = useBloomUiStore((state) => state.setActiveRoutineType);
  const openSheet = useBloomUiStore((state) => state.openSheet);
  const openRunner = useBloomUiStore((state) => state.openRunner);
  const { tickStep } = useBloomActions();

  const routine = routines.find((item) => item.type === activeRoutineType) ?? null;
  const steps = routine ? [...routine.steps].sort((a, b) => a.time.localeCompare(b.time)) : [];
  const completedIDs = routine ? (routine.completion[today] ?? []) : [];
  const completedCount = steps.filter((step) => completedIDs.includes(step.id)).length;
  const nextOpenIndex = steps.findIndex((step) => !completedIDs.includes(step.id));
  const activeLabel = ROUTINE_TYPES.find((meta) => meta.type === activeRoutineType)?.label ?? 'Morning';

  function startRoutine() {
    if (!routine) return;
    openRunner(routine.id, nextOpenIndex >= 0 ? nextOpenIndex : 0);
  }

  function openAddStep() {
    if (!routine) return;
    openSheet('add-step', null, routine.id);
  }

  function openEditRoutine() {
    if (!routine) return;
    openSheet('routine', routine.id);
  }

  function openNewRoutine() {
    openSheet('add-routine');
  }

  function openStepSheet(stepID: string) {
    if (!routine) return;
    openSheet('step', stepID, routine.id);
  }

  function stepCountFor(type: string): number {
    return routines.find((item) => item.type === type)?.steps.length ?? 0;
  }

  return {
    today,
    routine,
    routines,
    steps,
    completedIDs,
    completedCount,
    activeRoutineType,
    activeLabel,
    setActiveRoutineType,
    stepCountFor,
    startRoutine,
    tickStep,
    openAddStep,
    openEditRoutine,
    openNewRoutine,
    openStepSheet,
  };
}
