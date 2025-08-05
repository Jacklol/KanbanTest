/* eslint-disable consistent-return */
import { UAParser } from 'ua-parser-js';

import {
  addNotificationSubscribe,
  getNotificationsDevices,
  getVapidPublicKey,
} from '@/api/notification';

export const ensureNotificationsDevices = async () => {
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
    } else if (Notification.permission === 'denied') {
      console.warn('Push notifications have been denied by the user.');
    }
    if (!('serviceWorker' in navigator)) {
      console.warn('Service workers are not supported in this browser.');
    }
    if (!('PushManager' in window)) {
      console.warn('Push API is not supported in this browser.');
    }
  }
};
