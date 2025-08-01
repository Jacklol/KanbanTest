import './globals.css';
import './index.scss';

import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';

import { App } from './app';

registerSW({
  onRegistered(registration) {
    if (registration) {
      setInterval(
        () => {
          registration.update();
        },
        60 * 60 * 1000,
      );
    }
  },
  immediate: true,
});

if ('serviceWorker' in navigator) {
  (async () => {
    try {
      await navigator.serviceWorker.register('/sw.js');
      console.log('Service Worker зарегистрирован');
    } catch (err) {
      console.error('Ошибка регистрации SW:', err);
    }
  })();
}

const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
