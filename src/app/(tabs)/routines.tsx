import { ScrollView, View } from 'react-native';

import { Colors } from '@/constants/theme';
import { BloomCard } from '@/features/bloom/components/bloom-card';
import { BloomCheck } from '@/features/bloom/components/bloom-check';
import { BloomHeader } from '@/features/bloom/components/bloom-header';
import { BloomChevron, BloomIcon } from '@/features/bloom/components/bloom-icon';
import { BloomPhotoCard } from '@/features/bloom/components/bloom-photo-card';
import { BloomPillButton } from '@/features/bloom/components/bloom-pill-button';
import { BloomPressable } from '@/features/bloom/components/bloom-pressable';
import { BloomProgressBar } from '@/features/bloom/components/bloom-progress-bar';
import { BloomQuoteCard } from '@/features/bloom/components/bloom-quote-card';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { useRoutinesScreen } from '@/features/bloom/hooks/use-routines-screen';
import { ROUTINE_TYPES } from '@/features/bloom/types/bloom';
import { formatTime } from '@/features/bloom/utils/date';
import { ART } from '@/features/bloom/utils/art';
import { routineIconName } from '@/features/bloom/utils/display';
import { cn } from '@/lib/cn';

export default function RoutinesScreen() {
  const {
    today,
    routine,
    steps,
    completedIDs,
    completedCount,
    activeRoutineType,
    activeLabel,
    setActiveRoutineType,
    stepCountFor,
    startRoutine,
    tickStep,
    openAddStep,
    openEditRoutine,
    openNewRoutine,
    openStepSheet,
  } = useRoutinesScreen();

  const headline = routine?.headline || routine?.name || 'A calmer day';
  const description = routine?.description || 'A few gentle steps, done in order.';
  const eyebrow = routine ? routine.name.toUpperCase() : `${activeLabel.toUpperCase()} ROUTINE`;

  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-5 pt-safe-offset-2 pb-safe-offset-28 gap-5">
      <BloomHeader
        eyebrow="Routines"
        title={'A calmer you,\nevery day'}
        subtitle={'Thoughtful routines create a more\nfocused, balanced life.'}
        art={ART.routineBranch}
        artClassName="absolute -right-5 -top-5 h-40 w-48"
      />

      <View className="flex-row gap-2.5">
        {ROUTINE_TYPES.map((meta) => {
          const active = meta.type === activeRoutineType;
          const count = stepCountFor(meta.type);
          return (
            <BloomPressable
              key={meta.type}
              accessibilityRole="button"
              accessibilityState={{ selected: active }}
              accessibilityLabel={`${meta.label} routine, ${count} steps`}
              onPress={() => setActiveRoutineType(meta.type)}
              className={cn(
                'flex-1 items-center gap-1 rounded-[21px] px-2 py-3.5',
                active
                  ? 'border border-gold-soft bg-gold-soft/45'
                  : 'border border-line/80 bg-surface shadow-paper',
              )}>
              <BloomIcon
                name={routineIconName(meta.icon, active)}
                size={22}
                color={active ? Colors.light.gold : Colors.light.textSecondary}
              />
              <BloomText type="section" className="text-[17px] leading-[20px]">
                {meta.label}
              </BloomText>
              <BloomText type="meta" className="text-[11px]">
                {count} {count === 1 ? 'step' : 'steps'}
              </BloomText>
            </BloomPressable>
          );
        })}
      </View>

      <BloomPhotoCard
        art={ART.routineMug}
        artClassName="w-[52%]"
        eyebrow={eyebrow}
        title={headline}
        titleClassName="text-[26px] leading-[27px]"
        className="min-h-[172px]">
        <BloomText className="max-w-[66%] font-sans text-[12px] leading-[17px] text-on-hero/85">
          {description}
        </BloomText>
        <View className="pt-2">
          <BloomPillButton
            label="Start routine"
            arrow
            tone="cream"
            disabled={!routine || steps.length === 0}
            onPress={startRoutine}
            className="self-start"
          />
        </View>
      </BloomPhotoCard>

      {routine ? (
        <BloomCard padded={false} className="gap-0">
          <View className="gap-2 px-4 pb-2 pt-4">
            <View className="flex-row items-center gap-2.5">
              <BloomText
                className="flex-1 font-sans-medium text-[10px] leading-[13px] uppercase tracking-[0.09em] text-muted">
                Your {routine.name.toLowerCase()}
              </BloomText>
              <BloomText type="meta" className="text-[11px]">
                {completedCount}/{steps.length} completed
              </BloomText>
              <View className="w-14">
                <BloomProgressBar
                  ratio={steps.length > 0 ? completedCount / steps.length : 0}
                  color={Colors.light.gold}
                  trackColor={Colors.light.line}
                />
              </View>
            </View>
          </View>

          {steps.length > 0 ? (
            steps.map((step, index) => {
              const done = completedIDs.includes(step.id);
              return (
                <View
                  key={step.id}
                  className={cn('flex-row items-center gap-3 px-4 py-3.5', index < steps.length - 1 ? 'border-b border-line/70' : '')}>
                  <BloomCheck checked={done} onPress={() => tickStep(routine.id, step.id, done, today)} />
                  <BloomPressable
                    accessibilityRole="button"
                    accessibilityLabel={`Edit ${step.title}`}
                    onPress={() => openStepSheet(step.id)}
                    className="flex-1 flex-row items-center gap-2">
                    <View className="flex-1 gap-0.5">
                      <BloomText
                        type="rowTitle"
                        className={cn('text-[15px]', done ? 'text-muted' : '')}
                        numberOfLines={1}>
                        {step.title}
                      </BloomText>
                      {step.note ? (
                        <BloomText type="meta" className="text-[11px]" numberOfLines={1}>
                          {step.note}
                        </BloomText>
                      ) : null}
                    </View>
                    <BloomText type="meta" className="text-[11.5px]">
                      {formatTime(step.time)}
                    </BloomText>
                    <BloomChevron color={Colors.light.textSecondary} size={12} />
                  </BloomPressable>
                </View>
              );
            })
          ) : (
            <View className="items-center gap-2 px-5 pb-5 pt-2">
              <BloomText type="cardTitle" className="text-center text-[18px] leading-[22px]">
                This routine is a blank page
              </BloomText>
              <BloomText type="subtitle" className="text-center text-[12px]">
                Add your first step and give it a time.
              </BloomText>
              <BloomPillButton label="Add step" tone="outline" compact icon="add" onPress={openAddStep} className="pt-1" />
            </View>
          )}

          <View className="flex-row items-center gap-2 border-t border-line/70 px-4 py-3">
            <BloomPillButton label="Add step" tone="outline" compact icon="add" onPress={openAddStep} />
            <BloomPillButton label="Edit routine" tone="outline" compact icon="create-outline" onPress={openEditRoutine} />
          </View>
        </BloomCard>
      ) : (
        <BloomCard className="items-center gap-2 p-5">
          <BloomText type="cardTitle" className="text-center text-[19px] leading-[23px]">
            No {activeLabel.toLowerCase()} routine yet
          </BloomText>
          <BloomText type="subtitle" className="text-center text-[12px]">
            Begin with three gentle steps that suit your day.
          </BloomText>
          <BloomPillButton label="Create routine" tone="dark" compact icon="add" onPress={openNewRoutine} className="pt-1" />
        </BloomCard>
      )}

      {routine && steps.length > 0 ? (
        <BloomQuoteCard quote={'Small steps every morning\ncreate a brighter you.'} art={ART.routineRidge} />
      ) : null}
    </ScrollView>
  );
}
