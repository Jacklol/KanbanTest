import { combineReducers } from '@reduxjs/toolkit';
import { pick } from 'lodash';
import { profile } from './profile';
import { loaders } from './loaders/index';
import { auth } from './auth';

// тут any потому-что не знаем какой еще стор и не ломаем динамическую типизацию
const getClearState = (state, notClearSystemData) =>
  pick(state, notClearSystemData ? ['router', 'systems'] : ['router']);

export const createRootReducer = () => {
  const reducers = combineReducers({
    profile,
    loaders,
    auth,
  });

  return (state, action) => {
    const realState = 'auth/logout'
      ? getClearState(state, action.payload)
      : state;

    return reducers(realState, action);
  };
};
