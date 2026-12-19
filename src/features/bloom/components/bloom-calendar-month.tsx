import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomCard } from '@/features/bloom/components/bloom-card';
import { BloomChevron } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';
import type { BloomDayLoad } from '@/features/bloom/types/calendar';
import { formatDayNumber } from '@/features/bloom/utils/date';
import { isSameMonth, monthCells, monthTitle, shiftMonth, WEEKDAY_LABELS } from '@/features/bloom/utils/display';
import { cn } from '@/lib/cn';

type BloomCalendarMonthProps = {
  selectedDate: string;
  today: string;
  loadForDays: (days: string[]) => BloomDayLoad[];
  onChangeMonth: (day: string) => void;
  onSelectDay: (day: string) => void;
};

/** Month grid with a subtle dot under days that carry tasks, events or habits. */
export function BloomCalendarMonth({
  selectedDate,
  today,
  loadForDays,
  onChangeMonth,
  onSelectDay,
}: BloomCalendarMonthProps) {
  const cells = monthCells(selectedDate);
  const loads = loadForDays(cells);
  const loadByDay: Record<string, BloomDayLoad> = {};
  for (const load of loads) loadByDay[load.day] = load;

  return (
    <BloomCard className="gap-3">
      <View className="flex-row items-center gap-2">
        <BloomPressable
          accessibilityRole="button"
          accessibilityLabel="Previous month"
          hitSlop={10}
          onPress={() => onChangeMonth(shiftMonth(selectedDate, -1))}
          className="p-1">
          <BloomChevron color={Colors.light.textSecondary} size={11} direction="left" />
        </BloomPressable>
        <BloomText type="section" className="flex-1 text-center text-[19px] leading-[23px]">
          {monthTitle(selectedDate)}
        </BloomText>
        <BloomPressable
          accessibilityRole="button"
          accessibilityLabel="Next month"
          hitSlop={10}
          onPress={() => onChangeMonth(shiftMonth(selectedDate, 1))}
          className="p-1">
          <BloomChevron color={Colors.light.textSecondary} size={11} />
        </BloomPressable>
      </View>

      <View className="flex-row">
        {WEEKDAY_LABELS.map((label) => (
          <View key={label} className="flex-1 items-center">
            <BloomText type="micro" className="text-[10px]">
              {label}
            </BloomText>
          </View>
        ))}
      </View>

      <View className="flex-row flex-wrap">
        {cells.map((day) => {
          const selected = day === selectedDate;
          const inMonth = isSameMonth(day, selectedDate);
          const load = loadByDay[day];
          const hasHabit = load ? load.habitDone > 0 : false;
          const hasTask = load ? load.taskTotal > 0 : false;
          const hasEvent = load ? load.eventTotal > 0 : false;
          const isToday = day === today;
          return (
            <BloomPressable
              key={day}
              accessibilityRole="button"
              accessibilityState={{ selected }}
              accessibilityLabel={`${monthTitle(day)} ${formatDayNumber(day)}`}
              onPress={() => onSelectDay(day)}
              style={{ width: `${100 / 7}%` }}
              className="items-center gap-1 py-1.5">
              <View
                className={cn(
                  'h-8 w-8 items-center justify-center rounded-full',
                  selected ? 'bg-gold' : isToday ? 'bg-gold-soft/70' : 'bg-transparent',
                )}>
                <BloomText
                  type="label"
                  tone={selected ? 'onHero' : 'ink'}
                  className={cn(
                    'text-[13px] leading-[16px]',
                    inMonth ? '' : 'text-muted/45',
                    selected ? 'font-sans-semibold' : 'font-sans',
                  )}>
                  {formatDayNumber(day)}
                </BloomText>
              </View>
              <View className="h-1 flex-row items-center gap-0.5">
                {hasHabit ? <View className="h-1 w-1 rounded-full bg-moss" /> : null}
                {hasTask ? <View className="h-1 w-1 rounded-full bg-gold" /> : null}
                {hasEvent ? <View className="h-1 w-1 rounded-full bg-sky" /> : null}
              </View>
            </BloomPressable>
          );
        })}
      </View>

      <View className="flex-row items-center justify-center gap-4 pt-1">
        <View className="flex-row items-center gap-1">
          <View className="h-1.5 w-1.5 rounded-full bg-moss" />
          <BloomText type="micro" className="text-[10px]">
            Habits
          </BloomText>
        </View>
        <View className="flex-row items-center gap-1">
          <View className="h-1.5 w-1.5 rounded-full bg-gold" />
          <BloomText type="micro" className="text-[10px]">
            Tasks
          </BloomText>
        </View>
        <View className="flex-row items-center gap-1">
          <View className="h-1.5 w-1.5 rounded-full bg-sky" />
          <BloomText type="micro" className="text-[10px]">
            Events
          </BloomText>
        </View>
      </View>
    </BloomCard>
  );
}
