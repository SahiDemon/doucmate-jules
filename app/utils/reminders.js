import * as Notifications from 'expo-notifications';

export const requestPermissions = async () => {
  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== 'granted') {
    alert('You need to enable notifications in your settings.');
    return false;
  }
  return true;
};

export const scheduleReminder = async (document) => {
  const hasPermissions = await requestPermissions();
  if (!hasPermissions) {
    return;
  }

  const trigger = new Date(document.expiryDate);
  trigger.setDate(trigger.getDate() - 7); // Remind 1 week before

  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Document Expiring Soon!',
      body: `${document.title} is expiring on ${document.expiryDate}.`,
    },
    trigger,
  });
};

export const cancelReminder = async (document) => {
  // In a real app, you would store the notification ID and use it here
  await Notifications.cancelAllScheduledNotificationsAsync();
};
