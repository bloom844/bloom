const MONTHS_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTHS_LONG = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAYS_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

function pad(value: number): string {
  return value < 10 ? `0${value}` : `${value}`;
}

export function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function fromDateKey(key: string): Date {
  const [year, month, day] = key.split('-').map(Number);
  return new Date(year, month - 1, day);
}

export function todayKey(): string {
  return toDateKey(new Date());
}

export function addDays(key: string, amount: number): string {
  const date = fromDateKey(key);
  date.setDate(date.getDate() + amount);
  return toDateKey(date);
}

export function startOfWeek(key: string): string {
  const date = fromDateKey(key);
  const weekday = date.getDay();
  const offset = weekday === 0 ? -6 : 1 - weekday;
  date.setDate(date.getDate() + offset);
  return toDateKey(date);
}

export function weekDays(key: string): string[] {
  const start = startOfWeek(key);
  return Array.from({ length: 7 }, (_, index) => addDays(start, index));
}

export function monthGrid(key: string): string[] {
  const date = fromDateKey(key);
  const first = new Date(date.getFullYear(), date.getMonth(), 1);
  const start = startOfWeek(toDateKey(first));
  return Array.from({ length: 42 }, (_, index) => addDays(start, index));
}

export function isSameDay(a: string, b: string): boolean {
  return a === b;
}

export function formatTime(time: string): string {
  const [hourText, minuteText] = time.split(':');
  const hour = Number(hourText);
  const minute = Number(minuteText);
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  return `${displayHour}:${pad(minute)} ${suffix}`;
}

export function timeToMinutes(time: string): number {
  const [hour, minute] = time.split(':').map(Number);
  return hour * 60 + minute;
}

export function formatDayShort(key: string): string {
  return DAYS_SHORT[fromDateKey(key).getDay()];
}

export function formatDayLong(key: string): string {
  return DAYS_LONG[fromDateKey(key).getDay()];
}

export function formatMonthShort(key: string): string {
  return MONTHS_SHORT[fromDateKey(key).getMonth()];
}

export function formatMonthLong(key: string): string {
  return MONTHS_LONG[fromDateKey(key).getMonth()];
}

export function formatDayNumber(key: string): string {
  return `${fromDateKey(key).getDate()}`;
}

export function formatShortDate(key: string): string {
  const date = fromDateKey(key);
  return `${MONTHS_SHORT[date.getMonth()]} ${date.getDate()}`;
}

export function formatLongDate(key: string): string {
  const date = fromDateKey(key);
  return `${MONTHS_LONG[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

export function formatHeaderDate(key: string): string {
  const date = fromDateKey(key);
  return `${DAYS_SHORT[date.getDay()]}, ${MONTHS_SHORT[date.getMonth()]} ${date.getDate()}`;
}

export function formatHeaderDateUpper(key: string): string {
  return formatHeaderDate(key).toUpperCase();
}

export function formatWeekRange(startKey: string): string {
  const endKey = addDays(startKey, 6);
  return `${formatShortDate(startKey)} – ${formatShortDate(endKey)}`;
}

export function dueLabel(dateKey: string, today: string): string {
  const diff = Math.round((fromDateKey(dateKey).getTime() - fromDateKey(today).getTime()) / 86400000);
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Tomorrow';
  if (diff === -1) return 'Yesterday';
  return `${DAYS_SHORT[fromDateKey(dateKey).getDay()]}, ${formatShortDate(dateKey)}`;
}

export function relativeDayLabel(dateKey: string, today: string): string {
  const diff = Math.round((fromDateKey(dateKey).getTime() - fromDateKey(today).getTime()) / 86400000);
  if (diff === 0) return 'Due today';
  if (diff === 1) return 'Due tomorrow';
  if (diff === -1) return 'Due yesterday';
  return `Due ${formatShortDate(dateKey)}`;
}

export function countLabel(value: number, singular: string, plural?: string): string {
  return `${value} ${value === 1 ? singular : (plural ?? `${singular}s`)}`;
}
