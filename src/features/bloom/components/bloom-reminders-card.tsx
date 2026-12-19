import { View } from 'react-native';
import { Switch } from 'heroui-native/switch';
import { Presets } from 'react-native-pulsar';

import { Colors } from '@/constants/theme';
import { BloomCard } from '@/features/bloom/components/bloom-card';
import { BloomIcon } from '@/features/bloom/components/bloom-icon';
import { BloomPillButton } from '@/features/bloom/components/bloom-pill-button';
import { BloomText } from '@/features/bloom/components/bloom-text';
import { useRemindersCard } from '@/features/bloom/hooks/use-reminders-card';

export function BloomRemindersCard() {
  const { enabled, permission, habitCount, taskCount, toggle, openSettings } = useRemindersCard();
  const denied = !enabled && permission === 'denied';
  const hint = enabled
    ? `Daily at each habit’s time, and once when a task is due. ${habitCount} habits, ${taskCount} open tasks.`
    : denied
      ? 'Notifications are off for Bloom. Turn them on in your device settings.'
      : 'A gentle nudge at each habit’s time and when a task is due.';

  return (
    <BloomCard>
      <View className="flex-row items-center gap-3">
        <View className="h-10 w-10 items-center justify-center rounded-full bg-gold-soft">
          <BloomIcon name={enabled ? 'notifications-outline' : 'notifications-off-outline'} size={18} color={Colors.light.gold} />
        </View>
        <View className="flex-1 gap-1">
          <BloomText type="cardTitle" className="text-[17px] leading-[21px]">
            Gentle reminders
          </BloomText>
          <BloomText type="meta" className="text-[11px] leading-[15px]">
            {hint}
          </BloomText>
        </View>
        <Switch
          isSelected={enabled}
          accessibilityLabel="Gentle reminders"
          onSelectedChange={(next) => {
            Presets.System.selection();
            toggle(next);
          }}
        />
      </View>
      {denied ? (
        <View className="pt-3">
          <BloomPillButton label="Open settings" tone="outline" compact onPress={openSettings} className="self-start" />
        </View>
      ) : null}
    </BloomCard>
  );
}
