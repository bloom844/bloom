import type { ComponentProps, ReactNode } from 'react';
import { View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

import { Image } from '@/components/image';
import { Colors } from '@/constants/theme';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { cn } from '@/lib/cn';

type ArtSource = ComponentProps<typeof Image>['source'];

type BloomPhotoCardProps = {
  eyebrow: string;
  title: string;
  art: ArtSource;
  artClassName?: string;
  artPosition?: ComponentProps<typeof Image>['contentPosition'];
  contentClassName?: string;
  titleClassName?: string;
  overlay?: 'left' | 'full' | 'none';
  className?: string;
  children?: ReactNode;
};

const GRADIENT_COLORS: Record<'left' | 'full', [string, string, string]> = {
  left: [Colors.light.heroFade, Colors.light.heroFade, Colors.light.heroClear],
  full: [Colors.light.heroFade, Colors.light.heroFade, Colors.light.heroClear],
};

const GRADIENT_LOCATIONS: Record<'left' | 'full', [number, number, number]> = {
  left: [0, 0.45, 1],
  full: [0, 0.5, 1],
};

/**
 * Espresso photo plate used for the app's feature cards: botanical photograph, cream
 * serif title and an optional gradient so copy always sits on deep espresso.
 */
export function BloomPhotoCard({
  eyebrow,
  title,
  art,
  artClassName,
  artPosition,
  contentClassName,
  titleClassName,
  overlay = 'left',
  className,
  children,
}: BloomPhotoCardProps) {
  const gradientColors = overlay === 'left' ? GRADIENT_COLORS.left : GRADIENT_COLORS.full;
  const gradientLocations = overlay === 'left' ? GRADIENT_LOCATIONS.left : GRADIENT_LOCATIONS.full;
  return (
    <View className={cn('relative overflow-hidden rounded-[21px] bg-hero', className)}>
      <Image
        source={art}
        className={cn('absolute right-0 top-0 h-full w-[58%]', artClassName)}
        contentFit="cover"
        contentPosition={artPosition}
        transition={200}
      />
      {overlay === 'none' ? null : (
        <LinearGradient
          colors={gradientColors}
          locations={gradientLocations}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={{ position: 'absolute', left: 0, right: 0, top: 0, bottom: 0 }}
          pointerEvents="none"
        />
      )}
      <View className={cn('gap-2 p-4', contentClassName)}>
        <BloomText className="font-sans-medium text-[10px] leading-[13px] uppercase tracking-[0.09em] text-on-hero/80">
          {eyebrow}
        </BloomText>
        <BloomText type="featureTitle" className={cn('text-[23px] leading-[24px]', titleClassName)}>
          {title}
        </BloomText>
        {children}
      </View>
    </View>
  );
}
