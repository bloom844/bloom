import { useBloomActions } from '@/features/bloom/hooks/use-bloom-actions';
import { habitDoneOn } from '@/features/bloom/hooks/use-bloom-data';
import { useBloomStore } from '@/features/bloom/store/bloom-store';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import { CATEGORY_ICON } from '@/features/bloom/types/bloom';
import type { BloomCalendarItem, BloomDayLoad } from '@/features/bloom/types/calendar';
import { addDays, formatTime, timeToMinutes, todayKey } from '@/features/bloom/utils/date';
import { habitIconName, sundayWeek } from '@/features/bloom/utils/display';

export function useCalendarScreen() {
  const today = todayKey();
  const storedDate = useBloomUiStore((state) => state.selectedDate);
  const selectedDate = storedDate || today;
  const calendarView = useBloomUiStore((state) => state.calendarView);
  const setCalendarView = useBloomUiStore((state) => state.setCalendarView);
  const setSelectedDate = useBloomUiStore((state) => state.setSelectedDate);
  const openSheet = useBloomUiStore((state) => state.openSheet);
  const tasks = useBloomStore((state) => state.tasks);
  const habits = useBloomStore((state) => state.habits);
  const events = useBloomStore((state) => state.events);
  const { completeTask, completeHabit } = useBloomActions();

  const stripDays = sundayWeek(selectedDate);

  const habitItems: BloomCalendarItem[] = habits.map((habit) => ({
    id: `habit-${habit.id}`,
    timeLabel: formatTime(habit.reminder),
    minutes: timeToMinutes(habit.reminder),
    title: habit.name,
    kindLabel: 'Habit',
    icon: habitIconName(habit.icon),
    tone: 'habit',
    checked: habitDoneOn(habit, selectedDate),
    onToggle: () => completeHabit(habit, selectedDate),
    onOpen: () => openSheet('habit', habit.id),
  }));

  const taskItems: BloomCalendarItem[] = tasks
    .filter((task) => task.dueDate === selectedDate)
    .map((task) => ({
      id: `task-${task.id}`,
      timeLabel: formatTime(task.time),
      minutes: timeToMinutes(task.time),
      title: task.title,
      kindLabel: 'Task',
      icon: CATEGORY_ICON[task.category],
      tone: 'task',
      checked: task.done,
      onToggle: () => completeTask(task),
      onOpen: () => openSheet('task', task.id),
    }));

  const eventItems: BloomCalendarItem[] = events
    .filter((event) => event.date === selectedDate)
    .map((event) => ({
      id: `event-${event.id}`,
      timeLabel: formatTime(event.time),
      minutes: timeToMinutes(event.time),
      title: event.title,
      kindLabel: 'Personal event',
      icon: 'calendar-outline',
      tone: 'event',
      checked: false,
      onOpen: () => openSheet('event', event.id),
    }));

  const items = [...habitItems, ...taskItems, ...eventItems].sort(
    (a, b) => a.minutes - b.minutes || a.title.localeCompare(b.title),
  );

  function dayLoad(day: string): BloomDayLoad {
    const dayTasks = tasks.filter((task) => task.dueDate === day);
    let habitDone = 0;
    for (const habit of habits) {
      if (habitDoneOn(habit, day)) habitDone += 1;
    }
    return {
      day,
      habitTotal: habits.length,
      habitDone,
      taskTotal: dayTasks.length,
      taskDone: dayTasks.filter((task) => task.done).length,
      eventTotal: events.filter((event) => event.date === day).length,
    };
  }

  function loadForDays(days: string[]): BloomDayLoad[] {
    return days.map((day) => dayLoad(day));
  }

  function addEvent() {
    setSelectedDate(selectedDate);
    openSheet('add-event');
  }

  function selectDay(day: string) {
    setSelectedDate(day);
  }

  function selectDayAndOpen(day: string) {
    setSelectedDate(day);
    setCalendarView('day');
  }

  function goToday() {
    setSelectedDate(today);
  }

  return {
    today,
    selectedDate,
    calendarView,
    setCalendarView,
    stripDays,
    items,
    dayLoad,
    loadForDays,
    addEvent,
    selectDay,
    selectDayAndOpen,
    goToday,
  };
}
