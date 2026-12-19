import { useState } from 'react';
import { View } from 'react-native';

import { BloomDateStepper } from '@/features/bloom/components/bloom-date-stepper';
import { BloomField } from '@/features/bloom/components/bloom-field';
import { BloomPillButton } from '@/features/bloom/components/bloom-pill-button';
import { BloomSheetShell } from '@/features/bloom/components/bloom-sheet-shell';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { useBloomStore } from '@/features/bloom/store/bloom-store';
import type { BloomEvent } from '@/features/bloom/types/bloom';
import { normalizeTime } from '@/features/bloom/utils/display';
import { confirmDelete } from '@/lib/confirm';

type BloomEventSheetProps = {
  isOpen: boolean;
  event: BloomEvent | null;
  defaultDate: string;
  onClose: () => void;
};

export function BloomEventSheet({ isOpen, event, defaultDate, onClose }: BloomEventSheetProps) {
  return (
    <BloomEventSheetBody
      key={event?.id ?? `new-event-${defaultDate}`}
      isOpen={isOpen}
      event={event}
      defaultDate={defaultDate}
      onClose={onClose}
    />
  );
}

function BloomEventSheetBody({ isOpen, event, defaultDate, onClose }: BloomEventSheetProps) {
  const addEvent = useBloomStore((state) => state.addEvent);
  const updateEvent = useBloomStore((state) => state.updateEvent);
  const deleteEvent = useBloomStore((state) => state.deleteEvent);

  const [title, setTitle] = useState(event?.title ?? '');
  const [date, setDate] = useState(event?.date ?? defaultDate);
  const [time, setTime] = useState(event?.time ?? '12:00');
  const [note, setNote] = useState(event?.note ?? '');
  const [error, setError] = useState('');

  function save() {
    if (!title.trim()) {
      setError('Give the event a short title.');
      return;
    }
    const normalized = normalizeTime(time, '12:00');
    if (!normalized) {
      setError('Enter a time like 12:00 or 6:30 PM.');
      return;
    }
    if (event) {
      updateEvent(event.id, { title: title.trim(), date, time: normalized, note: note.trim() });
    } else {
      addEvent({ title: title.trim(), date, time: normalized, note: note.trim() });
    }
    onClose();
  }

  function removeEvent() {
    if (!event) return;
    confirmDelete({
      title: `Delete “${event.title}”?`,
      message: 'This event will be removed from the calendar.',
      onConfirm: () => {
        deleteEvent(event.id);
        onClose();
      },
    });
  }

  return (
    <BloomSheetShell
      isOpen={isOpen}
      onClose={onClose}
      eyebrow={event ? 'Edit event' : 'New event'}
      title={event ? event.title : 'Add an event'}
      footer={
        <>
          <BloomPillButton label={event ? 'Save changes' : 'Add event'} tone="dark" onPress={save} />
          {event ? (
            <BloomPillButton label="Delete event" tone="outline" icon="trash-outline" onPress={removeEvent} />
          ) : null}
        </>
      }>
      <BloomField
        label="Title"
        value={title}
        onChangeText={(value) => {
          setTitle(value);
          setError('');
        }}
        placeholder="e.g. Coffee with Maya"
        autoFocus={!event}
      />
      <BloomDateStepper label="Date" value={date} onChange={setDate} />
      <BloomField label="Time" value={time} onChangeText={setTime} placeholder="12:00" hint="24-hour or 6:30 PM" />
      <View className="gap-1.5">
        <BloomField
          label="Note"
          value={note}
          onChangeText={setNote}
          placeholder="Where, with whom, anything to remember…"
          multiline
        />
      </View>
      {error ? (
        <BloomText type="meta" tone="clay" className="text-[11px]">
          {error}
        </BloomText>
      ) : null}
    </BloomSheetShell>
  );
}
