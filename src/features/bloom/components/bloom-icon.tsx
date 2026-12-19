import { Ionicons } from '@expo/vector-icons';
import type { ComponentProps } from 'react';
import { View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

export type BloomIconName = ComponentProps<typeof Ionicons>['name'];

/** Small hand-drawn chevron for tappable rows; never a bare icon-font chevron. */
export function BloomChevron({
  color,
  size = 16,
  direction = 'right',
}: {
  color: string;
  size?: number;
  direction?: 'right' | 'left' | 'down';
}) {
  const rotate = direction === 'left' ? '180deg' : direction === 'down' ? '90deg' : '0deg';
  return (
    <View style={{ width: size, height: size * 1.5, transform: [{ rotate }] }} className="items-center justify-center">
      <Svg width={size} height={size * 1.6} viewBox="0 0 12 20">
        <Path d="M3 3 L9 10 L3 17" stroke={color} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Svg>
    </View>
  );
}

export function BloomArrow({ color, size = 16 }: { color: string; size?: number }) {
  return <Ionicons name="arrow-forward" size={size} color={color} />;
}

export function BloomIcon({ name, color, size = 18 }: { name: BloomIconName; color: string; size?: number }) {
  return <Ionicons name={name} size={size} color={color} />;
}
