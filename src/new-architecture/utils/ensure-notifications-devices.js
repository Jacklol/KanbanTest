import {
  addNotificationSubscribe,
  getNotificationsDevices,
  getVapidPublicKey,
} from '@/api/notification';

export const ensureNotificationsDevices = async () => {
  const { UAParser } = await import('ua-parser-js');
  const parser = new UAParser();
  const { browser, os } = parser.getResult();
  const browserPushAllowed = Notification.permission === 'granted';
  if (browserPushAllowed && 'serviceWorker' in navigator && 'PushManager' in window) {
    const registration = await navigator.serviceWorker.ready;
    let subscription = await registration.pushManager.getSubscription();
    if (!subscription) {
      const { data } = await getVapidPublicKey();
      subscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: data?.publicKey,
      });
    }
    const { endpoint } = subscription;
    const { data } = await getNotificationsDevices();
    const deviceExists = data.some(device => device.endpoint === endpoint);
    if (!deviceExists) {
      await addNotificationSubscribe({
        ...subscription.toJSON(),
        device: `${browser.name} ${browser.version} / ${os.name} ${os.version}`,
      });
    }
  } else {
    // Handle cases where auto-subscription isn't possible
    if (Notification.permission === 'default') {
      localStorage.setItem('pushModalClosed', 'false');
    }
  }
};
