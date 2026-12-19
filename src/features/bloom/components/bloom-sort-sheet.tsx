import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomIcon } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomSheetShell } from '@/features/bloom/components/bloom-sheet-shell';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import type { TaskSort } from '@/features/bloom/types/bloom-ui';
import { cn } from '@/lib/cn';

type BloomSortSheetProps = {
  isOpen: boolean;
  onClose: () => void;
};

const SORT_OPTIONS: { value: TaskSort; label: string; description: string }[] = [
  { value: 'smart', label: 'Smart order', description: 'Open tasks first, then by due time' },
  { value: 'priority', label: 'Priority', description: 'High priority first' },
  { value: 'alphabetical', label: 'Alphabetical', description: 'A to Z by title' },
];

export function BloomSortSheet({ isOpen, onClose }: BloomSortSheetProps) {
  const taskSort = useBloomUiStore((state) => state.taskSort);
  const setTaskSort = useBloomUiStore((state) => state.setTaskSort);
  return (
    <BloomSheetShell isOpen={isOpen} onClose={onClose} eyebrow="Tasks" title="Sort your tasks">
      <View className="gap-2">
        {SORT_OPTIONS.map((option) => {
          const active = option.value === taskSort;
          return (
            <BloomPressable
              key={option.value}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              onPress={() => {
                setTaskSort(option.value);
                onClose();
              }}
              className={cn(
                'flex-row items-center gap-3 rounded-2xl border p-3.5',
                active ? 'border-gold-soft bg-gold-soft/40' : 'border-line bg-background',
              )}>
              <View className="flex-1 gap-0.5">
                <BloomText type="rowTitle" className="text-[15px]">
                  {option.label}
                </BloomText>
                <BloomText type="meta" className="text-[11px]">
                  {option.description}
                </BloomText>
              </View>
              {active ? <BloomIcon name="checkmark-circle" size={20} color={Colors.light.gold} /> : null}
            </BloomPressable>
          );
        })}
      </View>
    </BloomSheetShell>
  );
}
