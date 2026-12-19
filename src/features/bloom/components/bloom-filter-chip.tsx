import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomIcon, type BloomIconName } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { cn } from '@/lib/cn';

type BloomFilterChipProps = {
  label: string;
  icon: BloomIconName;
  count: number;
  active: boolean;
  onPress: () => void;
};

/** Category filter pill with a live count badge (All / Work / Personal / Health). */
export function BloomFilterChip({ label, icon, count, active, onPress }: BloomFilterChipProps) {
  return (
    <BloomPressable
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      accessibilityLabel={`${label}, ${count} open`}
      onPress={onPress}
      className={cn(
        'flex-row items-center gap-1.5 rounded-full px-3 py-2',
        active ? 'bg-gold-soft' : 'border border-line bg-surface shadow-paper',
      )}>
      <BloomIcon name={icon} size={14} color={Colors.light.text} />
      <BloomText type="label" className={cn('text-[12px]', active ? 'font-sans-semibold text-ink' : 'text-ink')}>
        {label}
      </BloomText>
      <View className={cn('h-5 min-w-5 items-center justify-center rounded-full px-1', active ? 'bg-gold/25' : 'bg-line/70')}>
        <BloomText type="micro" className="font-sans-medium text-[10px] leading-[12px] text-ink/75">
          {count}
        </BloomText>
      </View>
    </BloomPressable>
  );
}
