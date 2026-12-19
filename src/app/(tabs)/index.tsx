import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomAgendaRow } from '@/features/bloom/components/bloom-agenda-row';
import { BloomCard } from '@/features/bloom/components/bloom-card';
import { BloomHeader } from '@/features/bloom/components/bloom-header';
import { BloomIcon } from '@/features/bloom/components/bloom-icon';
import { BloomPhotoCard } from '@/features/bloom/components/bloom-photo-card';
import { BloomPillButton } from '@/features/bloom/components/bloom-pill-button';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomRemindersCard } from '@/features/bloom/components/bloom-reminders-card';
import { BloomProgressBar } from '@/features/bloom/components/bloom-progress-bar';
import { BloomRing } from '@/features/bloom/components/bloom-progress-ring';
import { BloomQuoteCard } from '@/features/bloom/components/bloom-quote-card';
import { BloomStatTile } from '@/features/bloom/components/bloom-stat-tile';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { BloomScreen } from '@/features/bloom/components/bloom-screen';
import { useHomeScreen } from '@/features/bloom/hooks/use-home-screen';
import { formatTime, relativeDayLabel } from '@/features/bloom/utils/date';
import { ART } from '@/features/bloom/utils/art';

export default function HomeScreen() {
  const {
    today,
    totalTasksToday,
    doneTasksToday,
    tasksRatio,
    agendaTasks,
    focusTask,
    allClear,
    featureHabit,
    featureCurrent,
    featureTarget,
    featureRatio,
    progressRatio,
    progressPercent,
    completedItems,
    totalItems,
    dayStreak,
    habitsDoneToday,
    completeTask,
    openTaskSheet,
    openAddTask,
    logFeatureHabit,
    goToHabits,
    goToCalendar,
  } = useHomeScreen();

  const focusSubtitle = focusTask
    ? `${relativeDayLabel(focusTask.dueDate, today)} · ${formatTime(focusTask.time)}`
    : 'Nothing left on your plate.';
  const featureSubtitle = featureHabit
    ? featureCurrent >= featureTarget
      ? 'Complete for today. Well done.'
      : 'Tap to log one more.'
    : 'Add a habit to begin.';

  return (
    <BloomScreen>
      <BloomHeader
        eyebrow="Today"
        title={'Big things\nbuild here'}
        accessory={
          <BloomRing ratio={tasksRatio} size={88} stroke={4.5} color={Colors.light.hero} trackColor={Colors.light.goldSoftTint}>
            <View className="items-center">
              <BloomText type="numeral" className="text-[23px] leading-[24px]">
                {doneTasksToday}/{totalTasksToday}
              </BloomText>
              <BloomText type="micro" className="text-[10.5px] leading-[13px]">
                tasks
              </BloomText>
            </View>
          </BloomRing>
        }
      />

      {focusTask && !allClear ? (
        <BloomPhotoCard
          art={ART.heroMagnolia}
          artClassName="w-[56%]"
          eyebrow="TODAY'S TASKS"
          title={focusTask.title}
          className="min-h-[158px]">
          <View className="flex-row items-center gap-1.5">
            <BloomIcon name="time-outline" size={14} color={Colors.light.onHero} />
            <BloomText className="font-sans text-[12px] leading-[16px] text-on-hero/85">{focusSubtitle}</BloomText>
          </View>
          <View className="pt-2">
            <BloomPillButton
              label="Start task"
              arrow
              tone="cream"
              accessibilityLabel={`Start ${focusTask.title}`}
              onPress={() => openTaskSheet(focusTask.id)}
              className="self-start"
            />
          </View>
        </BloomPhotoCard>
      ) : allClear ? (
        <BloomPhotoCard
          art={ART.heroMagnolia}
          artClassName="w-[56%]"
          eyebrow="TODAY'S TASKS"
          title="All clear for today"
          className="min-h-[158px]">
          <BloomText className="font-sans text-[12px] leading-[16px] text-on-hero/85">Everything on today’s list is done.</BloomText>
          <View className="pt-2">
            <BloomPillButton
              label="Plan tomorrow"
              arrow
              tone="cream"
              accessibilityLabel="Add a task"
              onPress={openAddTask}
              className="self-start"
            />
          </View>
        </BloomPhotoCard>
      ) : (
        <BloomPhotoCard
          art={ART.heroMagnolia}
          artClassName="w-[56%]"
          eyebrow="TODAY'S TASKS"
          title="A fresh page"
          className="min-h-[158px]">
          <BloomText className="font-sans text-[12px] leading-[16px] text-on-hero/85">Nothing planned yet. Write down one small thing.</BloomText>
          <View className="pt-2">
            <BloomPillButton
              label="Add task"
              arrow
              tone="cream"
              accessibilityLabel="Add a task"
              onPress={openAddTask}
              className="self-start"
            />
          </View>
        </BloomPhotoCard>
      )}

      <BloomCard padded={false}>
        {agendaTasks.length > 0 ? (
          agendaTasks.map((task, index) => (
            <BloomAgendaRow
              key={task.id}
              title={task.title}
              timeLabel={formatTime(task.time)}
              checked={task.done}
              divider={index < agendaTasks.length - 1}
              onToggle={() => completeTask(task)}
              onOpen={() => openTaskSheet(task.id)}
            />
          ))
        ) : (
          <View className="items-center gap-2 p-5">
            <BloomText type="cardTitle" className="text-center text-[18px] leading-[22px]">
              No tasks on the agenda
            </BloomText>
            <BloomText type="subtitle" className="text-center text-[12px]">
              Write down one small thing for today.
            </BloomText>
            <BloomPillButton label="Add task" tone="outline" compact icon="add" onPress={openAddTask} className="pt-1" />
          </View>
        )}
      </BloomCard>

      <View className="flex-row gap-2.5">
        <BloomStatTile
          ringRatio={progressRatio}
          ringPercent={progressPercent}
          label="Daily progress"
          detail={`${completedItems} of ${totalItems}`}
          onPress={goToHabits}
        />
        <BloomStatTile icon="leaf" value={`${dayStreak}`} label="Day streak" onPress={goToHabits} />
        <BloomStatTile icon="star" value={`${habitsDoneToday}`} label="Habits done" onPress={goToCalendar} />
      </View>

      <BloomRemindersCard />

      {featureHabit ? (
        <BloomPressable
          accessibilityRole="button"
          accessibilityLabel={`Log 1 ${featureHabit.unit} of ${featureHabit.name}`}
          onPress={logFeatureHabit}>
          <BloomPhotoCard
            art={ART.waterGlass}
            artClassName="w-[34%]"
            artPosition="right center"
            eyebrow="TODAY'S HABIT"
            title={featureHabit.name}
            className="min-h-[126px]">
            <View className="flex-row items-center gap-3 pt-1">
              <BloomProgressBar
                ratio={featureRatio}
                color={Colors.light.onHero}
                trackColor={Colors.light.heroTrack}
                className="flex-1"
              />
              <BloomText className="font-sans-medium text-[12px] leading-[16px] text-on-hero">
                {featureCurrent}/{featureTarget}
              </BloomText>
              <View className="h-6 w-6 items-center justify-center rounded-full border border-on-hero/40">
                <BloomIcon name="add" size={13} color={Colors.light.onHero} />
              </View>
            </View>
            <BloomText className="font-sans text-[11px] leading-[14px] text-on-hero/65">{featureSubtitle}</BloomText>
          </BloomPhotoCard>
        </BloomPressable>
      ) : null}

      <BloomQuoteCard quote={'Discipline is self-respect\nin action.'} art={ART.homeRidge} />
    </BloomScreen>
  );
}
