import './globals.css';
import './index.scss';

import React from 'react';
import ReactDOM from 'react-dom/client';

import { App } from './app';

const intervalMS = 60 * 60 * 1000;

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker
      .register('/sw.js')
      .then(registration => {
        console.log('SW registered:', registration);

        registration.addEventListener('updatefound', () => {
          const newWorker = registration.installing;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed') {
              console.log('New version available!');
            }
          });
        });
      })
      .catch(error => {
        console.log('SW registration failed:', error);
      });
  });
}
const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(<App />);
