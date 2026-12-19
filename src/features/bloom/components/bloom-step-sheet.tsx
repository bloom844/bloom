import { useState } from 'react';
import { View } from 'react-native';

import { BloomField } from '@/features/bloom/components/bloom-field';
import { BloomPillButton } from '@/features/bloom/components/bloom-pill-button';
import { BloomSheetShell } from '@/features/bloom/components/bloom-sheet-shell';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { useBloomStore } from '@/features/bloom/store/bloom-store';
import type { RoutineStep } from '@/features/bloom/types/bloom';
import { normalizeTime } from '@/features/bloom/utils/display';
import { confirmDelete } from '@/lib/confirm';

type BloomStepSheetProps = {
  isOpen: boolean;
  step: RoutineStep | null;
  routineID: string | null;
  onClose: () => void;
};

export function BloomStepSheet({ isOpen, step, routineID, onClose }: BloomStepSheetProps) {
  return (
    <BloomStepSheetBody
      key={step?.id ?? `new-step-${routineID ?? 'none'}`}
      isOpen={isOpen}
      step={step}
      routineID={routineID}
      onClose={onClose}
    />
  );
}

function BloomStepSheetBody({ isOpen, step, routineID, onClose }: BloomStepSheetProps) {
  const addStep = useBloomStore((state) => state.addStep);
  const updateStep = useBloomStore((state) => state.updateStep);
  const deleteStep = useBloomStore((state) => state.deleteStep);

  const [title, setTitle] = useState(step?.title ?? '');
  const [time, setTime] = useState(step?.time ?? '09:00');
  const [duration, setDuration] = useState(`${step?.durationMinutes ?? 10}`);
  const [note, setNote] = useState(step?.note ?? '');
  const [error, setError] = useState('');
  const routineName = useBloomStore((state) =>
    routineID ? (state.routines.find((routine) => routine.id === routineID)?.name ?? '') : '',
  );

  function save() {
    if (!routineID) return;
    if (!title.trim()) {
      setError('Give the step a short title.');
      return;
    }
    const normalized = normalizeTime(time, '09:00');
    if (!normalized) {
      setError('Enter a time like 09:00 or 7:30 AM.');
      return;
    }
    const minutes = Math.max(1, Math.round(Number(duration) || 10));
    if (step) {
      updateStep(routineID, step.id, { title: title.trim(), time: normalized, durationMinutes: minutes, note: note.trim() });
    } else {
      addStep(routineID, { title: title.trim(), time: normalized, durationMinutes: minutes, note: note.trim() });
    }
    onClose();
  }

  function removeStep() {
    if (!step || !routineID) return;
    confirmDelete({
      title: `Delete “${step.title}”?`,
      message: 'This step will be removed from the routine.',
      onConfirm: () => {
        deleteStep(routineID, step.id);
        onClose();
      },
    });
  }

  return (
    <BloomSheetShell
      isOpen={isOpen}
      onClose={onClose}
      eyebrow={routineName ? `${routineName} · ${step ? 'Edit step' : 'New step'}` : step ? 'Edit step' : 'New step'}
      title={step ? step.title : 'Add a step'}
      footer={
        <>
          <BloomPillButton label={step ? 'Save changes' : 'Add step'} tone="dark" onPress={save} />
          {step ? (
            <BloomPillButton label="Delete step" tone="outline" icon="trash-outline" onPress={removeStep} />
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
        placeholder="e.g. Stretch by the window"
        autoFocus={!step}
      />
      <View className="flex-row gap-3">
        <View className="flex-1">
          <BloomField label="Time" value={time} onChangeText={setTime} placeholder="07:30" hint="24-hour or 7:30 AM" />
        </View>
        <View className="w-[110px]">
          <BloomField
            label="Minutes"
            value={duration}
            onChangeText={setDuration}
            placeholder="10"
            keyboardType="number-pad"
          />
        </View>
      </View>
      <BloomField label="Note" value={note} onChangeText={setNote} placeholder="A gentle reminder…" multiline />
      {error ? (
        <BloomText type="meta" tone="clay" className="text-[11px]">
          {error}
        </BloomText>
      ) : null}
    </BloomSheetShell>
  );
}
