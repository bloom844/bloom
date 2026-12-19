import type { BloomHabit, HabitIcon, RoutineTypeMeta } from '@/features/bloom/types/bloom';
import type { BloomIconName } from '@/features/bloom/components/bloom-icon';
import { addDays, formatMonthLong, fromDateKey, toDateKey } from '@/features/bloom/utils/date';

export const HABIT_ICON_OPTIONS: { value: HabitIcon; label: string; icon: BloomIconName }[] = [
  { value: 'water', label: 'Water', icon: 'water' },
  { value: 'workout', label: 'Workout', icon: 'barbell' },
  { value: 'book', label: 'Reading', icon: 'book' },
  { value: 'journal', label: 'Journal', icon: 'create' },
  { value: 'meditation', label: 'Calm', icon: 'flower' },
  { value: 'vitamins', label: 'Nutrition', icon: 'nutrition' },
];

export function habitIconName(icon: HabitIcon): BloomIconName {
  return HABIT_ICON_OPTIONS.find((option) => option.value === icon)?.icon ?? 'flower';
}

export function routineIconName(icon: RoutineTypeMeta['icon'], active = false): BloomIconName {
  if (icon === 'moon') return active ? 'moon' : 'moon-outline';
  if (icon === 'sunrise') return active ? 'partly-sunny' : 'partly-sunny-outline';
  return active ? 'sunny' : 'sunny-outline';
}

/** Normalize loosely typed times ("9:30", "9:30 pm", "21:15") into "HH:MM"; null when unreadable. */
export function normalizeTime(input: string, fallback: string | null = null): string | null {
  const cleaned = input.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!cleaned) return fallback;
  const match = cleaned.match(/^(\d{1,2})(?:[:.](\d{1,2}))?\s*(am|pm)?$/);
  if (!match) return null;
  const hourText = match[1];
  const minuteText = match[2] ?? '00';
  const meridiem = match[3];
  let hour = Number(hourText);
  const minute = Number(minuteText);
  if (Number.isNaN(hour) || Number.isNaN(minute) || minute > 59) return null;
  if (meridiem) {
    if (hour < 1 || hour > 12) return null;
    if (meridiem === 'pm' && hour !== 12) hour += 12;
    if (meridiem === 'am' && hour === 12) hour = 0;
  }
  if (hour > 23) return null;
  const hh = hour < 10 ? `0${hour}` : `${hour}`;
  const mm = minute < 10 ? `0${minute}` : `${minute}`;
  return `${hh}:${mm}`;
}

/** Seven days of the week around a key, starting on Sunday (the Calendar strip order). */
export function sundayWeek(key: string): string[] {
  const start = addDays(key, -fromDateKey(key).getDay());
  return Array.from({ length: 7 }, (_, index) => addDays(start, index));
}

export function startOfSundayWeek(key: string): string {
  return toDateKey(fromDateKey(addDays(key, -fromDateKey(key).getDay())));
}

export function totalCompletions(habits: BloomHabit[]): number {
  let total = 0;
  for (const habit of habits) {
    for (const value of Object.values(habit.logs)) {
      if (value >= Math.max(1, habit.target)) total += 1;
    }
  }
  return total;
}

/** 42 Sunday-first date keys covering the month that contains `key`. */
export function monthCells(key: string): string[] {
  const date = fromDateKey(key);
  const firstKey = toDateKey(new Date(date.getFullYear(), date.getMonth(), 1));
  const start = startOfSundayWeek(firstKey);
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
}

/** Move a date key by whole months, clamping the day to the target month's length. */
export function shiftMonth(key: string, amount: number): string {
  const date = fromDateKey(key);
  const target = new Date(date.getFullYear(), date.getMonth() + amount, 1);
  const lastDay = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  target.setDate(Math.min(date.getDate(), lastDay));
  return toDateKey(target);
}

export function monthTitle(key: string): string {
  return `${formatMonthLong(key)} ${fromDateKey(key).getFullYear()}`;
}

export function isSameMonth(a: string, b: string): boolean {
  return a.slice(0, 7) === b.slice(0, 7);
}

/** Short weekday headers, Sunday first. */
export const WEEKDAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
