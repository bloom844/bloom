import { BloomEventSheet } from '@/features/bloom/components/bloom-event-sheet';
import { BloomHabitSheet } from '@/features/bloom/components/bloom-habit-sheet';
import { BloomRoutineSheet } from '@/features/bloom/components/bloom-routine-sheet';
import { BloomSortSheet } from '@/features/bloom/components/bloom-sort-sheet';
import { BloomStepSheet } from '@/features/bloom/components/bloom-step-sheet';
import { BloomTaskSheet } from '@/features/bloom/components/bloom-task-sheet';
import { useBloomStore } from '@/features/bloom/store/bloom-store';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import { todayKey } from '@/features/bloom/utils/date';

/** Root-mounted orchestrator for every add/edit sheet, so any screen can open one. */
export function BloomSheets() {
  const sheet = useBloomUiStore((state) => state.sheet);
  const editingID = useBloomUiStore((state) => state.editingID);
  const parentRoutineID = useBloomUiStore((state) => state.parentRoutineID);
  const selectedDate = useBloomUiStore((state) => state.selectedDate);
  const activeRoutineType = useBloomUiStore((state) => state.activeRoutineType);
  const closeSheet = useBloomUiStore((state) => state.closeSheet);

  const tasks = useBloomStore((state) => state.tasks);
  const habits = useBloomStore((state) => state.habits);
  const routines = useBloomStore((state) => state.routines);
  const events = useBloomStore((state) => state.events);

  const task = sheet === 'task' ? (tasks.find((item) => item.id === editingID) ?? null) : null;
  const habit = sheet === 'habit' ? (habits.find((item) => item.id === editingID) ?? null) : null;
  const routine = sheet === 'routine' ? (routines.find((item) => item.id === editingID) ?? null) : null;
  const event = sheet === 'event' ? (events.find((item) => item.id === editingID) ?? null) : null;
  const routineForStep = routines.find((item) => item.id === parentRoutineID) ?? null;
  const step =
    sheet === 'step' ? (routineForStep?.steps.find((item) => item.id === editingID) ?? null) : null;

  return (
    <>
      <BloomTaskSheet isOpen={sheet === 'task' || sheet === 'add-task'} task={task} onClose={closeSheet} />
      <BloomHabitSheet isOpen={sheet === 'habit' || sheet === 'add-habit'} habit={habit} onClose={closeSheet} />
      <BloomEventSheet
        isOpen={sheet === 'event' || sheet === 'add-event'}
        event={event}
        defaultDate={selectedDate || todayKey()}
        onClose={closeSheet}
      />
      <BloomRoutineSheet
        isOpen={sheet === 'routine' || sheet === 'add-routine'}
        routine={routine}
        defaultType={activeRoutineType}
        onClose={closeSheet}
      />
      <BloomStepSheet
        isOpen={sheet === 'step' || sheet === 'add-step'}
        step={step}
        routineID={parentRoutineID}
        onClose={closeSheet}
      />
      <BloomSortSheet isOpen={sheet === 'sort'} onClose={closeSheet} />
    </>
  );
}
