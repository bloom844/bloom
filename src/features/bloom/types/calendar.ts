import type { BloomIconName } from '@/features/bloom/components/bloom-icon';
import type { TimelineTone } from '@/features/bloom/components/bloom-timeline-row';

export interface BloomCalendarItem {
  id: string;
  timeLabel: string;
  minutes: number;
  title: string;
  kindLabel: string;
  icon: BloomIconName;
  tone: TimelineTone;
  checked: boolean;
  onToggle?: () => void;
  onOpen: () => void;
}

export interface BloomDayLoad {
  day: string;
  habitTotal: number;
  habitDone: number;
  taskTotal: number;
  taskDone: number;
  eventTotal: number;
}
