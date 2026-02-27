/**
 * Notifications service — safe for Expo Go.
 *
 * expo-notifications push-token features were removed from Expo Go in SDK 53.
 * Local scheduled notifications still work fine.
 * We wrap everything in try/catch so Expo Go never crashes.
 */

import Constants from 'expo-constants';

const isExpoGo =
  Constants.executionEnvironment === 'storeClient' ||
  Constants.appOwnership === 'expo';

// Lazy-load the module so the push-token auto-registration side-effect
// doesn't run until we actually call a function.
let _Notifications: typeof import('expo-notifications') | null = null;
const getNotifications = async () => {
  if (!_Notifications) {
    _Notifications = await import('expo-notifications');

    // Only set the handler in real/dev builds — skip in Expo Go to avoid the error
    if (!isExpoGo) {
      _Notifications.setNotificationHandler({
        handleNotification: async () => ({
          shouldShowAlert: true,
          shouldPlaySound: true,
          shouldSetBadge: false,
          shouldShowBanner: true,
          shouldShowList: true,
        }),
      });
    }
  }
  return _Notifications;
};

// ─── Permissions ──────────────────────────────────────────────────────────────

export const requestNotificationPermission = async (): Promise<boolean> => {
  if (isExpoGo) return false;
  try {
    const N = await getNotifications();
    const { status: existing } = await N.getPermissionsAsync();
    if (existing === 'granted') return true;
    const { status } = await N.requestPermissionsAsync();
    return status === 'granted';
  } catch {
    return false;
  }
};

// ─── Note Reminder ────────────────────────────────────────────────────────────

export const scheduleNoteReminder = async (
  noteId: string,
  noteTitle: string,
  date: Date
): Promise<string | null> => {
  if (isExpoGo) return null;
  try {
    const N = await getNotifications();
    const hasPermission = await requestNotificationPermission();
    if (!hasPermission) return null;

    return await N.scheduleNotificationAsync({
      content: {
        title: '📝 Note Reminder',
        body: noteTitle || 'You have a note reminder',
        data: { noteId },
        sound: true,
      },
      trigger: {
        type: N.SchedulableTriggerInputTypes.DATE,
        date,
      },
    });
  } catch {
    return null;
  }
};

export const cancelNoteReminder = async (notificationId: string): Promise<void> => {
  if (isExpoGo) return;
  try {
    const N = await getNotifications();
    await N.cancelScheduledNotificationAsync(notificationId);
  } catch {}
};

// ─── Daily Motivation ─────────────────────────────────────────────────────────

export const scheduleDailyMotivation = async (hour: number, minute: number): Promise<void> => {
  if (isExpoGo) return;
  try {
    const N = await getNotifications();
    const scheduled = await N.getAllScheduledNotificationsAsync();
    for (const notif of scheduled) {
      if (notif.content.data?.type === 'daily_motivation') {
        await N.cancelScheduledNotificationAsync(notif.identifier);
      }
    }
    await N.scheduleNotificationAsync({
      content: {
        title: '🧠 MemoMaster Pro',
        body: 'Time to capture your thoughts! Your mind is full of great ideas.',
        data: { type: 'daily_motivation' },
        sound: true,
      },
      trigger: {
        type: N.SchedulableTriggerInputTypes.DAILY,
        hour,
        minute,
      },
    });
  } catch {}
};

export const cancelDailyMotivation = async (): Promise<void> => {
  if (isExpoGo) return;
  try {
    const N = await getNotifications();
    const scheduled = await N.getAllScheduledNotificationsAsync();
    for (const notif of scheduled) {
      if (notif.content.data?.type === 'daily_motivation') {
        await N.cancelScheduledNotificationAsync(notif.identifier);
      }
    }
  } catch {}
};
