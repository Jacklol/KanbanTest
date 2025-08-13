import './globals.css';
import './index.scss';

import React from 'react';
import ReactDOM from 'react-dom/client';

// eslint-disable-next-line import/no-unresolved
// import { registerSW } from 'virtual:pwa-register';
import { App } from './app';

// registerSW({
//   immediate: true,
//   onRegistered(swReg) {
//     console.warn('SW зарегистрирован', swReg);
//   },
//   onRegisterError(error) {
//     console.warn('Ошибка регистрации SW', error);
//   },
// });

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js', {
        scope: '/',
        updateViaCache: 'none', // <— важно для iOS
      })
      .then(reg => {
        // eslint-disable-next-line no-console
        console.log('[SW] registered', reg.scope);
        // подстраховка обновления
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
