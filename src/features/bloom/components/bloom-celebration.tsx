import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';
import { Presets } from 'react-native-pulsar';

import { BloomGlyph } from '@/features/bloom/components/bloom-bloom-glyph';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import type { CelebrationKind } from '@/features/bloom/types/bloom-ui';
import { timing } from '@/lib/motion';

const COPY: Record<CelebrationKind, { eyebrow: string; line: string }> = {
  task: { eyebrow: 'Task complete', line: 'One thing lighter.' },
  habit: { eyebrow: 'Habit complete', line: 'Consistency is blooming.' },
  step: { eyebrow: 'Step complete', line: 'Keep the rhythm going.' },
  routine: { eyebrow: 'Routine complete', line: 'A whole ritual well done.' },
};

/**
 * The goal celebration: a small paper card blooms in with a gold ring and unfurling
 * leaf, plays one success haptic, then rests briefly before fading away.
 */
export function BloomCelebration() {
  const key = useBloomUiStore((state) => state.celebrationKey);
  const title = useBloomUiStore((state) => state.celebrationTitle);
  const kind = useBloomUiStore((state) => state.celebrationKind);
  const clearCelebration = useBloomUiStore((state) => state.clearCelebration);
  const reduced = useReducedMotion();
  const enter = useSharedValue(0);
  const ring = useSharedValue(0);

  useEffect(() => {
    if (key === null) return;
    Presets.System.notificationSuccess();
    enter.set(0);
    ring.set(0);
    if (!reduced) {
      enter.set(withTiming(1, timing.enter));
      ring.set(withTiming(1, timing.draw));
    } else {
      enter.set(1);
    }
    const timer = setTimeout(() => clearCelebration(), 2100);
    return () => {
      clearTimeout(timer);
      cancelAnimation(enter);
      cancelAnimation(ring);
    };
  }, [clearCelebration, enter, key, reduced, ring]);

  const cardStyle = useAnimatedStyle(() => ({
    opacity: enter.get(),
    transform: [
      { translateY: (1 - enter.get()) * 18 },
      { scale: 0.94 + enter.get() * 0.06 },
    ],
  }));
  const ringStyle = useAnimatedStyle(() => ({
    opacity: ring.get() === 0 ? 0 : (1 - ring.get()) * 0.6,
    transform: [{ scale: 0.7 + ring.get() * 1.4 }],
  }));
  const leafStyle = useAnimatedStyle(() => ({
    opacity: enter.get(),
    transform: [
      { scale: 0.6 + enter.get() * 0.4 },
      { rotate: `${-20 + enter.get() * 20}deg` },
    ],
  }));

  if (key === null) return null;
  const copy = COPY[kind];

  return (
    <View pointerEvents="box-none" className="absolute inset-0 items-center justify-center px-8">
      <BloomPressable
        accessibilityRole="button"
        accessibilityLabel="Dismiss celebration"
        onPress={clearCelebration}
        haptic="none"
        className="w-full max-w-[320px]">
        <Animated.View
          style={cardStyle}
          className="items-center gap-2 rounded-[24px] border border-line bg-surface p-5 shadow-float">
          <View className="h-14 w-14 items-center justify-center">
            <Animated.View
              style={ringStyle}
              className="absolute h-14 w-14 rounded-full border border-gold"
            />
            <Animated.View
              style={leafStyle}
              className="h-11 w-11 items-center justify-center rounded-full bg-gold-soft/60">
              <View className="scale-[1.7]">
                <BloomGlyph active />
              </View>
            </Animated.View>
          </View>
          <BloomText type="eyebrow" className="text-[10px] uppercase tracking-wide">
            {copy.eyebrow}
          </BloomText>
          <BloomText type="cardTitle" className="text-center text-[21px] leading-[24px]">
            {title}
          </BloomText>
          <BloomText type="subtitle" className="text-center text-[12px]">
            {copy.line}
          </BloomText>
        </Animated.View>
      </BloomPressable>
    </View>
  );
}
