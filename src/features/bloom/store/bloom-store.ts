import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { zustandStorage } from '@/lib/storage';
import { addDays, todayKey } from '@/features/bloom/utils/date';
import type { BloomEvent, BloomHabit, BloomRoutine, BloomTask, RoutineStep } from '@/features/bloom/types/bloom';
import type { BloomState } from '@/features/bloom/types/bloom-store';

function makeID(prefix: string): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function seedTasks(today: string): BloomTask[] {
  const tomorrow = addDays(today, 1);
  const inTwo = addDays(today, 2);
  const completedDay = addDays(today, -3);
  return [
    {
      id: 'task-design',
      title: 'Finish the design proposal',
      category: 'Work',
      priority: 'High',
      dueDate: today,
      time: '10:00',
      notes: 'Polish the final direction and send it over for review.',
      done: false,
      subtasks: [
        { id: 'sub-design-1', title: 'Refine the visual direction', done: true },
        { id: 'sub-design-2', title: 'Export the presentation', done: false },
      ],
    },
    {
      id: 'task-read',
      title: 'Read 20 pages',
      category: 'Personal',
      priority: 'Medium',
      dueDate: today,
      time: '08:45',
      notes: '',
      done: true,
      completedDate: today,
      subtasks: [],
    },
    {
      id: 'task-workout',
      title: 'Morning workout',
      category: 'Health',
      priority: 'Medium',
      dueDate: today,
      time: '07:30',
      notes: '',
      done: true,
      completedDate: today,
      subtasks: [],
    },
    {
      id: 'task-grocery',
      title: 'Grocery shopping',
      category: 'Personal',
      priority: 'Medium',
      dueDate: tomorrow,
      time: '16:00',
      notes: 'Oats, lemons, olive oil, fresh basil.',
      done: false,
      subtasks: [],
    },
    {
      id: 'task-journal',
      title: 'Evening journaling',
      category: 'Personal',
      priority: 'Low',
      dueDate: tomorrow,
      time: '21:00',
      notes: '',
      done: false,
      subtasks: [],
    },
    {
      id: 'task-trip',
      title: 'Plan weekend trip',
      category: 'Personal',
      priority: 'Medium',
      dueDate: inTwo,
      time: '12:00',
      notes: '',
      done: true,
      completedDate: completedDay,
      subtasks: [],
    },
    {
      id: 'task-invoices',
      title: 'Send monthly invoices',
      category: 'Work',
      priority: 'Medium',
      dueDate: addDays(today, 4),
      time: '11:00',
      notes: '',
      done: true,
      completedDate: addDays(today, -5),
      subtasks: [],
    },
    {
      id: 'task-meal',
      title: 'Plan next week’s meals',
      category: 'Health',
      priority: 'Low',
      dueDate: addDays(today, 3),
      time: '18:00',
      notes: '',
      done: true,
      completedDate: addDays(today, -2),
      subtasks: [],
    },
  ];
}

function habitHistory(today: string, base: number, doneToday: boolean, skips: number[] = []): Record<string, number> {
  const logs: Record<string, number> = {};
  for (let offset = 1; offset <= 28; offset += 1) {
    const day = addDays(today, -offset);
    logs[day] = skips.some((every) => offset % every === 0) ? 0 : base;
  }
  logs[today] = doneToday ? base : 0;
  return logs;
}

