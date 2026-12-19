import { View } from 'react-native';

import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { cn } from '@/lib/cn';

type SegmentOption<T extends string> = {
  value: T;
  label: string;
};

type BloomSegmentedProps<T extends string> = {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  className?: string;
};

/** The editorial pill switch used for Day / Week / Month. */
export function BloomSegmented<T extends string>({ options, value, onChange, className }: BloomSegmentedProps<T>) {
  return (
    <View className={cn('flex-row items-center rounded-full bg-gold-soft/40 p-1', className)}>
      {options.map((option) => {
        const active = option.value === value;
        return (
          <BloomPressable
            key={option.value}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(option.value)}
            className={cn(
              'items-center justify-center rounded-full px-4 py-2',
              active ? 'bg-surface shadow-paper' : 'bg-transparent',
            )}>
            <BloomText
              type="label"
              className={cn('text-[12px]', active ? 'font-sans-semibold text-ink' : 'text-muted')}>
              {option.label}
            </BloomText>
          </BloomPressable>
        );
      })}
    </View>
  );
}
