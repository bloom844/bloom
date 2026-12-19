import { useState } from 'react';
import { View } from 'react-native';

import { BloomChoiceChips } from '@/features/bloom/components/bloom-choice-chips';
import { BloomField } from '@/features/bloom/components/bloom-field';
import { BloomPillButton } from '@/features/bloom/components/bloom-pill-button';
import { BloomSheetShell } from '@/features/bloom/components/bloom-sheet-shell';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { useBloomStore } from '@/features/bloom/store/bloom-store';
import type { BloomRoutine, RoutineType } from '@/features/bloom/types/bloom';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import { ROUTINE_TYPES } from '@/features/bloom/types/bloom';
import { confirmDelete } from '@/lib/confirm';

type BloomRoutineSheetProps = {
  isOpen: boolean;
  routine: BloomRoutine | null;
  defaultType?: RoutineType;
  onClose: () => void;
};

const ROUTINE_CHOICES = ROUTINE_TYPES.map((item) => ({ value: item.type, label: item.label }));

export function BloomRoutineSheet({ isOpen, routine, defaultType = 'morning', onClose }: BloomRoutineSheetProps) {
  return (
    <BloomRoutineSheetBody
      key={routine?.id ?? `new-routine-${defaultType}`}
      isOpen={isOpen}
      routine={routine}
      defaultType={defaultType}
      onClose={onClose}
    />
  );
}

function BloomRoutineSheetBody({ isOpen, routine, defaultType = 'morning', onClose }: BloomRoutineSheetProps) {
  const addRoutine = useBloomStore((state) => state.addRoutine);
  const updateRoutine = useBloomStore((state) => state.updateRoutine);
  const deleteRoutine = useBloomStore((state) => state.deleteRoutine);
  const setActiveRoutineType = useBloomUiStore((state) => state.setActiveRoutineType);

  const [type, setType] = useState<RoutineType>(routine?.type ?? defaultType);
  const [name, setName] = useState(routine?.name ?? '');
  const [headline, setHeadline] = useState(routine?.headline ?? '');
  const [description, setDescription] = useState(routine?.description ?? '');
  const [error, setError] = useState('');

  function save() {
    if (!name.trim()) {
      setError('Give the routine a short name.');
      return;
    }
    if (routine) {
      updateRoutine(routine.id, {
        type,
        name: name.trim(),
        headline: headline.trim() || name.trim(),
        description: description.trim(),
      });
    } else {
      addRoutine({
        type,
        name: name.trim(),
        headline: headline.trim() || name.trim(),
        description: description.trim(),
      });
    }
    setActiveRoutineType(type);
    onClose();
  }

  function removeRoutine() {
    if (!routine) return;
    confirmDelete({
      title: `Delete “${routine.name}”?`,
      message: 'Its steps and completion history will be removed.',
      onConfirm: () => {
        deleteRoutine(routine.id);
        onClose();
      },
    });
  }

  return (
    <BloomSheetShell
      isOpen={isOpen}
      onClose={onClose}
      eyebrow={routine ? 'Edit routine' : 'New routine'}
      title={routine ? routine.name : 'Design your routine'}
      footer={
        <>
          <BloomPillButton label={routine ? 'Save changes' : 'Create routine'} tone="dark" onPress={save} />
          {routine ? (
            <BloomPillButton label="Delete routine" tone="outline" icon="trash-outline" onPress={removeRoutine} />
          ) : null}
        </>
      }>
      <View className="gap-1.5">
        <BloomText type="micro" className="font-sans-medium text-[10px] uppercase tracking-[0.1em]">
          Time of day
        </BloomText>
        <BloomChoiceChips options={ROUTINE_CHOICES} value={type} onChange={setType} />
      </View>
      <BloomField
        label="Name"
        value={name}
        onChangeText={(value) => {
          setName(value);
          setError('');
        }}
        placeholder="e.g. Evening routine"
        autoFocus={!routine}
      />
      <BloomField
        label="Headline"
        value={headline}
        onChangeText={setHeadline}
        placeholder="A calmer night"
        hint="The large title on the routine card."
      />
      <BloomField
        label="Description"
        value={description}
        onChangeText={setDescription}
        placeholder="Unwind slowly and make tomorrow easier."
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
