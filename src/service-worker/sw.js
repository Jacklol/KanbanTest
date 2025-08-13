/* eslint-disable no-undef */
import { clientsClaim } from 'workbox-core';
import { ExpirationPlugin } from 'workbox-expiration';
import { createHandlerBoundToURL, precacheAndRoute } from 'workbox-precaching';
import { registerRoute } from 'workbox-routing';
import { NetworkFirst } from 'workbox-strategies';

clientsClaim();

precacheAndRoute(self.__WB_MANIFEST);

registerRoute(
  ({ url }) =>
    url.pathname.startsWith('/assets/clock/') ||
    url.pathname.startsWith('/assets/images/') ||
    url.pathname.startsWith('/assets/reservation-feature-list/'),
  new NetworkFirst({
    cacheName: 'runtime-images',
    networkTimeoutSeconds: 10,
  })
);

// runtime caching для SVG иконок через NetworkFirst
registerRoute(
  ({ url }) => url.pathname.startsWith('/icons/') && url.pathname.endsWith('.svg'),
  new NetworkFirst({
    cacheName: 'icons-runtime-cache',
    networkTimeoutSeconds: 10,
    plugins: [new ExpirationPlugin({ maxEntries: 300, maxAgeSeconds: 30 * 24 * 60 * 60 })],
  })
);

// catch-all для SPA
const handler = createHandlerBoundToURL('/index.html');
registerRoute(({ request }) => request.mode === 'navigate', handler);

// skipWaiting через сообщение
let skipWaitingCalled = false;
let reloaded = false;

self.addEventListener('controllerchange', () => {
  if (reloaded) return;
  reloaded = true;
  setTimeout(
    () =>
      self.clients
        .matchAll({ type: 'window', includeUncontrolled: true })
        .then(list => list.forEach(c => c.navigate(c.url))),
    100
  );
});

self.addEventListener('message', async event => {
  if (event.data === 'skipWaiting' && !skipWaitingCalled) {
    skipWaitingCalled = true;
    await self.skipWaiting();
  }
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
