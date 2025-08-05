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
import PushModal from './components/push';

export const App = () => {
  const persistor = persistStore(store);
  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <BrowserRouter>
          <CookiesProvider>
            <Router />
            <Modals />
            <Cookie />
            <PushModal />
          </CookiesProvider>
        </BrowserRouter>
        <ToastContainer />
      </PersistGate>
    </Provider>
  );
};

export default App;
