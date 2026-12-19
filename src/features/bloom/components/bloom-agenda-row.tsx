import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomCheck } from '@/features/bloom/components/bloom-check';
import { BloomChevron } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { cn } from '@/lib/cn';

type BloomAgendaRowProps = {
  title: string;
  timeLabel: string;
  checked: boolean;
  onToggle: () => void;
  onOpen: () => void;
  divider?: boolean;
};

/** One compact row of the Home agenda: completion circle, serif title, time, chevron. */
export function BloomAgendaRow({ title, timeLabel, checked, onToggle, onOpen, divider = false }: BloomAgendaRowProps) {
  return (
    <View className={cn('flex-row items-center gap-3 px-4 py-3.5', divider ? 'border-b border-line/70' : '')}>
      <BloomCheck checked={checked} onPress={onToggle} />
      <BloomPressable
        accessibilityRole="button"
        accessibilityLabel={`Open ${title}`}
        onPress={onOpen}
        className="flex-1 flex-row items-center gap-2">
        <BloomText
          type="rowTitle"
          className={cn('flex-1 text-[15px]', checked ? 'text-muted' : '')}
          style={checked ? { textDecorationLine: 'line-through' } : undefined}
          numberOfLines={1}>
          {title}
        </BloomText>
        <BloomText type="meta" className={cn('text-[11px]', checked ? 'text-muted/80' : '')}>
          {timeLabel}
        </BloomText>
        <BloomChevron color={Colors.light.textSecondary} size={12} />
      </BloomPressable>
    </View>
  );
}
