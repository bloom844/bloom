import * as Notifications from 'expo-notifications';
import { useEffect } from 'react';
import { Platform } from 'react-native';

import { useBloomNavigate } from '@/features/bloom/hooks/use-bloom-navigate';
import { useBloomUiStore } from '@/features/bloom/store/bloom-ui-store';
import { readReminderPayload } from '@/features/bloom/utils/reminders';
import { todayKey } from '@/features/bloom/utils/date';

export const useReminderResponse = (): void => {
  const { goTo, goToCalendarDay } = useBloomNavigate();
  const openSheet = useBloomUiStore((state) => state.openSheet);

  useEffect(() => {
    if (Platform.OS === 'web') return;
    const handleResponse = (response: Notifications.NotificationResponse | null) => {
      if (!response) return;
      const payload = readReminderPayload(response.notification.request.content.data);
      if (!payload) return;
      if (payload.kind === 'habit') {
        goTo('habits');
      } else {
        goToCalendarDay(payload.date ?? todayKey(), 'day');
        openSheet('task', payload.id);
      }
      Notifications.clearLastNotificationResponse();
    };
    try {
      handleResponse(Notifications.getLastNotificationResponse());
    } catch {
      // Native emitter is unavailable on this platform; the response is simply not handled.
    }
    const subscription = Notifications.addNotificationResponseReceivedListener(handleResponse);
    return () => subscription.remove();
  }, []);
};
