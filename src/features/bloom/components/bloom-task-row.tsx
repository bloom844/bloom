import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomCheck } from '@/features/bloom/components/bloom-check';
import { BloomChevron, BloomIcon } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { CATEGORY_ICON, type BloomTask } from '@/features/bloom/types/bloom';
import { cn } from '@/lib/cn';

type BloomTaskRowProps = {
  task: BloomTask;
  rightLabel: string;
  onToggle: () => void;
  onOpen: () => void;
  divider?: boolean;
  showPriority?: boolean;
  mutedRightLabel?: boolean;
};

/** One paper-list task row: completion circle, serif title, category line, right label, chevron. */
export function BloomTaskRow({
  task,
  rightLabel,
  onToggle,
  onOpen,
  divider = false,
  showPriority = false,
  mutedRightLabel = false,
}: BloomTaskRowProps) {
  return (
    <View className={cn('flex-row items-center gap-3 px-4 py-3.5', divider ? 'border-b border-line/70' : '')}>
      <BloomCheck checked={task.done} onPress={onToggle} />
      <BloomPressable
        accessibilityRole="button"
        accessibilityLabel={`Edit ${task.title}`}
        onPress={onOpen}
        className="flex-1 flex-row items-center gap-2">
        <View className="flex-1 gap-1">
          <BloomText
            type="rowTitle"
            className={cn('text-[15px]', task.done ? 'text-muted' : '')}
            style={task.done ? { textDecorationLine: 'line-through' } : undefined}
            numberOfLines={1}>
            {task.title}
          </BloomText>
          <View className="flex-row items-center gap-1.5">
            <BloomIcon name={CATEGORY_ICON[task.category]} size={12} color={Colors.light.textSecondary} />
            <BloomText type="meta" className="text-[11px]">
              {task.category}
            </BloomText>
            {showPriority && task.priority === 'High' ? (
              <BloomText type="meta" tone="clay" className="font-sans-medium text-[11px]">
                · High priority
              </BloomText>
            ) : null}
          </View>
        </View>
        <BloomText type="meta" className={cn('text-[11px]', mutedRightLabel ? 'text-muted/70' : '')}>
          {rightLabel}
        </BloomText>
        <BloomChevron color={Colors.light.textSecondary} size={12} />
      </BloomPressable>
    </View>
  );
}
