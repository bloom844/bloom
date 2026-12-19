import type { ReactNode } from 'react';
import { View } from 'react-native';
import Animated, { Extrapolation, interpolate, useAnimatedRef, useAnimatedStyle, useScrollViewOffset } from 'react-native-reanimated';

type BloomScreenProps = {
  children: ReactNode;
};

/**
 * The scrolling screen canvas shared by every tab: paper background, safe-area padded
 * content, and a paper scrim behind the status bar that fades in as content scrolls under it.
 */
export function BloomScreen({ children }: BloomScreenProps) {
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const offset = useScrollViewOffset(scrollRef);
  const scrimStyle = useAnimatedStyle(() => ({
    opacity: interpolate(offset.get(), [0, 28], [0, 1], Extrapolation.CLAMP),
  }));

  return (
    <View className="flex-1 bg-background">
      <Animated.ScrollView
        ref={scrollRef}
        className="flex-1"
        contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-28 gap-5"
        showsVerticalScrollIndicator={false}>
        {children}
      </Animated.ScrollView>
      <Animated.View pointerEvents="none" style={scrimStyle} className="absolute left-0 right-0 top-0 h-safe bg-background" />
    </View>
  );
}
