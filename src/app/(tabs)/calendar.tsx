import { ScrollView, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomCalendarMonth } from '@/features/bloom/components/bloom-calendar-month';
import { BloomCalendarWeek } from '@/features/bloom/components/bloom-calendar-week';
import { BloomCard } from '@/features/bloom/components/bloom-card';
import { BloomDayStrip } from '@/features/bloom/components/bloom-day-strip';
import { BloomHeader } from '@/features/bloom/components/bloom-header';
import { BloomIcon } from '@/features/bloom/components/bloom-icon';
import { BloomPhotoCard } from '@/features/bloom/components/bloom-photo-card';
import { BloomPillButton } from '@/features/bloom/components/bloom-pill-button';
import { BloomQuoteCard } from '@/features/bloom/components/bloom-quote-card';
import { BloomSegmented } from '@/features/bloom/components/bloom-segmented';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { BloomTimelineRow } from '@/features/bloom/components/bloom-timeline-row';
import { useCalendarScreen } from '@/features/bloom/hooks/use-calendar-screen';
import type { CalendarView } from '@/features/bloom/types/bloom-ui';
import { formatHeaderDateUpper } from '@/features/bloom/utils/date';
import { ART } from '@/features/bloom/utils/art';

const VIEW_OPTIONS: { value: CalendarView; label: string }[] = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' },
];

export default function CalendarScreen() {
  const {
    today,
    selectedDate,
    calendarView,
    setCalendarView,
    stripDays,
    items,
    loadForDays,
    addEvent,
    selectDay,
    selectDayAndOpen,
    goToday,
  } = useCalendarScreen();

  const isTodaySelected = selectedDate === today;
  const heroTitle = isTodaySelected ? 'Small steps\nmake a big day.' : `${formatHeaderDateUpper(selectedDate)}`;

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-28 gap-5">
      <BloomHeader
        eyebrow="Calendar"
        title={'A more\nbalanced you'}
        subtitle="Your habits, tasks, and events in one place."
        art={ART.calendarBranch}
        artClassName="absolute -right-6 -top-6 h-44 w-44"
      />

      <View className="flex-row items-center gap-2.5">
        <BloomSegmented options={VIEW_OPTIONS} value={calendarView} onChange={setCalendarView} />
        <View className="flex-1" />
        <BloomPillButton
          label="Today"
          tone="surface"
          compact
          icon="calendar-outline"
          accessibilityLabel="Jump to today"
          onPress={goToday}
        />
      </View>

      <BloomDayStrip days={stripDays} selectedDate={selectedDate} onSelect={selectDay} />

      <BloomPhotoCard
        art={ART.calendarHero}
        artClassName="w-[48%]"
        artPosition="right center"
        eyebrow={formatHeaderDateUpper(selectedDate)}
        title={isTodaySelected ? 'Small steps\nmake a big day.' : heroTitle}
        titleClassName="text-[25px] leading-[26px]"
        className="min-h-[156px]">
        <BloomText className="font-sans text-[12px] leading-[16px] text-on-hero/85">
          {isTodaySelected ? 'Stay present. You’ve got this.' : `${items.length} ${items.length === 1 ? 'item' : 'items'} planned for the day.`}
        </BloomText>
      </BloomPhotoCard>

      {calendarView === 'day' ? (
        <View className="gap-2.5">
          {items.length > 0 ? (
            items.map((item, index) => (
              <BloomTimelineRow
                key={item.id}
                time={item.timeLabel}
                title={item.title}
                kindLabel={item.kindLabel}
                icon={item.icon}
                tone={item.tone}
                checked={item.checked}
                onToggle={item.onToggle}
                onOpen={item.onOpen}
                isLast={index === items.length - 1}
              />
            ))
          ) : (
            <BloomCard className="items-center gap-2 p-5">
              <BloomText type="cardTitle" className="text-center text-[19px] leading-[23px]">
                Nothing planned yet
              </BloomText>
              <BloomText type="subtitle" className="text-center text-[12px]">
                A quiet day. Add an event if something is coming up.
              </BloomText>
              <BloomPillButton label="Add event" tone="outline" compact icon="add" onPress={addEvent} className="pt-1" />
            </BloomCard>
          )}
        </View>
      ) : null}

      {calendarView === 'week' ? (
        <BloomCalendarWeek
          days={loadForDays(stripDays)}
          selectedDate={selectedDate}
          today={today}
          onOpenDay={selectDayAndOpen}
        />
      ) : null}

      {calendarView === 'month' ? (
        <BloomCalendarMonth
          selectedDate={selectedDate}
          today={today}
          loadForDays={loadForDays}
          onChangeMonth={selectDay}
          onSelectDay={selectDay}
        />
      ) : null}

      {calendarView === 'day' ? (
        <BloomPillButton
          label="Add event"
          tone="surface"
          icon="add"
          accessibilityLabel={`Add event on ${selectedDate}`}
          onPress={addEvent}
        />
      ) : null}

      {calendarView === 'day' ? (
        <BloomQuoteCard quote={'A well-planned day\ncreates a calmer mind.'} art={ART.calendarRidge} />
      ) : null}

      {calendarView === 'month' ? (
        <View className="flex-row items-center justify-center gap-1.5 py-1">
          <BloomIcon name="information-circle-outline" size={13} color={Colors.light.textSecondary} />
          <BloomText type="meta" className="text-[11px]">
            Tap a day to see its timeline.
          </BloomText>
        </View>
      ) : null}
    </ScrollView>
  );
}
