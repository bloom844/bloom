import { ScrollView, TextInput, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomCard } from '@/features/bloom/components/bloom-card';
import { BloomTaskRow } from '@/features/bloom/components/bloom-task-row';
import { BloomFilterChip } from '@/features/bloom/components/bloom-filter-chip';
import { BloomHeader } from '@/features/bloom/components/bloom-header';
import { BloomIcon } from '@/features/bloom/components/bloom-icon';
import { BloomPillButton } from '@/features/bloom/components/bloom-pill-button';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomQuoteCard } from '@/features/bloom/components/bloom-quote-card';
import { BloomSectionHeader } from '@/features/bloom/components/bloom-section-header';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { useTasksScreen } from '@/features/bloom/hooks/use-tasks-screen';
import { CATEGORY_ICON } from '@/features/bloom/types/bloom';
import type { BloomTask } from '@/features/bloom/types/bloom';
import type { TaskFilter } from '@/features/bloom/types/bloom-ui';
import { dueLabel, formatShortDate, formatTime } from '@/features/bloom/utils/date';
import { ART } from '@/features/bloom/utils/art';

const FILTER_OPTIONS: { value: TaskFilter; label: string; icon: 'list-outline' | 'briefcase' | 'heart' | 'leaf' }[] = [
  { value: 'All', label: 'All', icon: 'list-outline' },
  { value: 'Work', label: 'Work', icon: CATEGORY_ICON.Work },
  { value: 'Personal', label: 'Personal', icon: CATEGORY_ICON.Personal },
  { value: 'Health', label: 'Health', icon: CATEGORY_ICON.Health },
];

function todayRightLabel(task: BloomTask): string {
  return formatTime(task.time);
}

function upcomingRightLabel(task: BloomTask, today: string): string {
  return dueLabel(task.dueDate, today);
}

function completedRightLabel(task: BloomTask, today: string): string {
  return task.completedDate ? formatShortDate(task.completedDate) : dueLabel(task.dueDate, today);
}

