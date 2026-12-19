import { useState } from 'react';
import { View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomCheck } from '@/features/bloom/components/bloom-check';
import { BloomChoiceChips } from '@/features/bloom/components/bloom-choice-chips';
import { BloomDateStepper } from '@/features/bloom/components/bloom-date-stepper';
import { BloomField } from '@/features/bloom/components/bloom-field';
import { BloomIcon } from '@/features/bloom/components/bloom-icon';
import { BloomPillButton } from '@/features/bloom/components/bloom-pill-button';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomSheetShell } from '@/features/bloom/components/bloom-sheet-shell';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { useBloomStore } from '@/features/bloom/store/bloom-store';
import {
  CATEGORY_ICON,
  TASK_CATEGORIES,
  type BloomTask,
  type TaskCategory,
  type TaskPriority,
} from '@/features/bloom/types/bloom';
import { normalizeTime } from '@/features/bloom/utils/display';
import { todayKey } from '@/features/bloom/utils/date';
import { confirmDelete } from '@/lib/confirm';

const PRIORITIES: TaskPriority[] = ['High', 'Medium', 'Low'];

type BloomTaskSheetProps = {
  isOpen: boolean;
  task: BloomTask | null;
  onClose: () => void;
};

export function BloomTaskSheet({ isOpen, task, onClose }: BloomTaskSheetProps) {
  return <BloomTaskSheetBody key={task?.id ?? 'new-task'} isOpen={isOpen} task={task} onClose={onClose} />;
}

