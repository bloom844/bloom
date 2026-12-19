import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomChevron } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { addDays, formatLongDate, todayKey } from '@/features/bloom/utils/date';

type BloomDateStepperProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
};

/** A calm day-by-day picker: previous / long date / next with a quick Today jump. */
export function BloomDateStepper({ label, value, onChange }: BloomDateStepperProps) {
  const today = todayKey();
  return (
    <View className="gap-1.5">
      <BloomText type="micro" className="font-sans-medium text-[10px] uppercase tracking-[0.1em]">
        {label}
      </BloomText>
      <View className="flex-row items-center justify-between gap-2 rounded-2xl border border-line bg-background px-2 py-2">
        <BloomPressable
          accessibilityRole="button"
          accessibilityLabel="Previous day"
          onPress={() => onChange(addDays(value, -1))}
          className="h-9 w-9 items-center justify-center rounded-full">
          <BloomChevron color={Colors.light.text} size={13} direction="left" />
        </BloomPressable>
        <BloomText type="rowTitle" className="text-[15px]">
          {formatLongDate(value)}
        </BloomText>
        <BloomPressable
          accessibilityRole="button"
          accessibilityLabel="Next day"
          onPress={() => onChange(addDays(value, 1))}
          className="h-9 w-9 items-center justify-center rounded-full">
          <BloomChevron color={Colors.light.text} size={13} />
        </BloomPressable>
      </View>
      {value !== today ? (
        <BloomPressable
          accessibilityRole="button"
          onPress={() => onChange(today)}
          className="self-start rounded-full border border-line px-3 py-1.5">
          <BloomText type="micro" className="font-sans-medium text-[10px] text-gold">
            Jump to today
          </BloomText>
        </BloomPressable>
      ) : null}
    </View>
  );
}