export default function TasksScreen() {
  const {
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
  } = useTasksScreen();

  const sortLabel = taskSort === 'smart' ? 'Smart order' : taskSort === 'priority' ? 'Priority' : 'A to Z';
  const visibleToday = showAllTasks ? todayTasks : todayTasks.slice(0, 3);
  const visibleUpcoming = showAllTasks ? upcomingTasks : upcomingTasks.slice(0, 3);
  const visibleCompleted = showAllTasks ? completedTasks : completedTasks.slice(0, 2);
  const seeAllLabel = showAllTasks ? 'Show less' : 'See all';
  const hasFiltering = taskSearch.trim().length > 0 || taskFilter !== 'All';

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-28 gap-5">
      <BloomHeader
        eyebrow="Tasks"
        title={'Turn intentions\ninto progress'}
        subtitle="Focus on what matters, one task at a time."
        art={ART.tasksBranch}
        artClassName="absolute -right-5 -top-6 h-44 w-44"
      />

      <View className="flex-row items-center gap-2.5">
        <View className="flex-1 flex-row items-center gap-2 rounded-full border border-line/80 bg-surface px-4 py-2.5 shadow-paper">
          <BloomIcon name="search" size={16} color={Colors.light.textSecondary} />
          <TextInput
            value={taskSearch}
            onChangeText={setTaskSearch}
            placeholder="Search tasks…"
            placeholderTextColor={Colors.light.textSecondary}
            returnKeyType="search"
            accessibilityLabel="Search tasks"
            className="flex-1 bg-transparent p-0 font-sans text-[13px] leading-none text-ink"
          />
          {taskSearch.length > 0 ? (
            <BloomPressable
              accessibilityRole="button"
              accessibilityLabel="Clear search"
              hitSlop={8}
              onPress={() => setTaskSearch('')}>
              <BloomIcon name="close-circle" size={16} color={Colors.light.textSecondary} />
            </BloomPressable>
          ) : null}
        </View>
        <BloomPressable
          accessibilityRole="button"
          accessibilityLabel={`Sort tasks, currently ${sortLabel}`}
          accessibilityState={{ selected: taskSort !== 'smart' }}
          onPress={openSortSheet}
          className="h-11 w-11 items-center justify-center rounded-2xl border border-line/80 bg-surface shadow-paper">
          <BloomIcon name="options-outline" size={19} color={Colors.light.text} />
        </BloomPressable>
      </View>

      <View className="gap-2">
        <View className="flex-row flex-wrap gap-2">
          {FILTER_OPTIONS.map((option) => (
            <BloomFilterChip
              key={option.value}
              label={option.label}
              icon={option.icon}
              count={filterCounts[option.value]}
              active={taskFilter === option.value}
              onPress={() => setTaskFilter(option.value)}
            />
          ))}
        </View>
        <View className="flex-row items-center gap-2">
          <BloomText type="meta" className="flex-1 text-[11px]">
            {taskSort === 'smart' ? 'Sorted by due time' : `Sorted by ${sortLabel.toLowerCase()}`}
            {hasFiltering ? ' · filtered' : ''}
          </BloomText>
          <BloomPillButton label="Add task" tone="dark" compact icon="add" onPress={openAddTask} />
        </View>
      </View>

      {!hasAnyTasks ? (
        <BloomCard className="items-center gap-2 p-5">
          <BloomText type="cardTitle" className="text-center text-[19px] leading-[23px]">
            A clear desk, a fresh start
          </BloomText>
          <BloomText type="subtitle" className="text-center text-[12px]">
            Add your first task and give it a day.
          </BloomText>
          <BloomPillButton label="Add task" tone="dark" compact icon="add" onPress={openAddTask} className="pt-1" />
        </BloomCard>
      ) : null}

      {hasAnyTasks && !hasResults ? (
        <BloomCard className="items-center gap-2 p-5">
          <BloomText type="cardTitle" className="text-center text-[19px] leading-[23px]">
            Nothing matches that yet
          </BloomText>
          <BloomText type="subtitle" className="text-center text-[12px]">
            Try another word or clear the filter.
          </BloomText>
          <BloomPillButton label="Clear filters" tone="outline" compact onPress={clearFilters} className="pt-1" />
        </BloomCard>
      ) : null}

      {todayTasks.length > 0 ? (
        <View className="gap-2.5">
          <BloomSectionHeader
            title="Today"
            count={todayTasks.length}
            actionLabel={canExpand ? seeAllLabel : undefined}
            onAction={canExpand ? toggleShowAllTasks : undefined}
          />
          <BloomCard padded={false}>
            {visibleToday.map((task, index) => (
              <BloomTaskRow
                key={task.id}
                task={task}
                rightLabel={todayRightLabel(task)}
                divider={index < visibleToday.length - 1}
                showPriority
                onToggle={() => completeTask(task)}
                onOpen={() => openTaskSheet(task.id)}
              />
            ))}
          </BloomCard>
        </View>
      ) : null}

      {upcomingTasks.length > 0 ? (
        <View className="gap-2.5">
          <BloomSectionHeader
            title="Upcoming"
            count={upcomingTasks.length}
            actionLabel={canExpand ? seeAllLabel : undefined}
            onAction={canExpand ? toggleShowAllTasks : undefined}
          />
          <BloomCard padded={false}>
            {visibleUpcoming.map((task, index) => (
              <BloomTaskRow
                key={task.id}
                task={task}
                rightLabel={upcomingRightLabel(task, today)}
                divider={index < visibleUpcoming.length - 1}
                onToggle={() => completeTask(task)}
                onOpen={() => openTaskSheet(task.id)}
              />
            ))}
          </BloomCard>
        </View>
      ) : null}

      <BloomQuoteCard quote={'Small steps\ncreate big change.'} art={ART.tasksRidge} />

      {completedTasks.length > 0 ? (
        <View className="gap-2.5">
          <BloomSectionHeader
            title="Completed"
            count={completedTasks.length}
            actionLabel={canExpand ? seeAllLabel : undefined}
            onAction={canExpand ? toggleShowAllTasks : undefined}
          />
          <BloomCard padded={false}>
            {visibleCompleted.map((task, index) => (
              <BloomTaskRow
                key={task.id}
                task={task}
                rightLabel={completedRightLabel(task, today)}
                divider={index < visibleCompleted.length - 1}
                mutedRightLabel
                onToggle={() => completeTask(task)}
                onOpen={() => openTaskSheet(task.id)}
              />
            ))}
          </BloomCard>
        </View>
      ) : null}
    </ScrollView>
  );
}
