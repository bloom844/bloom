import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomChevron } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';

type BloomSectionHeaderProps = {
  title: string;
  count?: number;
  actionLabel?: string;
  onAction?: () => void;
};

/** Editorial section heading with optional count badge and a labelled action (never a dead chevron). */
export function BloomSectionHeader({ title, count, actionLabel, onAction }: BloomSectionHeaderProps) {
  return (
    <View className="flex-row items-center gap-2">
      <BloomText type="section" className="text-[21px] leading-[24px]">
        {title}
      </BloomText>
      {typeof count === 'number' ? (
        <View className="h-6 min-w-6 items-center justify-center rounded-full bg-gold-soft/50 px-1.5">
          <BloomText type="label" className="text-[11px] leading-[14px]">
            {count}
          </BloomText>
        </View>
      ) : null}
      <View className="flex-1" />
      {onAction && actionLabel ? (
        <BloomPressable
          accessibilityRole="button"
          accessibilityLabel={actionLabel}
          hitSlop={8}
          onPress={onAction}
          className="flex-row items-center gap-1">
          <BloomText type="label" className="text-[12px] text-muted">
            {actionLabel}
          </BloomText>
          <BloomChevron color={Colors.light.textSecondary} size={11} />
        </BloomPressable>
      ) : null}
    </View>
  );
}
