import { useCallback } from 'react';
import { UAParser } from 'ua-parser-js';

import { addNotificationSubscribe, getVapidPublicKey } from '@/api/notification';

function urlBase64ToUint8Array(base64String) {
  const padding = '='.repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replaceAll('-', '+').replaceAll('_', '/');
  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map(char => char.codePointAt(0)));
}

export function usePushSubscribe() {
  const parser = new UAParser();
  const { browser, os } = parser.getResult();

  const subscribe = useCallback(async () => {
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) return;

    // Запрос разрешения только по клику
    if (Notification.permission !== 'granted') {
      const permission = await Notification.requestPermission();
      if (permission !== 'granted') return;
    }

    const { data } = await getVapidPublicKey();
    const registration = await navigator.serviceWorker.ready;
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(data?.publicKey),
    });

    await addNotificationSubscribe({
      ...subscription.toJSON(),
      device: `${browser.name} ${browser.version} / ${os.name} ${os.version}`,
    });
  }, [browser.name, browser.version, os.name, os.version]);

  return { subscribe };
}
