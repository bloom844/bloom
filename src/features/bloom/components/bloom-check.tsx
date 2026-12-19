import { useEffect } from 'react';
import Animated, { cancelAnimation, useAnimatedStyle, useReducedMotion, useSharedValue, withSequence, withTiming } from 'react-native-reanimated';
import { PressableFeedback } from 'heroui-native';
import { Presets } from 'react-native-pulsar';

import { Colors } from '@/constants/theme';
import { BloomIcon } from '@/features/bloom/components/bloom-icon';
import { timing } from '@/lib/motion';

type BloomCheckProps = {
  checked: boolean;
  size?: 'sm' | 'md' | 'lg';
  onPress?: () => void;
  /** Fires when the control turns on, so the signature bloom-tick plays with the right haptic. */
  onComplete?: () => void;
  tone?: 'ink' | 'hero' | 'gold' | 'moss';
};

const SIZE = { sm: 20, md: 23, lg: 27 } as const;

/**
 * The completion circle used on every task, habit, routine step and calendar item.
 * When it turns on, the circle fills, the check draws in, and a soft petal ring
 * expands once — the "Bloom tick" signature moment.
 */
export function BloomCheck({ checked, size = 'md', onPress, onComplete, tone = 'ink' }: BloomCheckProps) {
  const reduced = useReducedMotion();
  const dim = SIZE[size];
  const icon = size === 'sm' ? 13 : size === 'md' ? 15 : 17;
  const fill = useSharedValue(checked ? 1 : 0);
  const pulse = useSharedValue(0);
  const scale = useSharedValue(1);

  useEffect(() => {
    fill.set(withTiming(checked ? 1 : 0, timing.enter));
    if (!checked || reduced) return;
    pulse.set(0);
    pulse.set(withTiming(1, timing.draw));
    scale.set(
      withSequence(
        withTiming(1.12, { duration: 140, easing: timing.enter.easing }),
        withTiming(1, timing.enter),
      ),
    );
    return () => {
      cancelAnimation(pulse);
      cancelAnimation(scale);
    };
  }, [checked, fill, pulse, reduced, scale]);

  const fillStyle = useAnimatedStyle(() => ({
    opacity: fill.get(),
    transform: [{ scale: 0.4 + fill.get() * 0.6 }],
  }));
  const checkStyle = useAnimatedStyle(() => ({
    opacity: fill.get(),
    transform: [{ scale: 0.5 + fill.get() * 0.5 }],
  }));
  const pulseStyle = useAnimatedStyle(() => ({
    opacity: pulse.get() === 0 ? 0 : (1 - pulse.get()) * 0.45,
    transform: [{ scale: 1 + pulse.get() * 0.95 }],
  }));
  const scaleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));

  const solidTone = tone === 'moss' || tone === 'gold' || tone === 'hero';
  const fillClass = tone === 'moss' ? 'bg-moss' : tone === 'gold' ? 'bg-gold' : tone === 'hero' ? 'bg-hero' : 'bg-ink';
  const iconColor = solidTone ? Colors.light.onHero : Colors.light.backgroundElement;

  return (
    <Animated.View style={[{ width: dim, height: dim }, scaleStyle]} className="items-center justify-center">
      {checked ? (
        <Animated.View
          style={[{ width: dim, height: dim }, pulseStyle]}
          className="absolute rounded-full border border-gold"
        />
      ) : null}
      <PressableFeedback
        accessibilityRole="button"
        accessibilityState={{ checked }}
        accessibilityLabel={checked ? 'Mark as not done' : 'Mark as done'}
        hitSlop={10}
        isDisabled={!onPress}
        onPress={() => {
          if (!onPress) return;
          if (!checked) {
            Presets.System.impactMedium();
            onComplete?.();
          } else {
            Presets.System.selection();
          }
          onPress();
        }}
        className="items-center justify-center">
        <Animated.View style={[fillStyle, { width: dim, height: dim }]} className={`absolute rounded-full ${fillClass}`} />
        <Animated.View
          style={{ width: dim, height: dim }}
          className={checked && solidTone ? 'rounded-full border border-transparent' : 'rounded-full border border-ink'}>
          <Animated.View style={checkStyle} className="h-full w-full items-center justify-center">
            <BloomIcon name="checkmark" color={iconColor} size={icon} />
          </Animated.View>
        </Animated.View>
      </PressableFeedback>
    </Animated.View>
  );
}
