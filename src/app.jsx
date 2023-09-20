import React from 'react';

import { BrowserRouter } from 'react-router-dom';
import { Router } from '@pages';
import { Provider } from 'react-redux';
import { store } from "@store"

export const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Router />
      </BrowserRouter>
  
    </Provider>
  );
};

export default App;
