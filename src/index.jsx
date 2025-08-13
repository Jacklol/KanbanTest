import './globals.css';
import './index.scss';

import React from 'react';
import ReactDOM from 'react-dom/client';

import { App } from './app';

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', {
        scope: '/',
        updateViaCache: 'none',
      })
      .then(reg => {
        // eslint-disable-next-line no-console
        console.log('[SW] registered', reg.scope);
        // force check for update
        reg.update().catch(() => {});

        // If a new SW is waiting, activate it immediately
        if (reg.waiting) {
          reg.waiting.postMessage('SKIP_WAITING');
        }

        // When a new SW is found, ask it to activate as soon as it finishes installing
        reg.addEventListener('updatefound', () => {
          const sw = reg.installing;
          if (!sw) return;
          sw.addEventListener('statechange', () => {
            if (sw.state === 'installed' && reg.waiting) {
              reg.waiting.postMessage('SKIP_WAITING');
            }
          });
        });

        // Reload the page once when the new SW takes control
        let reloaded = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (reloaded) return;
          reloaded = true;
          sessionStorage.setItem('sw-reloaded', '1');
          location.reload();
        });
      })
      .catch(err => console.error('[SW] register failed', err));
  });
}
const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
