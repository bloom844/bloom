export type BloomSheetKind =
  | 'task'
  | 'habit'
  | 'event'
  | 'routine'
  | 'step'
  | 'sort'
  | 'add-task'
  | 'add-habit'
  | 'add-event'
  | 'add-routine'
  | 'add-step'
  | null;
export type TaskFilter = 'All' | 'Work' | 'Personal' | 'Health';
export type TaskSort = 'smart' | 'priority' | 'alphabetical';
export type CalendarView = 'day' | 'week' | 'month';
export type BloomTab = 'home' | 'habits' | 'routines' | 'tasks' | 'calendar';
export type CelebrationKind = 'task' | 'habit' | 'step' | 'routine';

export interface BloomUiState {
  activeTab: BloomTab;
  selectedDate: string;
  activeRoutineType: 'morning' | 'work' | 'evening';
  taskFilter: TaskFilter;
  taskSort: TaskSort;
  taskSearch: string;
  showAllTasks: boolean;
  showHabitStats: boolean;
  weekStartOffset: number;
  weekViewStart: string;
  calendarView: CalendarView;
  runnerRoutineID: string | null;
  runnerStepIndex: number;
  sheet: BloomSheetKind;
  editingID: string | null;
  parentRoutineID: string | null;
  celebrationKey: number | null;
  celebrationTitle: string;
  celebrationKind: CelebrationKind;
  setActiveTab: (tab: BloomTab) => void;
  setSelectedDate: (key: string) => void;
  setActiveRoutineType: (type: 'morning' | 'work' | 'evening') => void;
  setTaskFilter: (filter: TaskFilter) => void;
  setTaskSort: (sort: TaskSort) => void;
  setTaskSearch: (value: string) => void;
  toggleShowAllTasks: () => void;
  toggleHabitStats: () => void;
  shiftWeek: (amount: number) => void;
  setWeekViewStart: (key: string) => void;
  setCalendarView: (view: CalendarView) => void;
  openRunner: (routineID: string, startIndex?: number) => void;
  closeRunner: () => void;
  setRunnerStepIndex: (index: number) => void;
  openSheet: (sheet: BloomSheetKind, editingID?: string | null, parentRoutineID?: string | null) => void;
  closeSheet: () => void;
  triggerCelebration: (payload: { title: string; kind: CelebrationKind }) => void;
  clearCelebration: () => void;
}
