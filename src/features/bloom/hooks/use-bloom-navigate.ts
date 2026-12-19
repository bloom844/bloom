import { useRouter } from 'expo-router';

import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import type { BloomTab, CalendarView } from '@/features/bloom/types/bloom-ui';

const ROUTE: Record<BloomTab, string> = {
  home: '/',
  habits: '/habits',
  routines: '/routines',
  tasks: '/tasks',
  calendar: '/calendar',
};

/** Move between the five tabs from inside a screen (the capsule tab bar owns the visible shell). */
export function useBloomNavigate() {
  const router = useRouter();
  const setActiveTab = useBloomUiStore((state) => state.setActiveTab);
  const setSelectedDate = useBloomUiStore((state) => state.setSelectedDate);
  const setCalendarView = useBloomUiStore((state) => state.setCalendarView);

  function goTo(tab: BloomTab) {
    setActiveTab(tab);
    // Typed routes regenerate when the dev server sees the tab files, so the path is cast here.
    router.navigate(ROUTE[tab] as never);
  }

  function goToCalendarDay(day: string, view: CalendarView = 'day') {
    setSelectedDate(day);
    setCalendarView(view);
    goTo('calendar');
  }

  return { goTo, goToCalendarDay };
}
