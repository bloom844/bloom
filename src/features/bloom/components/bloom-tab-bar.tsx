import { View } from 'react-native';
import type { BottomTabBarProps } from 'expo-router/js-tabs';

import { Colors } from '@/constants/theme';
import { BloomIcon, type BloomIconName } from '@/features/bloom/components/bloom-icon';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import type { BloomTab } from '@/features/bloom/types/bloom-ui';
import { cn } from '@/lib/cn';

type TabMeta = {
  label: string;
  activeIcon: BloomIconName;
  icon: BloomIconName;
};

const TABS: Record<string, TabMeta> = {
  index: { label: 'Home', activeIcon: 'home', icon: 'home-outline' },
  habits: { label: 'Habits', activeIcon: 'leaf', icon: 'leaf-outline' },
  routines: { label: 'Routines', activeIcon: 'sync-circle', icon: 'sync-circle-outline' },
  tasks: { label: 'Tasks', activeIcon: 'checkbox', icon: 'checkbox-outline' },
  calendar: { label: 'Calendar', activeIcon: 'calendar', icon: 'calendar-outline' },
};

const TAB_BY_ROUTE: Record<string, BloomTab> = {
  index: 'home',
  habits: 'habits',
  routines: 'routines',
  tasks: 'tasks',
  calendar: 'calendar',
};

/** Floating warm-white capsule tab bar, shared by all five screens. */
export function BloomTabBar({ state, navigation, insets }: BottomTabBarProps) {
  const setActiveTab = useBloomUiStore((store) => store.setActiveTab);
  return (
    <View
      pointerEvents="box-none"
      style={{ paddingBottom: Math.max(insets.bottom, 10) }}
      className="absolute bottom-0 left-0 right-0 px-3">
      <View className="flex-row items-center rounded-full border border-line/70 bg-surface/95 px-2 py-2 shadow-float">
        {state.routes.map((route, index) => {
          const meta = TABS[route.name];
          if (!meta) return null;
          const focused = state.index === index;
          return (
            <BloomPressable
              key={route.key}
              accessibilityRole="tab"
              accessibilityState={{ selected: focused }}
              accessibilityLabel={meta.label}
              onPress={() => {
                const event = navigation.emit({
                  type: 'tabPress',
                  target: route.key,
                  canPreventDefault: true,
                });
                const tab = TAB_BY_ROUTE[route.name];
                if (tab) setActiveTab(tab);
                if (focused || event.defaultPrevented) return;
                navigation.navigate(route.name);
              }}
              className="flex-1 items-center justify-center gap-1 py-1.5">
              <BloomIcon
                name={focused ? meta.activeIcon : meta.icon}
                color={focused ? Colors.light.gold : Colors.light.textSecondary}
                size={21}
              />
              <BloomText
                type="micro"
                className={cn(
                  'text-[9.5px] leading-[12px]',
                  focused ? 'font-sans-medium text-gold' : 'text-muted',
                )}>
                {meta.label}
              </BloomText>
            </BloomPressable>
          );
        })}
      </View>
    </View>
  );
}
