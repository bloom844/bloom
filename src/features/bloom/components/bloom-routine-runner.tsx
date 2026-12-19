import { useEffect, useState } from 'react';
import { Pressable, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomCard } from '@/features/bloom/components/bloom-card';
import { BloomIcon } from '@/features/bloom/components/bloom-icon';
import { BloomPillButton } from '@/features/bloom/components/bloom-pill-button';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomProgressBar } from '@/features/bloom/components/bloom-progress-bar';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { useBloomActions } from '@/features/bloom/hooks/use-bloom-actions';
import { useBloomStore } from '@/features/bloom/store/bloom-store';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import { formatTime, todayKey } from '@/features/bloom/utils/date';
import { cn } from '@/lib/cn';

function pad(value: number): string {
  return value < 10 ? `0${value}` : `${value}`;
}

function formatCountdown(total: number): string {
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return `${pad(minutes)}:${pad(seconds)}`;
}

/** Guided full-screen runner opened by "Start routine": timer, notes, and step-by-step completion. */
export function BloomRoutineRunner() {
  const routineID = useBloomUiStore((state) => state.runnerRoutineID);
  const stepIndex = useBloomUiStore((state) => state.runnerStepIndex);
  const setRunnerStepIndex = useBloomUiStore((state) => state.setRunnerStepIndex);
  const closeRunner = useBloomUiStore((state) => state.closeRunner);
  const routines = useBloomStore((state) => state.routines);
  const { tickStep } = useBloomActions();
  const [remaining, setRemaining] = useState(0);
  const [running, setRunning] = useState(true);
  const [finished, setFinished] = useState(false);

  const routine = routines.find((item) => item.id === routineID) ?? null;
  const steps = routine?.steps ?? [];
  const step = steps[stepIndex] ?? null;
  const stepID = step?.id ?? '';

  useEffect(() => {
    if (!step) return;
    setRemaining(step.durationMinutes * 60);
    setRunning(true);
  }, [step, stepID]);

  useEffect(() => {
    if (!step || !running || finished || remaining <= 0) return;
    const timer = setTimeout(() => setRemaining((value) => value - 1), 1000);
    return () => clearTimeout(timer);
  }, [finished, remaining, running, step]);

  useEffect(() => {
    if (!routineID) setFinished(false);
  }, [routineID]);

  if (!routine || !step) return null;

  const today = todayKey();
  const doneIDs = routine.completion[today] ?? [];
  const stepDone = doneIDs.includes(step.id);
  const isLast = stepIndex >= steps.length - 1;
  const nextStep = steps[stepIndex + 1] ?? null;
  const timerDone = remaining <= 0;

  function completeStep() {
    if (!routine) return;
    if (!stepDone) tickStep(routine.id, step.id, false);
    if (isLast) {
      setFinished(true);
      return;
    }
    setRunnerStepIndex(stepIndex + 1);
  }

  function goBack() {
    setFinished(false);
    if (stepIndex > 0) setRunnerStepIndex(stepIndex - 1);
  }

  function finish() {
    setFinished(false);
    closeRunner();
  }

  return (
    <Pressable
      accessibilityViewIsModal
      style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, zIndex: 50, elevation: 50 }}
      className="bg-background">
      <View className="flex-1 gap-5 px-5 pt-safe-offset-2 pb-safe-offset-4">
        <View className="flex-row items-center justify-between">
          <BloomPressable
            accessibilityRole="button"
            accessibilityLabel="Close routine"
            hitSlop={10}
            onPress={finish}
            className="h-10 w-10 items-center justify-center rounded-full border border-line bg-surface">
            <BloomIcon name="close" size={18} color={Colors.light.text} />
          </BloomPressable>
          <BloomText type="eyebrow" className="text-[12px] uppercase tracking-wide">
            {routine.name}
          </BloomText>
          <View className="h-10 w-10" />
        </View>

        {finished ? (
          <View className="flex-1 items-center justify-center gap-4">
            <View className="h-16 w-16 items-center justify-center rounded-full bg-gold-soft/60">
              <BloomIcon name="leaf" size={28} color={Colors.light.gold} />
            </View>
            <BloomText type="headline" className="text-center text-[32px] leading-[32px]">
              Routine complete
            </BloomText>
            <BloomText type="subtitle" className="max-w-[80%] text-center text-[13px]">
              {routine.name} is done for today. Carry that calm with you.
            </BloomText>
            <BloomPillButton label="Back to routines" tone="dark" onPress={finish} className="self-center" />
          </View>
        ) : (
          <>
            <View className="gap-1.5">
              <BloomText type="meta" className="text-[11px] uppercase tracking-wide">
                Step {stepIndex + 1} of {steps.length}
              </BloomText>
              <BloomProgressBar ratio={(stepIndex + 1) / steps.length} color={Colors.light.gold} />
            </View>

            <BloomCard className="gap-4 p-5">
              <View className="flex-row items-start justify-between gap-3">
                <View className="flex-1 gap-1.5">
                  <BloomText type="micro" className="text-[10px] uppercase tracking-[0.1em]">
                    {formatTime(step.time)} · {step.durationMinutes} min
                  </BloomText>
                  <BloomText type="headline" className="text-[30px] leading-[30px]">
                    {step.title}
                  </BloomText>
                </View>
                {stepDone ? (
                  <View className="h-9 w-9 items-center justify-center rounded-full bg-moss-soft">
                    <BloomIcon name="checkmark" size={18} color={Colors.light.moss} />
                  </View>
                ) : null}
              </View>
              {step.note ? (
                <BloomText type="subtitle" className="text-[14px] leading-[19px]">
                  {step.note}
                </BloomText>
              ) : null}
              <View className="items-center gap-3 rounded-2xl border border-line bg-background p-5">
                <BloomText type="numeral" className="text-[46px] leading-[48px]">
                  {formatCountdown(Math.max(0, remaining))}
                </BloomText>
                <BloomPillButton
                  label={timerDone ? 'Time is up' : running ? 'Pause' : 'Resume'}
                  tone="surface"
                  compact
                  disabled={timerDone}
                  icon={running ? 'pause' : 'play'}
                  onPress={() => setRunning((value) => !value)}
                />
              </View>
            </BloomCard>

            <View className="flex-1" />

            <View className="gap-3">
              <View className="flex-row items-center">
                <BloomText type="micro" className="text-[10px] uppercase tracking-[0.1em]">
                  Next up
                </BloomText>
                <BloomText type="subtitle" className="flex-1 text-right text-[13px]">
                  {nextStep ? nextStep.title : 'Last step of the routine'}
                </BloomText>
              </View>
              <View className="flex-row items-center gap-3">
                <BloomPressable
                  accessibilityRole="button"
                  accessibilityLabel="Previous step"
                  disabled={stepIndex === 0}
                  onPress={goBack}
                  className={cn(
                    'h-12 w-12 items-center justify-center rounded-full border border-line bg-surface',
                    stepIndex === 0 ? 'opacity-40' : '',
                  )}>
                  <BloomIcon name="arrow-back" size={18} color={Colors.light.text} />
                </BloomPressable>
                <View className="flex-1">
                  {stepDone ? (
                    <BloomPillButton
                      label={isLast ? 'Finish routine' : 'Next step'}
                      tone="surface"
                      onPress={() => {
                        if (isLast) {
                          setFinished(true);
                          return;
                        }
                        setRunnerStepIndex(stepIndex + 1);
                      }}
                    />
                  ) : (
                    <BloomPillButton label={isLast ? 'Complete routine' : 'Complete step'} tone="dark" onPress={completeStep} />
                  )}
                </View>
              </View>
            </View>
          </>
        )}
      </View>
    </Pressable>
  );
}
