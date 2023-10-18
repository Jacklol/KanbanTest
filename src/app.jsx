import React from 'react';

import { BrowserRouter } from 'react-router-dom';
import { Router } from '@pages';
import { Provider } from 'react-redux';
import { store } from "@store"
import { ToastContainer } from 'react-toastify';

export const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Router />
      
      </BrowserRouter>
      <ToastContainer />
    </Provider>
  );
};

export default App;