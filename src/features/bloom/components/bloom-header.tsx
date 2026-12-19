import type { ComponentProps, ReactNode } from 'react';
import { View } from 'react-native';

import { Image } from '@/components/image';

import { BloomText } from '@/features/bloom/components/bloom-text';
import { cn } from '@/lib/cn';

type BloomHeaderProps = {
  eyebrow: string;
  title: string;
  subtitle?: string;
  art?: ComponentProps<typeof Image>['source'];
  artClassName?: string;
  accessory?: ReactNode;
  children?: ReactNode;
};

export function BloomHeader({ eyebrow, title, subtitle, art, artClassName, accessory, children }: BloomHeaderProps) {
  return (
    <View className="relative">
      {art ? (
        <View pointerEvents="none" className={cn('absolute z-10', artClassName ?? '-right-5 -top-4 h-44 w-44')}>
          <Image source={art} className="h-full w-full" contentFit="contain" transition={200} />
        </View>
      ) : null}
      {accessory ? <View className="absolute right-0 top-0">{accessory}</View> : null}
      <View className="gap-1.5">
        <BloomText type="section" className="text-[20px] leading-[22px] text-gold">
          {eyebrow}
        </BloomText>
        <BloomText type="headline" className="max-w-[78%] text-[32px] leading-[31px]">
          {title}
        </BloomText>
        {subtitle ? (
          <BloomText type="subtitle" className="max-w-[82%] text-[12px] leading-[16px]">
            {subtitle}
          </BloomText>
        ) : null}
      </View>
      {children ? <View className="gap-3.5 pt-4">{children}</View> : null}
    </View>
  );
}