function seedHabits(today: string): BloomHabit[] {
  return [
    {
      id: 'habit-water',
      name: 'Drink 8 glasses of water',
      icon: 'water',
      target: 8,
      unit: 'glasses',
      reminder: '09:00',
      note: 'A full glass before every meal.',
      streak: 12,
      logs: { ...habitHistory(today, 8, false, [6]), [today]: 6 },
    },
    {
      id: 'habit-workout',
      name: 'Morning workout',
      icon: 'workout',
      target: 1,
      unit: 'session',
      reminder: '07:30',
      note: 'Even ten minutes counts.',
      streak: 7,
      logs: habitHistory(today, 1, true, [7]),
    },
    {
      id: 'habit-read',
      name: 'Read 20 pages',
      icon: 'book',
      target: 1,
      unit: 'session',
      reminder: '08:45',
      note: '',
      streak: 14,
      logs: habitHistory(today, 1, true, [9]),
    },
    {
      id: 'habit-journal',
      name: 'Evening journaling',
      icon: 'journal',
      target: 1,
      unit: 'entry',
      reminder: '21:00',
      note: 'Three lines are enough.',
      streak: 4,
      logs: habitHistory(today, 1, false, [5]),
    },
    {
      id: 'habit-meditation',
      name: '5 minutes of meditation',
      icon: 'meditation',
      target: 1,
      unit: 'session',
      reminder: '07:10',
      note: '',
      streak: 5,
      logs: habitHistory(today, 1, true, [8]),
    },
    {
      id: 'habit-breakfast',
      name: 'Healthy breakfast',
      icon: 'vitamins',
      target: 1,
      unit: 'meal',
      reminder: '08:00',
      note: '',
      streak: 9,
      logs: habitHistory(today, 1, true, [10]),
    },
  ];
}

function seedRoutines(today: string): BloomRoutine[] {
  const morningStepIDs = ['step-water', 'step-meditate'];
  return [
    {
      id: 'routine-morning',
      type: 'morning',
      name: 'Morning routine',
      headline: 'A positive start',
      description: 'Set the tone for a focused, energized day.',
      steps: [
        { id: 'step-water', title: 'Drink a glass of water', time: '07:00', durationMinutes: 2, note: 'Rehydrate before coffee.' },
        { id: 'step-meditate', title: '5 minutes of meditation', time: '07:10', durationMinutes: 5, note: '' },
        { id: 'step-workout', title: 'Morning workout', time: '07:30', durationMinutes: 20, note: 'Move gently and wake up your body.' },
        { id: 'step-breakfast', title: 'Healthy breakfast', time: '08:00', durationMinutes: 15, note: '' },
        { id: 'step-read', title: 'Read 20 pages', time: '08:45', durationMinutes: 20, note: '' },
        { id: 'step-plan', title: 'Plan your day', time: '09:00', durationMinutes: 5, note: 'Pick your three most important things.' },
      ],
      completion: { [today]: morningStepIDs },
    },
    {
      id: 'routine-work',
      type: 'work',
      name: 'Work routine',
      headline: 'A focused workday',
      description: 'Start clear, work deeply, and close the day gently.',
      steps: [
        { id: 'work-plan', title: 'Review today’s priorities', time: '09:00', durationMinutes: 10, note: '' },
        { id: 'work-deep', title: 'Deep work block', time: '09:30', durationMinutes: 90, note: 'Phone in another room.' },
        { id: 'work-inbox', title: 'Clear the inbox', time: '11:00', durationMinutes: 20, note: '' },
        { id: 'work-walk', title: 'Take a real lunch break', time: '12:30', durationMinutes: 30, note: '' },
        { id: 'work-review', title: 'Wrap up and plan tomorrow', time: '17:00', durationMinutes: 10, note: '' },
      ],
      completion: {},
    },
    {
      id: 'routine-evening',
      type: 'evening',
      name: 'Evening routine',
      headline: 'A softer landing',
      description: 'Unwind slowly and make tomorrow easier.',
      steps: [
        { id: 'eve-tidy', title: 'Tidy the room for 10 minutes', time: '20:00', durationMinutes: 10, note: '' },
        { id: 'eve-journal', title: 'Write three lines in your journal', time: '20:30', durationMinutes: 10, note: '' },
        { id: 'eve-read', title: 'Read something gentle', time: '21:00', durationMinutes: 20, note: '' },
        { id: 'eve-stretch', title: 'Stretch your shoulders and back', time: '21:30', durationMinutes: 5, note: '' },
        { id: 'eve-prep', title: 'Set out tomorrow’s essentials', time: '21:45', durationMinutes: 5, note: '' },
        { id: 'eve-sleep', title: 'Lights out', time: '22:30', durationMinutes: 1, note: '' },
      ],
      completion: {},
    },
  ];
}

