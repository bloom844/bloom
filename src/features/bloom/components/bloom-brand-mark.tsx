import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { cancelAnimation, useAnimatedStyle, useReducedMotion, useSharedValue, withRepeat, withSequence, withTiming } from 'react-native-reanimated';

import { Colors } from '@/constants/theme';
import { BloomIcon } from '@/features/bloom/components/bloom-icon';
import { timing } from '@/lib/motion';

/** Top-left persistent brand mark: a tiny gold leaf that breathes once every few seconds. */
export function BloomMark() {
  const reduced = useReducedMotion();
  const scale = useSharedValue(1);
  const turn = useSharedValue(-10);

  useEffect(() => {
    if (reduced) return;
    scale.set(withRepeat(withSequence(withTiming(1.08, timing.draw), withTiming(1, timing.draw)), -1, true));
    turn.set(withRepeat(withSequence(withTiming(8, timing.draw), withTiming(-10, timing.draw)), -1, true));
    return () => {
      cancelAnimation(scale);
      cancelAnimation(turn);
    };
  }, [reduced, scale, turn]);

  const markStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }, { rotate: `${turn.get()}deg` }],
  }));

  return (
    <View className="h-7 w-7 items-center justify-center rounded-full bg-gold-soft/45">
      <Animated.View style={markStyle}>
        <BloomIcon name="leaf" color={Colors.light.gold} size={14} />
      </Animated.View>
    </View>
  );
}
