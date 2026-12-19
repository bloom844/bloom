import type { ComponentProps } from 'react';
import { View } from 'react-native';

import { Image } from '@/components/image';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { cn } from '@/lib/cn';

type ArtSource = ComponentProps<typeof Image>['source'];

type BloomQuoteCardProps = {
  quote: string;
  art: ArtSource;
  attribution?: string;
  className?: string;
};

/** The paper quote banner with a gold opening mark and a misty ridge photograph. */
export function BloomQuoteCard({ quote, art, attribution, className }: BloomQuoteCardProps) {
  return (
    <View className={cn('relative min-h-[88px] overflow-hidden rounded-[21px] border border-line/70 bg-surface shadow-paper', className)}>
      <Image
        source={art}
        className="absolute bottom-0 right-0 h-full w-[52%]"
        contentFit="cover"
        contentPosition="right center"
        transition={200}
      />
      <View className="max-w-[64%] flex-row gap-2.5 p-4 pr-0">
        <BloomText className="font-serif text-[27px] leading-[22px] text-gold">“</BloomText>
        <View className="flex-1 gap-1.5 pt-0.5">
          <BloomText type="quote" className="text-[15px] leading-[18px]">
            {quote}
          </BloomText>
          <BloomText type="micro" className="font-sans-medium text-[9px] tracking-[0.12em] text-muted">
            {attribution ? `— ${attribution.toUpperCase()}` : '— UNKNOWN'}
          </BloomText>
        </View>
      </View>
    </View>
  );
}
