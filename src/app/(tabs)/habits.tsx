import { ScrollView, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomCard } from '@/features/bloom/components/bloom-card';
import { BloomHabitRow } from '@/features/bloom/components/bloom-habit-row';
import { BloomHeader } from '@/features/bloom/components/bloom-header';
import { BloomChevron, BloomIcon } from '@/features/bloom/components/bloom-icon';
import { BloomPhotoCard } from '@/features/bloom/components/bloom-photo-card';
import { BloomPillButton } from '@/features/bloom/components/bloom-pill-button';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomRing } from '@/features/bloom/components/bloom-progress-ring';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { BloomStatTile } from '@/features/bloom/components/bloom-stat-tile';
import { useHabitsScreen } from '@/features/bloom/hooks/use-habits-screen';
import { habitDoneOn } from '@/features/bloom/hooks/use-bloom-data';
import { formatDayShort } from '@/features/bloom/utils/date';
import { ART } from '@/features/bloom/utils/art';

function habitCompletions(logs: Record<string, number>, target: number): number {
  let total = 0;
  for (const value of Object.values(logs)) {
    if (value >= Math.max(1, target)) total += 1;
  }
  return total;
}

export default function HabitsScreen() {
  const {
    today,
    habits,
    doneTodayCount,
    maxStreak,
    completions,
    weekSummary,
    weekLabel,
    showHabitStats,
    toggleHabitStats,
    shiftWeek,
    tickHabit,
    openAddHabit,
    openHabitSheet,
    viewToday,
  } = useHabitsScreen();

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-28 gap-5">
      <BloomHeader
        eyebrow="Habits"
        title={'Small habits\nbig changes'}
        subtitle="Consistency today. A better tomorrow."
        art={ART.habitBranch}
        artClassName="absolute -right-5 -top-5 h-40 w-52"
      />

      <BloomPhotoCard
        art={ART.habitMagnolia}
        artClassName="w-[54%]"
        eyebrow="DAILY FOCUS"
        title={'Stay consistent\ntoday'}
        className="min-h-[158px]">
        <View className="flex-row items-center gap-1.5">
          <BloomIcon name="calendar-outline" size={14} color={Colors.light.onHero} />
          <BloomText className="font-sans text-[12px] leading-[16px] text-on-hero/85">
            {doneTodayCount} of {habits.length} habits done
          </BloomText>
        </View>
        <View className="pt-2">
          <BloomPillButton label="View today" arrow tone="cream" onPress={viewToday} className="self-start" />
        </View>
      </BloomPhotoCard>

      <BloomCard className="gap-3">
        <View className="flex-row items-center gap-2">
          <BloomText type="section" className="flex-1 text-[20px] leading-[24px]">
            Your habit streaks
          </BloomText>
          <BloomPressable
            accessibilityRole="button"
            accessibilityLabel={showHabitStats ? 'Hide habit details' : 'See all habit details'}
            hitSlop={8}
            onPress={toggleHabitStats}
            className="flex-row items-center gap-1">
            <BloomText type="meta" className="text-[12px] text-muted">
              {showHabitStats ? 'Show less' : 'See all'}
            </BloomText>
            <BloomChevron
              color={Colors.light.textSecondary}
              size={10}
              direction={showHabitStats ? 'down' : 'right'}
            />
          </BloomPressable>
        </View>

        <View className="flex-row gap-2">
          <BloomStatTile nested icon="leaf" value={`${maxStreak}`} label="Longest streak" />
          <BloomStatTile nested icon="calendar-outline" value={`${habits.length}`} label="Active habits" />
          <BloomStatTile nested icon="star" value={`${completions}`} label="Total completions" />
        </View>

        {showHabitStats ? (
          <View className="gap-2 rounded-2xl bg-background p-3">
            {habits.map((habit) => (
              <View key={habit.id} className="flex-row items-center gap-2">
                <BloomIcon name="flame" size={13} color={Colors.light.gold} />
                <BloomText type="label" className="flex-1 text-[12px] text-ink" numberOfLines={1}>
                  {habit.name}
                </BloomText>
                <BloomText type="meta" className="text-[11px]">
                  {habit.streak} day streak
                </BloomText>
                <BloomText type="meta" className="text-[11px] text-muted/80">
                  · {habitCompletions(habit.logs, habit.target)} done
                </BloomText>
              </View>
            ))}
          </View>
        ) : null}
      </BloomCard>

      <BloomCard className="gap-3">
        <View className="flex-row items-center gap-2">
          <BloomText type="section" className="flex-1 text-[20px] leading-[24px]">
            This week
          </BloomText>
          <View className="flex-row items-center gap-1.5">
            <BloomPressable
              accessibilityRole="button"
              accessibilityLabel="Previous week"
              hitSlop={10}
              onPress={() => shiftWeek(-1)}
              className="p-1">
              <BloomChevron color={Colors.light.textSecondary} size={10} direction="left" />
            </BloomPressable>
            <BloomText type="meta" className="text-[11.5px]">
              {weekLabel}
            </BloomText>
            <BloomPressable
              accessibilityRole="button"
              accessibilityLabel="Next week"
              hitSlop={10}
              onPress={() => shiftWeek(1)}
              className="p-1">
              <BloomChevron color={Colors.light.textSecondary} size={10} />
            </BloomPressable>
          </View>
        </View>

        <View className="flex-row justify-between">
          {weekSummary.map((entry) => {
            const empty = entry.completed === 0;
            return (
              <View key={entry.day} className="flex-1 items-center gap-1.5">
                <BloomRing
                  ratio={entry.ratio}
                  size={40}
                  stroke={3}
                  color={empty ? Colors.light.line : Colors.light.hero}
                  trackColor={empty ? Colors.light.line : Colors.light.goldSoft}>
                  <BloomText
                    type="label"
                    tone={empty ? 'muted' : 'ink'}
                    className="font-sans-medium text-[10px] leading-[12px]">
                    {entry.completed}/{entry.total}
                  </BloomText>
                </BloomRing>
                <BloomText
                  type="meta"
                  className={entry.day === today ? 'font-sans-medium text-[10.5px] text-ink' : 'text-[10.5px]'}>
                  {formatDayShort(entry.day)}
                </BloomText>
              </View>
            );
          })}
        </View>
      </BloomCard>

      <BloomCard padded={false} className="gap-0">
        <View className="flex-row items-center gap-2 px-4 pb-1 pt-4">
          <BloomText type="section" className="flex-1 text-[20px] leading-[24px]">
            My habits
          </BloomText>
          <BloomPillButton label="Add habit" tone="outline" compact icon="add" onPress={openAddHabit} />
        </View>
        {habits.length > 0 ? (
          habits.map((habit, index) => (
            <BloomHabitRow
              key={habit.id}
              habit={habit}
              current={habit.logs[today] ?? 0}
              done={habitDoneOn(habit, today)}
              divider={index < habits.length - 1}
              onToggle={() => tickHabit(habit)}
              onOpen={() => openHabitSheet(habit.id)}
            />
          ))
        ) : (
          <View className="items-center gap-2 p-5">
            <BloomText type="cardTitle" className="text-center text-[18px] leading-[22px]">
              Plant your first habit
            </BloomText>
            <BloomText type="subtitle" className="text-center text-[12px]">
              Small and steady is the way to begin.
            </BloomText>
            <BloomPillButton label="Add habit" tone="outline" compact icon="add" onPress={openAddHabit} className="pt-1" />
          </View>
        )}
      </BloomCard>
    </ScrollView>
  );
}
