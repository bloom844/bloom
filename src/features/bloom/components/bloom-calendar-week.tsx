import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomCard } from '@/features/bloom/components/bloom-card';
import { BloomChevron } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomProgressBar } from '@/features/bloom/components/bloom-progress-bar';
import { BloomText } from '@/features/bloom/components/bloom-text';
import type { BloomDayLoad } from '@/features/bloom/types/calendar';
import { formatDayLong, formatDayNumber, formatMonthShort } from '@/features/bloom/utils/date';
import { cn } from '@/lib/cn';

type BloomCalendarWeekProps = {
  days: BloomDayLoad[];
  selectedDate: string;
  today: string;
  onOpenDay: (day: string) => void;
};

/** Week overview: one paper card per day with its habit, task and event load. */
export function BloomCalendarWeek({ days, selectedDate, today, onOpenDay }: BloomCalendarWeekProps) {
  return (
    <View className="gap-2.5">
      {days.map((entry) => {
        const selected = entry.day === selectedDate;
        const isToday = entry.day === today;
        const total = entry.habitTotal + entry.taskTotal + entry.eventTotal;
        const done = entry.habitDone + entry.taskDone;
        const ratio = total > 0 ? done / total : 0;
        return (
          <BloomPressable
            key={entry.day}
            accessibilityRole="button"
            accessibilityLabel={`${formatDayLong(entry.day)} ${formatMonthShort(entry.day)} ${formatDayNumber(entry.day)}, ${done} of ${total} items done`}
            onPress={() => onOpenDay(entry.day)}
            className="rounded-[21px]">
            <BloomCard
              className={cn(
                'flex-row items-center gap-3 rounded-[21px] px-4 py-3.5',
                selected ? 'border-gold-soft bg-gold-soft/35' : '',
              )}>
              <View className="w-12 items-center">
                <BloomText type="meta" className={cn('text-[10px] uppercase tracking-wide', isToday ? 'text-gold' : '')}>
                  {formatDayLong(entry.day).slice(0, 3)}
                </BloomText>
                <BloomText type="numeral" className="text-[22px] leading-[24px]">
                  {formatDayNumber(entry.day)}
                </BloomText>
                <BloomText type="micro" className="text-[9px]">
                  {formatMonthShort(entry.day)}
                </BloomText>
              </View>
              <View className="flex-1 gap-1.5">
                <BloomText type="meta" className="text-[11.5px]">
                  {entry.taskTotal} {entry.taskTotal === 1 ? 'task' : 'tasks'} · {entry.habitDone}/{entry.habitTotal}{' '}
                  habits · {entry.eventTotal} {entry.eventTotal === 1 ? 'event' : 'events'}
                </BloomText>
                <BloomProgressBar
                  ratio={ratio}
                  color={selected ? Colors.light.gold : Colors.light.hero}
                  trackColor={Colors.light.line}
                />
              </View>
              <BloomChevron color={Colors.light.textSecondary} size={11} />
            </BloomCard>
          </BloomPressable>
        );
      })}
    </View>
  );
}