function seedEvents(today: string): BloomEvent[] {
  return [
    {
      id: 'event-lunch',
      title: 'Lunch with Sarah',
      date: today,
      time: '12:00',
      note: 'The little café on Willow Street.',
    },
    {
      id: 'event-call',
      title: 'Weekly planning call',
      date: addDays(today, 1),
      time: '10:30',
      note: '',
    },
    {
      id: 'event-market',
      title: 'Farmers market',
      date: addDays(today, 2),
      time: '09:30',
      note: 'Bring the linen tote.',
    },
  ];
}

function createStep(input: { title: string; time: string; durationMinutes?: number; note?: string }): RoutineStep {
  return {
    id: makeID('step'),
    title: input.title,
    time: input.time,
    durationMinutes: input.durationMinutes ?? 5,
    note: input.note ?? '',
  };
}

export const useBloomStore = create<BloomState>()(
  persist(
    (set, get) => ({
      hydrated: false,
      seeded: false,
      tasks: [],
      habits: [],
      routines: [],
      events: [],
      seededDay: '',
      remindersEnabled: false,

      setRemindersEnabled: (value) => set({ remindersEnabled: value }),
      setHydrated: (value) => set({ hydrated: value }),

      ensureSeeded: () => {
        const state = get();
        if (state.seeded) return;
        const today = todayKey();
        set({
          seeded: true,
          seededDay: today,
          tasks: seedTasks(today),
          habits: seedHabits(today),
          routines: seedRoutines(today),
          events: seedEvents(today),
        });
      },

      addTask: (input) =>
        set((state) => ({
          tasks: [
            {
              id: makeID('task'),
              title: input.title.trim(),
              category: input.category,
              priority: input.priority,
              dueDate: input.dueDate,
              time: input.time,
              notes: input.notes?.trim() ?? '',
              done: false,
              subtasks: [],
            },
            ...state.tasks,
          ],
        })),

      updateTask: (id, patch) =>
        set((state) => ({
          tasks: state.tasks.map((task) => (task.id === id ? { ...task, ...patch } : task)),
        })),

      toggleTask: (id, day) =>
        set((state) => {
          const today = day ?? todayKey();
          return {
            tasks: state.tasks.map((task) => {
              if (task.id !== id) return task;
              const done = !task.done;
              return {
                ...task,
                done,
                completedDate: done ? today : undefined,
              };
            }),
          };
        }),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),

      toggleSubtask: (taskId, subtaskId) =>
        set((state) => ({
          tasks: state.tasks.map((task) => {
            if (task.id !== taskId) return task;
            return {
              ...task,
              subtasks: task.subtasks.map((subtask) =>
                subtask.id === subtaskId ? { ...subtask, done: !subtask.done } : subtask,
              ),
            };
          }),
        })),

      addHabit: (input) =>
        set((state) => ({
          habits: [
            {
              id: makeID('habit'),
              name: input.name.trim(),
              icon: input.icon ?? 'meditation',
              target: Math.max(1, input.target),
              unit: input.unit.trim() || 'time',
              reminder: input.reminder ?? '08:00',
              note: input.note?.trim() ?? '',
              streak: 0,
              logs: {},
            },
            ...state.habits,
          ],
        })),

      updateHabit: (id, patch) =>
        set((state) => ({
          habits: state.habits.map((habit) => (habit.id === id ? { ...habit, ...patch } : habit)),
        })),

      deleteHabit: (id) =>
        set((state) => ({
          habits: state.habits.filter((habit) => habit.id !== id),
        })),

      incrementHabit: (id, day) =>
        set((state) => {
          const today = day ?? todayKey();
          return {
            habits: state.habits.map((habit) => {
              if (habit.id !== id) return habit;
              const current = habit.logs[today] ?? 0;
              const wasComplete = current >= habit.target;
              const next = wasComplete ? 0 : Math.min(habit.target, current + 1);
              const reachedGoal = !wasComplete && next >= habit.target;
              return {
                ...habit,
                streak: reachedGoal ? habit.streak + 1 : wasComplete ? Math.max(0, habit.streak - 1) : habit.streak,
                logs: { ...habit.logs, [today]: next },
              };
            }),
          };
        }),

      toggleHabitDone: (id, day) =>
        set((state) => {
          const today = day ?? todayKey();
          return {
            habits: state.habits.map((habit) => {
              if (habit.id !== id) return habit;
              const current = habit.logs[today] ?? 0;
              const complete = current >= habit.target;
              return {
                ...habit,
                streak: complete ? Math.max(0, habit.streak - 1) : habit.streak + 1,
                logs: { ...habit.logs, [today]: complete ? 0 : habit.target },
              };
            }),
          };
        }),

      addRoutine: (input) =>
        set((state) => ({
          routines: [
            ...state.routines,
            {
              id: makeID('routine'),
              type: input.type,
              name: input.name.trim(),
              headline: input.headline.trim() || input.name.trim(),
              description: input.description.trim(),
              steps: [],
              completion: {},
            },
          ],
        })),

      updateRoutine: (id, patch) =>
        set((state) => ({
          routines: state.routines.map((routine) => (routine.id === id ? { ...routine, ...patch } : routine)),
        })),

      deleteRoutine: (id) =>
        set((state) => ({
          routines: state.routines.filter((routine) => routine.id !== id),
        })),

      addStep: (routineId, input) =>
        set((state) => ({
          routines: state.routines.map((routine) => {
            if (routine.id !== routineId) return routine;
            const nextStep = createStep(input);
            const steps = [...routine.steps, nextStep].sort((a, b) => a.time.localeCompare(b.time));
            return { ...routine, steps };
          }),
        })),

      updateStep: (routineId, stepId, patch) =>
        set((state) => ({
          routines: state.routines.map((routine) => {
            if (routine.id !== routineId) return routine;
            return {
              ...routine,
              steps: routine.steps
                .map((step) => (step.id === stepId ? { ...step, ...patch } : step))
                .sort((a, b) => a.time.localeCompare(b.time)),
            };
          }),
        })),

      deleteStep: (routineId, stepId) =>
        set((state) => ({
          routines: state.routines.map((routine) => {
            if (routine.id !== routineId) return routine;
            const completion: Record<string, string[]> = {};
            for (const [key, ids] of Object.entries(routine.completion)) {
              completion[key] = ids.filter((id) => id !== stepId);
            }
            return {
              ...routine,
              steps: routine.steps.filter((step) => step.id !== stepId),
              completion,
            };
          }),
        })),

      toggleRoutineStep: (routineId, stepId, day) =>
        set((state) => {
          const today = day ?? todayKey();
          return {
            routines: state.routines.map((routine) => {
              if (routine.id !== routineId) return routine;
              const current = routine.completion[today] ?? [];
              const has = current.includes(stepId);
              const next = has ? current.filter((id) => id !== stepId) : [...current, stepId];
              return { ...routine, completion: { ...routine.completion, [today]: next } };
            }),
          };
        }),

      resetRoutineDay: (routineId, day) =>
        set((state) => {
          const today = day ?? todayKey();
          return {
            routines: state.routines.map((routine) =>
              routine.id === routineId ? { ...routine, completion: { ...routine.completion, [today]: [] } } : routine,
            ),
          };
        }),

      addEvent: (input) =>
        set((state) => ({
          events: [
            ...state.events,
            {
              id: makeID('event'),
              title: input.title.trim(),
              date: input.date,
              time: input.time,
              note: input.note?.trim() ?? '',
            },
          ].sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`)),
        })),

      updateEvent: (id, patch) =>
        set((state) => ({
          events: state.events.map((event) => (event.id === id ? { ...event, ...patch } : event)),
        })),

      deleteEvent: (id) =>
        set((state) => ({
          events: state.events.filter((event) => event.id !== id),
        })),
    }),
    {
      name: 'bloom-store-v1',
      storage: createJSONStorage(() => zustandStorage),
      partialize: (state) => ({
        seeded: state.seeded,
        tasks: state.tasks,
        habits: state.habits,
        routines: state.routines,
        events: state.events,
        seededDay: state.seededDay,
        remindersEnabled: state.remindersEnabled,
      }),
      onRehydrateStorage: () => (state) => {
        if (!state) return;
        state.setHydrated(true);
        state.ensureSeeded();
      },
    },
  ),
);
