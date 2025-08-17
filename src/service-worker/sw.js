import { precacheAndRoute, cleanupOutdatedCaches } from 'workbox-precaching';
import { clientsClaim } from 'workbox-core';

self.skipWaiting();
clientsClaim();

precacheAndRoute(self.__WB_MANIFEST);
cleanupOutdatedCaches();

self.addEventListener('push', event => {
  console.log('event', event);

  const data = event.data?.json() || {};
  console.log('data', data);

  event.waitUntil(
    self.registration.showNotification(data?.title || 'Новое уведомление', {
      body: data?.title || '',
      icon: '/android-chrome-192x192.png',
      badge: '/badge.png',
      data: { url: data.url || '/' },
    }),
  );
});

self.addEventListener('notificationclick', event => {
  event.notification.close();

  const url = event.notification.data?.url || '/';
  event.waitUntil(
    clients.matchAll({ type: 'window', includeUncontrolled: true }).then(windowClients => {
      for (let client of windowClients) {
        if (client.url.includes(url) && 'focus' in client) {
          return client.focus();
        }
      }
      if (clients.openWindow) {
        return clients.openWindow(url);
      }
    }),
  );
});

self.addEventListener('pushsubscriptionchange', event => {
  event.waitUntil(
    (async () => {
      try {
        const options = event.oldSubscription?.options;
        const newSubscription = await self.registration.pushManager.subscribe(options);
        await fetch('/push/subscribe', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(newSubscription.toJSON()),
        });
        console.log('[SW] Подписка обновлена', newSubscription.endpoint);
      } catch (err) {
        console.error('[SW] Не удалось обновить подписку', err);
      }
    })(),
  );
});
