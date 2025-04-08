import { Router } from '@pages';
import { store } from '@store';
import React, { useEffect } from 'react';
import { CookiesProvider } from 'react-cookie';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { persistStore } from 'redux-persist';
import { PersistGate } from 'redux-persist/integration/react';
import { useRegisterSW } from 'virtual:pwa-register/react';

import { Cookie } from './components';
import { Modals } from './components/modals';

export const App = () => {
  const persistor = persistStore(store);
  const { updateServiceWorker } = useRegisterSW({
    onRegisteredSW(swUrl, registration) {
      registration?.addEventListener('updatefound', () => {
        const newWorker = registration.installing;
        newWorker?.addEventListener('statechange', () => {
          if (newWorker.state === 'activated') {
            navigator.serviceWorker.controller?.postMessage({
              type: 'FORCE_RELOAD',
            });
          }
        });
      });
    },
  });

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
          <CookiesProvider>
            <Router />
            <Modals />
            <Cookie />
          </CookiesProvider>
        </BrowserRouter>
        <ToastContainer />
      </PersistGate>
    </Provider>
  );
};

export default App;
