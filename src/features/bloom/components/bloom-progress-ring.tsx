import type { ReactNode } from 'react';
import { useEffect } from 'react';
import { View } from 'react-native';
import Animated, { useAnimatedProps, useSharedValue, withTiming } from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

import { Colors } from '@/constants/theme';
import { timing } from '@/lib/motion';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

type RingProps = {
  ratio: number;
  size?: number;
  stroke?: number;
  trackColor?: string;
  color?: string;
  children?: ReactNode;
  /** A partial inner track (the gold quick segment) in the Home ring. */
  accentRatio?: number;
  accentColor?: string;
};

export function BloomRing({
  ratio,
  size = 64,
  stroke = 4,
  trackColor = Colors.light.line,
  color = Colors.light.hero,
  accentRatio = 0,
  accentColor = Colors.light.goldSoft,
  children,
}: RingProps) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const progress = useSharedValue(0);
  const accent = useSharedValue(0);

  useEffect(() => {
    progress.set(withTiming(Math.max(0, Math.min(1, ratio)), timing.draw));
    accent.set(withTiming(Math.max(0, Math.min(1, accentRatio)), timing.draw));
  }, [accent, accentRatio, progress, ratio]);

  const progressProps = useAnimatedProps(() => ({ strokeDashoffset: circumference * (1 - progress.get()) }));
  const accentProps = useAnimatedProps(() => ({ strokeDashoffset: circumference * (1 - accent.get()) }));

  return (
    <View style={{ width: size, height: size }} className="items-center justify-center">
      <Svg width={size} height={size} style={{ position: 'absolute', transform: [{ rotate: '-90deg' }] }}>
        <Circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke={trackColor} strokeWidth={stroke} />
        {accentRatio > 0 ? (
          <AnimatedCircle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={accentColor}
            strokeWidth={stroke}
            strokeLinecap="round"
            strokeDasharray={`${circumference} ${circumference}`}
            animatedProps={accentProps}
          />
        ) : null}
        <AnimatedCircle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          animatedProps={progressProps}
        />
      </Svg>
      {children}
    </View>
  );
}
