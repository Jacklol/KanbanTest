import { combineReducers } from '@reduxjs/toolkit';
import { pick } from 'lodash';
import { profile } from './profile';
import { loaders } from './loaders/index';
import { auth } from './auth';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage'
import { image } from './image';
import { modals } from './modal';
import { event } from './event';

const persistConfig = {
  key: 'root', // ключ для сохранения данных в local storage
  storage, // выбираем тип хранилища, например, local storage


};

// тут any потому-что не знаем какой еще стор и не ломаем динамическую типизацию
/* const getClearState = (state, notClearSystemData) =>
  pick(state, notClearSystemData ? ['router', 'systems'] : ['router']); */

export const createRootReducer = () => {
  const reducers = combineReducers({
    profile,
    loaders,
    image,
    modals,
    auth: persistReducer(persistConfig, auth),
    event
  });

  return (state, action) => {
/*     const realState = 'auth/logout'
      ? getClearState(state, action.payload)
      : state; */

    return reducers(state, action);
  };
};

