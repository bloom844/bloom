import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomChevron, BloomIcon, type BloomIconName } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomRing } from '@/features/bloom/components/bloom-progress-ring';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { cn } from '@/lib/cn';

type BloomStatTileProps = {
  label: string;
  value?: string;
  detail?: string;
  icon?: BloomIconName;
  ringRatio?: number;
  ringPercent?: number;
  nested?: boolean;
  onPress?: () => void;
};

/** The small metric tile used on Home and Habits: ring or gold icon, serif numeral, label. */
export function BloomStatTile({
  label,
  value,
  detail,
  icon,
  ringRatio,
  ringPercent,
  nested = false,
  onPress,
}: BloomStatTileProps) {
  const labelLine = (
    <View className="flex-row items-center gap-1">
      <BloomText type="label" className="font-sans-medium text-[11.5px] leading-[15px] text-ink">
        {label}
      </BloomText>
      {onPress ? <BloomChevron color={Colors.light.textSecondary} size={9} /> : null}
    </View>
  );

  const content = (
    <>
      {typeof ringPercent === 'number' ? (
        <BloomRing
          ratio={ringRatio ?? 0}
          size={44}
          stroke={3.5}
          color={Colors.light.hero}
          trackColor={Colors.light.goldSoft}>
          <BloomText type="label" className="font-sans-medium text-[11px] leading-[13px] text-ink">
            {ringPercent}%
          </BloomText>
        </BloomRing>
      ) : null}
      {icon ? <BloomIcon name={icon} size={19} color={Colors.light.gold} /> : null}
      {value ? (
        <BloomText type="numeral" className="text-[24px] leading-[26px]">
          {value}
        </BloomText>
      ) : null}
      {labelLine}
      {detail ? (
        <BloomText type="micro" className="text-[10.5px] leading-[13px]">
          {detail}
        </BloomText>
      ) : null}
    </>
  );

  const surfaceClass = cn(
    'flex-1 items-center justify-center gap-1 rounded-[21px]',
    nested
      ? 'rounded-2xl bg-background p-3'
      : 'border border-line/80 bg-surface p-3 shadow-paper',
  );

  if (onPress) {
    return (
      <BloomPressable
        accessibilityRole="button"
        accessibilityLabel={label}
        onPress={onPress}
        className={surfaceClass}>
        {content}
      </BloomPressable>
    );
  }

  return <View className={surfaceClass}>{content}</View>;
}
