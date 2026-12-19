import { useEffect } from 'react';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Colors } from '@/constants/theme';
import { BloomIcon } from '@/features/bloom/components/bloom-icon';
import { timing } from '@/lib/motion';

/**
 * A tiny bloom that unfurls once when a daily habit reaches its full target.
 * Plays in 500ms (timing.draw) and rests as a gold leaf.
 */
export function BloomGlyph({ active }: { active: boolean }) {
  const unfurl = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    unfurl.set(withTiming(active ? 1 : 0, timing.draw));
  }, [active, unfurl]);

  const style = useAnimatedStyle(() => ({
    opacity: unfurl.get(),
    transform: [{ scale: 0.5 + unfurl.get() * 0.5 }, { rotate: `${-25 + unfurl.get() * 25}deg` }],
  }));

  return (
    <Animated.View style={style}>
      <BloomIcon name="leaf" color={Colors.light.gold} size={15} />
    </Animated.View>
  );
}
