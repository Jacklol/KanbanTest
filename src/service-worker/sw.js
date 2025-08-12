/* eslint-disable no-undef */
/* eslint-disable import/no-extraneous-dependencies */
import { clientsClaim } from 'workbox-core';
import { cleanupOutdatedCaches, precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { CacheFirst, NetworkFirst } from 'workbox-strategies';

self.skipWaiting();
clientsClaim();

self.addEventListener('activate', event => {
  event.waitUntil(
    (async () => {
      precacheAndRoute(self.__WB_MANIFEST);

      registerRoute(
        ({ request }) => request.destination === 'script' || request.destination === 'style',
        new NetworkFirst({
          cacheName: 'runtime-js-css',
          networkTimeoutSeconds: 15,
        })
      );

      registerRoute(
        ({ request }) => request.destination === 'image',
        new CacheFirst({
          cacheName: 'runtime-images',
        })
      );

      cleanupOutdatedCaches();
    })()
  );
});

self.addEventListener('push', event => {
  const data = event.data?.json() || {};

  event.waitUntil(
    self.registration.showNotification(data?.title || 'Новое уведомление', {
      body: data?.title || '',
      icon: '/android-chrome-192x192.png',
      badge: '/badge.png',
      data: { url: data.url || '/' },
    })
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
    })
  );
});

self.addEventListener('pushsubscriptionchange', event => {
  event.waitUntil(
    (async () => {
      const options = event.oldSubscription?.options;
      const newSubscription = await self.registration.pushManager.subscribe(options);
      await fetch('/push/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSubscription.toJSON()),
      });
    })()
  );
});
