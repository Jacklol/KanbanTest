import { Router } from '@pages';
import { store } from '@store';
import React from 'react';
import { CookiesProvider } from 'react-cookie';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import { persistStore } from 'redux-persist';
import { PersistGate } from 'redux-persist/integration/react';

import { Cookie } from './components';
import { Modals } from './components/modals';
import { usePushSubscribe } from './new-architecture/hooks/use-push-subscribe';

export const App = () => {
  const persistor = persistStore(store);
  usePushSubscribe();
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
