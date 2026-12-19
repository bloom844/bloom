export type TaskCategory = 'Work' | 'Personal' | 'Health';
export type TaskPriority = 'High' | 'Medium' | 'Low';

export interface Subtask {
  id: string;
  title: string;
  done: boolean;
}

export interface BloomTask {
  id: string;
  title: string;
  category: TaskCategory;
  priority: TaskPriority;
  dueDate: string;
  time: string;
  notes: string;
  done: boolean;
  completedDate?: string;
  subtasks: Subtask[];
}

export type HabitIcon = 'water' | 'workout' | 'book' | 'journal' | 'meditation' | 'vitamins';

export interface BloomHabit {
  id: string;
  name: string;
  icon: HabitIcon;
  target: number;
  unit: string;
  reminder: string;
  note: string;
  streak: number;
  /** dateKey -> completed count for that day. */
  logs: Record<string, number>;
}

export type RoutineType = 'morning' | 'work' | 'evening';

export interface RoutineStep {
  id: string;
  title: string;
  time: string;
  durationMinutes: number;
  note: string;
}

export interface BloomRoutine {
  id: string;
  type: RoutineType;
  name: string;
  headline: string;
  description: string;
  steps: RoutineStep[];
  /** dateKey -> completed step ids. */
  completion: Record<string, string[]>;
}

export interface BloomEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  note: string;
}

export interface RoutineTypeMeta {
  type: RoutineType;
  label: string;
  icon: 'sun' | 'sunrise' | 'moon';
}

export const ROUTINE_TYPES: RoutineTypeMeta[] = [
  { type: 'morning', label: 'Morning', icon: 'sun' },
  { type: 'work', label: 'Work', icon: 'sunrise' },
  { type: 'evening', label: 'Evening', icon: 'moon' },
];

export const TASK_CATEGORIES: TaskCategory[] = ['Work', 'Personal', 'Health'];

export const CATEGORY_ICON: Record<TaskCategory, 'briefcase' | 'heart' | 'leaf'> = {
  Work: 'briefcase',
  Personal: 'heart',
  Health: 'leaf',
};
