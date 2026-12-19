import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomCheck } from '@/features/bloom/components/bloom-check';
import { BloomChevron, BloomIcon } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';
import type { BloomHabit } from '@/features/bloom/types/bloom';
import { cn } from '@/lib/cn';

type BloomHabitRowProps = {
  habit: BloomHabit;
  current: number;
  done: boolean;
  divider?: boolean;
  onToggle: () => void;
  onOpen: () => void;
};

/** One row of "My habits": bloom tick, serif name, optional streak line, count, chevron. */
export function BloomHabitRow({ habit, current, done, divider = false, onToggle, onOpen }: BloomHabitRowProps) {
  return (
    <View className={cn('flex-row items-center gap-3 px-4 py-3.5', divider ? 'border-b border-line/70' : '')}>
      <BloomCheck checked={done} onPress={onToggle} />
      <BloomPressable
        accessibilityRole="button"
        accessibilityLabel={`Edit ${habit.name}`}
        onPress={onOpen}
        className="flex-1 flex-row items-center gap-2">
        <View className="flex-1 gap-0.5">
          <BloomText type="rowTitle" className="text-[15px]" numberOfLines={1}>
            {habit.name}
          </BloomText>
          {done && habit.streak > 0 ? (
            <View className="flex-row items-center gap-1">
              <BloomIcon name="flame" size={11} color={Colors.light.gold} />
              <BloomText type="meta" className="text-[11px] text-muted">
                {habit.streak} day streak
              </BloomText>
            </View>
          ) : null}
        </View>
        <BloomText type="meta" className="text-[11.5px]">
          {current}/{habit.target}
        </BloomText>
        <BloomChevron color={Colors.light.textSecondary} size={12} />
      </BloomPressable>
    </View>
  );
}
