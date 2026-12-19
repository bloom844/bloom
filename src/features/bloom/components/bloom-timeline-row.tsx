import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomCard } from '@/features/bloom/components/bloom-card';
import { BloomCheck } from '@/features/bloom/components/bloom-check';
import { BloomChevron, BloomIcon, type BloomIconName } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { cn } from '@/lib/cn';

export type TimelineTone = 'habit' | 'task' | 'event';

type BloomTimelineRowProps = {
  time: string;
  title: string;
  kindLabel: string;
  icon: BloomIconName;
  tone: TimelineTone;
  checked?: boolean;
  onToggle?: () => void;
  onOpen: () => void;
  isLast?: boolean;
};

const TONE_CIRCLE: Record<TimelineTone, string> = {
  habit: 'bg-moss-soft',
  task: 'bg-gold-soft/60',
  event: 'bg-sky-soft',
};

const TONE_DOT: Record<TimelineTone, string> = {
  habit: 'bg-moss',
  task: 'bg-gold',
  event: 'bg-sky',
};

const TONE_ICON: Record<TimelineTone, string> = {
  habit: Colors.light.moss,
  task: Colors.light.gold,
  event: Colors.light.sky,
};

/** One calendar timeline entry: time rail, connector dot and a raised paper card. */
export function BloomTimelineRow({
  time,
  title,
  kindLabel,
  icon,
  tone,
  checked = false,
  onToggle,
  onOpen,
  isLast = false,
}: BloomTimelineRowProps) {
  return (
    <View className="flex-row gap-2">
      <View className="w-[58px] items-end pt-4">
        <BloomText type="meta" className="text-[10px]">
          {time}
        </BloomText>
      </View>
      <View className="w-4 items-center">
        {isLast ? null : <View className="absolute bottom-0 top-0 w-px bg-line" />}
        <View className="pt-4">
          <View className={cn('h-2 w-2 rounded-full', TONE_DOT[tone])} />
        </View>
      </View>
      <BloomCard padded={false} className="flex-1">
        <View className="flex-row items-center gap-2.5 p-3">
          <View className={cn('h-10 w-10 items-center justify-center rounded-full', TONE_CIRCLE[tone])}>
            {tone === 'task' && !checked ? (
              <View className="h-5 w-5 rounded-full border border-ink/70" />
            ) : (
              <BloomIcon name={icon} size={18} color={TONE_ICON[tone]} />
            )}
          </View>
          <BloomPressable
            accessibilityRole="button"
            accessibilityLabel={`Open ${title}`}
            onPress={onOpen}
            className="flex-1 gap-0.5">
            <BloomText type="rowTitle" className="text-[15px]">
              {title}
            </BloomText>
            <BloomText type="meta" className="text-[11px]">
              {kindLabel}
            </BloomText>
          </BloomPressable>
          {onToggle ? (
            <BloomCheck
              checked={checked}
              tone={tone === 'habit' ? 'moss' : 'ink'}
              onPress={onToggle}
            />
          ) : null}
          <BloomPressable
            accessibilityRole="button"
            accessibilityLabel={`Edit ${title}`}
            hitSlop={8}
            haptic="none"
            onPress={onOpen}
            className="pl-0.5">
            <BloomChevron color={Colors.light.textSecondary} size={12} />
          </BloomPressable>
        </View>
      </BloomCard>
    </View>
  );
}
