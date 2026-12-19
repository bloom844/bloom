import { useBloomActions } from '@/features/bloom/hooks/use-bloom-actions';
import { useBloomStore } from '@/features/bloom/store/bloom-store';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import type { BloomTask } from '@/features/bloom/types/bloom';
import type { TaskFilter, TaskSort } from '@/features/bloom/types/bloom-ui';
import { todayKey } from '@/features/bloom/utils/date';

const PRIORITY_ORDER: Record<BloomTask['priority'], number> = { High: 0, Medium: 1, Low: 2 };

function sortToday(list: BloomTask[], sort: TaskSort): BloomTask[] {
  const copy = [...list];
  if (sort === 'alphabetical') return copy.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'priority') {
    return copy.sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] || a.time.localeCompare(b.time));
  }
  return copy.sort((a, b) => a.time.localeCompare(b.time));
}

function sortUpcoming(list: BloomTask[], sort: TaskSort): BloomTask[] {
  const copy = [...list];
  if (sort === 'alphabetical') return copy.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'priority') {
    return copy.sort(
      (a, b) =>
        PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority] ||
        a.dueDate.localeCompare(b.dueDate) ||
        a.time.localeCompare(b.time),
    );
  }
  return copy.sort((a, b) => a.dueDate.localeCompare(b.dueDate) || a.time.localeCompare(b.time));
}

function sortCompleted(list: BloomTask[], sort: TaskSort): BloomTask[] {
  const copy = [...list];
  if (sort === 'alphabetical') return copy.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === 'priority') {
    return copy.sort((a, b) => PRIORITY_ORDER[a.priority] - PRIORITY_ORDER[b.priority]);
  }
  return copy.sort((a, b) => (b.completedDate ?? b.dueDate).localeCompare(a.completedDate ?? a.dueDate));
}

export function useTasksScreen() {
  const today = todayKey();
  const tasks = useBloomStore((state) => state.tasks);
  const taskFilter = useBloomUiStore((state) => state.taskFilter);
  const setTaskFilter = useBloomUiStore((state) => state.setTaskFilter);
  const taskSearch = useBloomUiStore((state) => state.taskSearch);
  const setTaskSearch = useBloomUiStore((state) => state.setTaskSearch);
  const showAllTasks = useBloomUiStore((state) => state.showAllTasks);
  const toggleShowAllTasks = useBloomUiStore((state) => state.toggleShowAllTasks);
  const taskSort = useBloomUiStore((state) => state.taskSort);
  const openSheet = useBloomUiStore((state) => state.openSheet);
  const { completeTask } = useBloomActions();

  const query = taskSearch.trim().toLowerCase();
  const filtered = tasks.filter((task) => {
    if (taskFilter !== 'All' && task.category !== taskFilter) return false;
    if (query.length === 0) return true;
    return `${task.title} ${task.notes} ${task.category}`.toLowerCase().includes(query);
  });

  const todayTasks = sortToday(
    filtered.filter((task) => task.dueDate <= today && !(task.done && task.completedDate !== today)),
    taskSort,
  );
  const upcomingTasks = sortUpcoming(
    filtered.filter((task) => !task.done && task.dueDate > today),
    taskSort,
  );
  const completedTasks = sortCompleted(
    filtered.filter((task) => task.done && !(task.dueDate <= today && task.completedDate === today)),
    taskSort,
  );

  const openTasks = tasks.filter((task) => !task.done);
  const filterCounts: Record<TaskFilter, number> = {
    All: openTasks.length,
    Work: openTasks.filter((task) => task.category === 'Work').length,
    Personal: openTasks.filter((task) => task.category === 'Personal').length,
    Health: openTasks.filter((task) => task.category === 'Health').length,
  };

  const hasAnyTasks = tasks.length > 0;
  const hasResults = todayTasks.length + upcomingTasks.length + completedTasks.length > 0;
  const canExpand = todayTasks.length > 3 || upcomingTasks.length > 3 || completedTasks.length > 3;

  function openTaskSheet(id: string) {
    openSheet('task', id);
  }

  function openAddTask() {
    openSheet('add-task');
  }

  function openSortSheet() {
    openSheet('sort');
  }

  function clearFilters() {
    setTaskSearch('');
    setTaskFilter('All');
  }

  return {
    today,
    taskFilter,
    setTaskFilter,
    taskSearch,
    setTaskSearch,
    taskSort,
    filterCounts,
    todayTasks,
    upcomingTasks,
    completedTasks,
    showAllTasks,
    toggleShowAllTasks,
    canExpand,
    hasAnyTasks,
    hasResults,
    completeTask,
    openTaskSheet,
    openAddTask,
    openSortSheet,
    clearFilters,
  };
}
