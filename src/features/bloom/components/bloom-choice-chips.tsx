import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomIcon, type BloomIconName } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { cn } from '@/lib/cn';

export type BloomChoice<T extends string> = {
  value: T;
  label: string;
  icon?: BloomIconName;
};

type BloomChoiceChipsProps<T extends string> = {
  options: BloomChoice<T>[];
  value: T;
  onChange: (value: T) => void;
};

/** Selectable pill chips for form choices (category, priority, routine type). */
export function BloomChoiceChips<T extends string>({ options, value, onChange }: BloomChoiceChipsProps<T>) {
  return (
    <View className="flex-row flex-wrap gap-2">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <BloomPressable
            key={option.value}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            onPress={() => onChange(option.value)}
            className={cn(
              'flex-row items-center gap-1.5 rounded-full px-3.5 py-2',
              active ? 'bg-gold-soft' : 'border border-line bg-background',
            )}>
            {option.icon ? (
              <BloomIcon
                name={option.icon}
                size={14}
                color={active ? Colors.light.gold : Colors.light.textSecondary}
              />
            ) : null}
            <BloomText type="label" className={cn('text-[12px]', active ? 'text-ink' : 'text-muted')}>
              {option.label}
            </BloomText>
          </BloomPressable>
        );
      })}
    </View>
  );
}
