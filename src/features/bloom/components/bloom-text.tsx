import type { ComponentProps } from 'react';
import { Text } from 'react-native';

import { cn } from '@/lib/cn';

export type BloomType =
  | 'eyebrow'
  | 'headline'
  | 'section'
  | 'cardTitle'
  | 'featureTitle'
  | 'rowTitle'
  | 'body'
  | 'subtitle'
  | 'meta'
  | 'micro'
  | 'label'
  | 'button'
  | 'numeral'
  | 'quote'
  | 'quoteSmall';

const TYPE_CLASS: Record<BloomType, string> = {
  eyebrow: 'font-sans text-gold text-[12px] tracking-wide',
  headline: 'font-serif text-[31px] leading-[31px] tracking-tight text-ink',
  section: 'font-serif text-[20px] leading-[24px] text-ink',
  cardTitle: 'font-serif text-[19px] leading-[23px] text-ink',
  featureTitle: 'font-serif text-[23px] leading-[25px] tracking-tight text-on-hero',
  rowTitle: 'font-serif-medium text-[15px] leading-[19px] text-ink',
  body: 'font-sans text-[14px] leading-[20px] text-ink',
  subtitle: 'font-serif-light text-[13px] leading-[17px] text-muted',
  meta: 'font-sans text-[11px] leading-[14px] text-muted',
  micro: 'font-sans text-[10px] leading-[13px] text-muted',
  label: 'font-sans-medium text-[12px] leading-[16px] text-ink',
  button: 'font-sans-semibold text-[13px] leading-[16px] text-ink',
  numeral: 'font-serif text-[25px] leading-[26px] text-ink',
  quote: 'font-quote text-[16px] leading-[19px] text-ink',
  quoteSmall: 'font-quote text-[15px] leading-[18px] text-ink',
};

export type BloomTextProps = ComponentProps<typeof Text> & {
  type?: BloomType;
  tone?: 'ink' | 'muted' | 'gold' | 'onHero' | 'onHeroMuted' | 'clay' | 'moss' | 'sky';
  className?: string;
};

const TONE_CLASS: Record<NonNullable<BloomTextProps['tone']>, string> = {
  ink: 'text-ink',
  muted: 'text-muted',
  gold: 'text-gold',
  onHero: 'text-on-hero',
  onHeroMuted: 'text-on-hero/75',
  clay: 'text-clay',
  moss: 'text-moss',
  sky: 'text-sky',
};

export function BloomText({ type = 'body', tone, className, ...rest }: BloomTextProps) {
  return <Text className={cn(TYPE_CLASS[type], tone ? TONE_CLASS[tone] : null, className)} {...rest} />;
}
