import './globals.css';
import './index.scss';

import React from 'react';
import ReactDOM from 'react-dom/client';
import { registerSW } from 'virtual:pwa-register';

import { App } from './app';

registerSW({ immediate: true });

const root = ReactDOM.createRoot(document.querySelector('#root'));
root.render(<App />);
