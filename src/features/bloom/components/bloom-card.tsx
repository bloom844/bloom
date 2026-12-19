import type { ReactNode } from 'react';
import { View } from 'react-native';

import { cn } from '@/lib/cn';

/**
 * Bloom's paper card primitive. It lives under src/components so screens compose it
 * instead of hand-rolling bg-surface cards, while keeping the editorial radius,
 * warm hairline and soft shadow the five references use.
 */
export function BloomCard({
  children,
  className,
  padded = true,
}: {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}) {
  return (
    <View
      className={cn(
        'overflow-hidden rounded-[21px] border border-line/80 bg-surface shadow-paper',
        padded ? 'p-4' : 'p-0',
        className,
      )}>
      {children}
    </View>
  );
}
