import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { formatDayNumber, todayKey } from '@/features/bloom/utils/date';
import { WEEKDAY_LABELS } from '@/features/bloom/utils/display';
import { fromDateKey } from '@/features/bloom/utils/date';
import { cn } from '@/lib/cn';

type BloomDayStripProps = {
  days: string[];
  selectedDate: string;
  onSelect: (day: string) => void;
};

/** Seven-day selector with the selected day in a gold circle and a small dot beneath. */
export function BloomDayStrip({ days, selectedDate, onSelect }: BloomDayStripProps) {
  const today = todayKey();
  return (
    <View className="flex-row justify-between">
      {days.map((day) => {
        const selected = day === selectedDate;
        const weekday = WEEKDAY_LABELS[fromDateKey(day).getDay()];
        const isToday = day === today;
        return (
          <BloomPressable
            key={day}
            accessibilityRole="button"
            accessibilityState={{ selected }}
            accessibilityLabel={`${weekday} ${formatDayNumber(day)}`}
            onPress={() => onSelect(day)}
            className="flex-1 items-center gap-1.5 py-1">
            <BloomText
              type="meta"
              className={cn(
                'text-[11px]',
                selected ? 'font-sans-semibold text-ink' : isToday ? 'font-sans-medium text-ink/80' : 'text-muted',
              )}>
              {weekday}
            </BloomText>
            <View
              className={cn(
                'h-9 w-9 items-center justify-center rounded-full',
                selected ? 'bg-gold' : 'bg-transparent',
              )}>
              <BloomText
                type="label"
                tone={selected ? 'onHero' : 'ink'}
                className={cn('text-[15px] leading-[18px]', selected ? 'font-sans-semibold' : 'font-sans')}>
                {formatDayNumber(day)}
              </BloomText>
            </View>
            <View
              className={cn(
                'h-1 w-1 rounded-full',
                selected ? 'bg-gold' : isToday ? 'bg-gold/45' : 'bg-transparent',
              )}
            />
          </BloomPressable>
        );
      })}
    </View>
  );
}
