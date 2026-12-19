import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from 'react-native-reanimated';

import { Colors } from '@/constants/theme';
import { cn } from '@/lib/cn';
import { timing } from '@/lib/motion';

type BloomProgressBarProps = {
  ratio: number;
  color?: string;
  trackColor?: string;
  className?: string;
};

/** A slim editorial progress track that sweeps once to its value (timing.draw). */
export function BloomProgressBar({
  ratio,
  color = Colors.light.gold,
  trackColor = Colors.light.line,
  className,
}: BloomProgressBarProps) {
  const clamped = Math.max(0, Math.min(1, ratio));
  const progress = useSharedValue(clamped);

  useEffect(() => {
    progress.set(withTiming(clamped, timing.draw));
  }, [clamped, progress]);

  const fillStyle = useAnimatedStyle(() => ({ width: `${progress.get() * 100}%` }));

  return (
    <View
      style={{ backgroundColor: trackColor }}
      className={cn('h-1.5 w-full overflow-hidden rounded-full', className)}>
      <Animated.View style={[{ backgroundColor: color }, fillStyle]} className="h-full rounded-full" />
    </View>
  );
}
