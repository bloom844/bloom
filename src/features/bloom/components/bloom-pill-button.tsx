import type { ReactNode } from 'react';
import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomArrow, BloomIcon, type BloomIconName } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { cn } from '@/lib/cn';

export type BloomButtonTone = 'cream' | 'dark' | 'gold' | 'outline' | 'surface';

type BloomPillButtonProps = {
  label: string;
  onPress?: () => void;
  tone?: BloomButtonTone;
  icon?: BloomIconName;
  arrow?: boolean;
  compact?: boolean;
  disabled?: boolean;
  leading?: ReactNode;
  className?: string;
  accessibilityLabel?: string;
};

const TONE_BG: Record<BloomButtonTone, string> = {
  cream: 'bg-on-hero',
  dark: 'bg-ink',
  gold: 'bg-gold',
  outline: 'border border-line bg-transparent',
  surface: 'border border-line bg-surface shadow-paper',
};

const LIGHT_TEXT: BloomButtonTone[] = ['dark', 'gold'];

export function BloomPillButton({
  label,
  onPress,
  tone = 'cream',
  icon,
  arrow = false,
  compact = false,
  disabled = false,
  leading,
  className,
  accessibilityLabel,
}: BloomPillButtonProps) {
  const foreground = LIGHT_TEXT.includes(tone) ? Colors.light.onHero : Colors.light.text;
  return (
    <BloomPressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityState={{ disabled }}
      disabled={disabled}
      onPress={onPress}
      haptic={disabled ? 'none' : 'selection'}
      className={cn(
        'flex-row items-center justify-center gap-2 rounded-full',
        compact ? 'px-3.5 py-2' : 'px-4 py-3',
        TONE_BG[tone],
        disabled ? 'opacity-45' : '',
        className,
      )}>
      {leading}
      {icon ? <BloomIcon name={icon} size={15} color={foreground} /> : null}
      <BloomText type="button" tone={LIGHT_TEXT.includes(tone) ? 'onHero' : 'ink'} className="text-[13px]">
        {label}
      </BloomText>
      {arrow ? (
        <View className="pl-0.5">
          <BloomArrow color={foreground} size={15} />
        </View>
      ) : null}
    </BloomPressable>
  );
}
