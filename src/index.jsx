import './globals.css';
import './index.scss';

import React from 'react';
import ReactDOM from 'react-dom/client';
// eslint-disable-next-line import/no-unresolved
import { registerSW } from 'virtual:pwa-register';

import { App } from './app';

registerSW({
  immediate: true,
  onRegistered(swReg) {
    console.warn('SW зарегистрирован', swReg);
  },
  onRegisterError(error) {
    console.warn('Ошибка регистрации SW', error);
  },
});

const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
