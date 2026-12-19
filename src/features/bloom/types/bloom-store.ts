import type {
  BloomEvent,
  HabitIcon,
  BloomHabit,
  BloomRoutine,
  BloomTask,
  RoutineStep,
  TaskCategory,
  TaskPriority,
} from '@/features/bloom/types/bloom';

export interface NewTaskInput {
  title: string;
  category: TaskCategory;
  priority: TaskPriority;
  dueDate: string;
  time: string;
  notes?: string;
}

export interface NewHabitInput {
  name: string;
  icon?: HabitIcon;
  target: number;
  unit: string;
  reminder?: string;
  note?: string;
}

export interface NewRoutineInput {
  type: BloomRoutine['type'];
  name: string;
  headline: string;
  description: string;
}

export interface NewStepInput {
  title: string;
  time: string;
  durationMinutes?: number;
  note?: string;
}

export interface NewEventInput {
  title: string;
  date: string;
  time: string;
  note?: string;
}

export interface BloomState {
  hydrated: boolean;
  seeded: boolean;
  tasks: BloomTask[];
  habits: BloomHabit[];
  routines: BloomRoutine[];
  events: BloomEvent[];
  seededDay: string;
  remindersEnabled: boolean;
  setRemindersEnabled: (value: boolean) => void;
  setHydrated: (value: boolean) => void;
  ensureSeeded: () => void;

  addTask: (input: NewTaskInput) => void;
  updateTask: (id: string, patch: Partial<BloomTask>) => void;
  toggleTask: (id: string, day?: string) => void;
  deleteTask: (id: string) => void;
  toggleSubtask: (taskId: string, subtaskId: string) => void;

  addHabit: (input: NewHabitInput) => void;
  updateHabit: (id: string, patch: Partial<BloomHabit>) => void;
  deleteHabit: (id: string) => void;
  incrementHabit: (id: string, day?: string) => void;
  toggleHabitDone: (id: string, day?: string) => void;

  addRoutine: (input: NewRoutineInput) => void;
  updateRoutine: (id: string, patch: Partial<BloomRoutine>) => void;
  deleteRoutine: (id: string) => void;
  addStep: (routineId: string, input: NewStepInput) => void;
  updateStep: (routineId: string, stepId: string, patch: Partial<RoutineStep>) => void;
  deleteStep: (routineId: string, stepId: string) => void;
  toggleRoutineStep: (routineId: string, stepId: string, day?: string) => void;
  resetRoutineDay: (routineId: string, day?: string) => void;

  addEvent: (input: NewEventInput) => void;
  updateEvent: (id: string, patch: Partial<BloomEvent>) => void;
  deleteEvent: (id: string) => void;
}
