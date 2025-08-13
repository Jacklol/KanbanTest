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
        reg.update().catch(() => {});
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
