import { useState } from 'react';
import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomField } from '@/features/bloom/components/bloom-field';
import { BloomIcon } from '@/features/bloom/components/bloom-icon';
import { BloomPillButton } from '@/features/bloom/components/bloom-pill-button';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomSheetShell } from '@/features/bloom/components/bloom-sheet-shell';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { useBloomStore } from '@/features/bloom/store/bloom-store';
import type { BloomHabit, HabitIcon } from '@/features/bloom/types/bloom';
import { HABIT_ICON_OPTIONS, habitIconName, normalizeTime } from '@/features/bloom/utils/display';
import { confirmDelete } from '@/lib/confirm';
import { cn } from '@/lib/cn';

type BloomHabitSheetProps = {
  isOpen: boolean;
  habit: BloomHabit | null;
  onClose: () => void;
};

export function BloomHabitSheet({ isOpen, habit, onClose }: BloomHabitSheetProps) {
  return <BloomHabitSheetBody key={habit?.id ?? 'new-habit'} isOpen={isOpen} habit={habit} onClose={onClose} />;
}

function BloomHabitSheetBody({ isOpen, habit, onClose }: BloomHabitSheetProps) {
  const addHabit = useBloomStore((state) => state.addHabit);
  const updateHabit = useBloomStore((state) => state.updateHabit);
  const deleteHabit = useBloomStore((state) => state.deleteHabit);
  const remindersEnabled = useBloomStore((state) => state.remindersEnabled);

  const [name, setName] = useState(habit?.name ?? '');
  const [icon, setIcon] = useState<HabitIcon>(habit?.icon ?? 'meditation');
  const [target, setTarget] = useState(`${habit?.target ?? 1}`);
  const [unit, setUnit] = useState(habit?.unit ?? 'session');
  const [reminder, setReminder] = useState(habit?.reminder ?? '08:00');
  const [note, setNote] = useState(habit?.note ?? '');
  const [error, setError] = useState('');

  const targetNumber = Math.max(1, Math.round(Number(target) || 1));

  function save() {
    if (!name.trim()) {
      setError('Give the habit a short name.');
      return;
    }
    const normalized = normalizeTime(reminder, '08:00');
    if (!normalized) {
      setError('Enter a reminder time like 08:00 or 7:30 AM.');
      return;
    }
    if (habit) {
      updateHabit(habit.id, {
        name: name.trim(),
        icon,
        target: targetNumber,
        unit: unit.trim() || 'time',
        reminder: normalized,
        note: note.trim(),
      });
    } else {
      addHabit({
        name: name.trim(),
        icon,
        target: targetNumber,
        unit: unit.trim() || 'time',
        reminder: normalized,
        note: note.trim(),
      });
    }
    onClose();
  }

  function removeHabit() {
    if (!habit) return;
    confirmDelete({
      title: `Delete “${habit.name}”?`,
      message: 'Its history and streak will be removed.',
      onConfirm: () => {
        deleteHabit(habit.id);
        onClose();
      },
    });
  }

  return (
    <BloomSheetShell
      isOpen={isOpen}
      onClose={onClose}
      eyebrow={habit ? 'Edit habit' : 'New habit'}
      title={habit ? habit.name : 'Build a habit'}
      footer={
        <>
          <BloomPillButton label={habit ? 'Save changes' : 'Add habit'} tone="dark" onPress={save} />
          {habit ? (
            <BloomPillButton label="Delete habit" tone="outline" icon="trash-outline" onPress={removeHabit} />
          ) : null}
        </>
      }>
      <BloomField
        label="Name"
        value={name}
        onChangeText={(value) => {
          setName(value);
          setError('');
        }}
        placeholder="e.g. Stretch for 5 minutes"
        autoFocus={!habit}
      />
      <View className="gap-2">
        <BloomText type="micro" className="font-sans-medium text-[10px] uppercase tracking-[0.1em]">
          Icon
        </BloomText>
        <View className="flex-row flex-wrap gap-2">
          {HABIT_ICON_OPTIONS.map((option) => {
            const active = option.value === icon;
            return (
              <BloomPressable
                key={option.value}
                accessibilityRole="button"
                accessibilityLabel={option.label}
                accessibilityState={{ selected: active }}
                onPress={() => setIcon(option.value)}
                className={cn(
                  'h-11 w-11 items-center justify-center rounded-full border',
                  active ? 'border-transparent bg-gold-soft' : 'border-line bg-background',
                )}>
                <BloomIcon
                  name={habitIconName(option.value)}
                  size={18}
                  color={active ? Colors.light.gold : Colors.light.textSecondary}
                />
              </BloomPressable>
            );
          })}
        </View>
      </View>
      <View className="gap-1.5">
        <BloomText type="micro" className="font-sans-medium text-[10px] uppercase tracking-[0.1em]">
          Daily target
        </BloomText>
        <View className="flex-row items-center justify-between gap-2 rounded-2xl border border-line bg-background p-2">
          <BloomPressable
            accessibilityRole="button"
            accessibilityLabel="Decrease target"
            onPress={() => setTarget(`${Math.max(1, targetNumber - 1)}`)}
            className="h-10 w-10 items-center justify-center rounded-full border border-line bg-surface">
            <BloomIcon name="remove" size={17} color={Colors.light.text} />
          </BloomPressable>
          <BloomText type="numeral" className="text-[24px]">
            {targetNumber}
          </BloomText>
          <BloomPressable
            accessibilityRole="button"
            accessibilityLabel="Increase target"
            onPress={() => setTarget(`${Math.min(99, targetNumber + 1)}`)}
            className="h-10 w-10 items-center justify-center rounded-full border border-line bg-surface">
            <BloomIcon name="add" size={17} color={Colors.light.text} />
          </BloomPressable>
        </View>
      </View>
      <BloomField label="Unit" value={unit} onChangeText={setUnit} placeholder="glasses, pages, session…" />
      <BloomField
        label="Reminder"
        value={reminder}
        onChangeText={setReminder}
        placeholder="08:00"
        hint={remindersEnabled ? '24-hour or 7:30 AM. Sent daily at this time.' : '24-hour or 7:30 AM. Turn on gentle reminders on Home to receive it.'}
      />
      <BloomField
        label="Note"
        value={note}
        onChangeText={setNote}
        placeholder="A little encouragement…"
        multiline
      />
      {error ? (
        <BloomText type="meta" tone="clay" className="text-[11px]">
          {error}
        </BloomText>
      ) : null}
    </BloomSheetShell>
  );
}