function BloomTaskSheetBody({ isOpen, task, onClose }: BloomTaskSheetProps) {
  const addTask = useBloomStore((state) => state.addTask);
  const updateTask = useBloomStore((state) => state.updateTask);
  const deleteTask = useBloomStore((state) => state.deleteTask);
  const toggleSubtask = useBloomStore((state) => state.toggleSubtask);
  const remindersEnabled = useBloomStore((state) => state.remindersEnabled);

  const [title, setTitle] = useState(task?.title ?? '');
  const [category, setCategory] = useState<TaskCategory>(task?.category ?? 'Personal');
  const [priority, setPriority] = useState<TaskPriority>(task?.priority ?? 'Medium');
  const [dueDate, setDueDate] = useState(task?.dueDate ?? todayKey());
  const [time, setTime] = useState(task?.time ?? '09:00');
  const [notes, setNotes] = useState(task?.notes ?? '');
  const [subtaskTitle, setSubtaskTitle] = useState('');
  const [subtasks, setSubtasks] = useState(task?.subtasks ?? []);
  const [error, setError] = useState('');

  function save() {
    if (!title.trim()) {
      setError('Give the task a short title.');
      return;
    }
    const normalized = normalizeTime(time, '09:00');
    if (!normalized) {
      setError('Enter a time like 09:30 or 6:00 PM.');
      return;
    }
    if (task) {
      updateTask(task.id, {
        title: title.trim(),
        category,
        priority,
        dueDate,
        time: normalized,
        notes: notes.trim(),
      });
    } else {
      addTask({ title: title.trim(), category, priority, dueDate, time: normalized, notes: notes.trim() });
    }
    onClose();
  }

  function addSubtask() {
    const trimmed = subtaskTitle.trim();
    if (!trimmed || !task) return;
    const next = [...subtasks, { id: `sub-${Date.now().toString(36)}`, title: trimmed, done: false }];
    setSubtasks(next);
    updateTask(task.id, { subtasks: next });
    setSubtaskTitle('');
  }

  function toggleSubtaskLocal(subtaskID: string) {
    if (!task) return;
    toggleSubtask(task.id, subtaskID);
    setSubtasks((current) => current.map((item) => (item.id === subtaskID ? { ...item, done: !item.done } : item)));
  }

  function removeSubtask(subtaskID: string, subtaskName: string) {
    if (!task) return;
    confirmDelete({
      title: `Delete “${subtaskName}”?`,
      message: 'This subtask will be removed from the task.',
      onConfirm: () => {
        const next = subtasks.filter((item) => item.id !== subtaskID);
        setSubtasks(next);
        updateTask(task.id, { subtasks: next });
      },
    });
  }

  function removeTask() {
    if (!task) return;
    confirmDelete({
      title: `Delete “${task.title}”?`,
      message: 'This task will be removed from every view.',
      onConfirm: () => {
        deleteTask(task.id);
        onClose();
      },
    });
  }

  return (
    <BloomSheetShell
      isOpen={isOpen}
      onClose={onClose}
      eyebrow={task ? 'Edit task' : 'New task'}
      title={task ? task.title : 'Add a task'}
      footer={
        <>
          <BloomPillButton label={task ? 'Save changes' : 'Add task'} tone="dark" onPress={save} />
          {task ? (
            <BloomPillButton label="Delete task" tone="outline" icon="trash-outline" onPress={removeTask} />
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
        placeholder="What do you want to get done?"
        autoFocus={!task}
        returnKeyType="done"
        onSubmitEditing={save}
      />
      <View className="gap-1.5">
        <BloomText type="micro" className="font-sans-medium text-[10px] uppercase tracking-[0.1em]">
          Category
        </BloomText>
        <BloomChoiceChips
          options={TASK_CATEGORIES.map((item) => ({ value: item, label: item, icon: CATEGORY_ICON[item] }))}
          value={category}
          onChange={setCategory}
        />
      </View>
      <View className="gap-1.5">
        <BloomText type="micro" className="font-sans-medium text-[10px] uppercase tracking-[0.1em]">
          Priority
        </BloomText>
        <BloomChoiceChips
          options={PRIORITIES.map((item) => ({ value: item, label: item }))}
          value={priority}
          onChange={setPriority}
        />
      </View>
      <BloomDateStepper label="Due date" value={dueDate} onChange={setDueDate} />
      <BloomField
        label="Time"
        value={time}
        onChangeText={setTime}
        placeholder="09:30"
        hint={remindersEnabled ? '24-hour or 9:30 AM. A nudge arrives when it is due.' : '24-hour or 9:30 AM. Turn on gentle reminders on Home for a nudge.'}
      />
      <BloomField
        label="Notes"
        value={notes}
        onChangeText={setNotes}
        placeholder="Anything worth remembering…"
        multiline
      />
      {task ? (
        <View className="gap-2.5">
          <BloomText type="micro" className="font-sans-medium text-[10px] uppercase tracking-[0.1em]">
            Subtasks
          </BloomText>
          {subtasks.length === 0 ? (
            <BloomText type="meta" className="text-[11px]">
              Break this task into a few small steps.
            </BloomText>
          ) : (
            <View className="gap-2.5">
              {subtasks.map((subtask) => (
                <View key={subtask.id} className="flex-row items-center gap-3">
                  <BloomCheck checked={subtask.done} size="sm" onPress={() => toggleSubtaskLocal(subtask.id)} />
                  <BloomText
                    type="rowTitle"
                    className={subtask.done ? 'flex-1 text-[14px] text-muted line-through' : 'flex-1 text-[14px]'}>
                    {subtask.title}
                  </BloomText>
                  <BloomPressable
                    accessibilityRole="button"
                    accessibilityLabel={`Delete subtask ${subtask.title}`}
                    hitSlop={8}
                    onPress={() => removeSubtask(subtask.id, subtask.title)}
                    className="h-8 w-8 items-center justify-center rounded-full">
                    <BloomIcon name="close" size={15} color={Colors.light.textSecondary} />
                  </BloomPressable>
                </View>
              ))}
            </View>
          )}
          <View className="gap-2">
            <BloomField
              label="New subtask"
              value={subtaskTitle}
              onChangeText={setSubtaskTitle}
              placeholder="e.g. Draft the outline"
            />
            <BloomPillButton
              label="Add subtask"
              tone="surface"
              compact
              icon="add"
              disabled={!subtaskTitle.trim()}
              onPress={addSubtask}
            />
          </View>
        </View>
      ) : null}
      {error ? (
        <BloomText type="meta" tone="clay" className="text-[11px]">
          {error}
        </BloomText>
      ) : null}
    </BloomSheetShell>
  );
}
