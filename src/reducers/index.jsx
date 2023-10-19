import { combineReducers } from '@reduxjs/toolkit';
import { pick } from 'lodash';
import { users } from './users';
import { loaders } from './loaders/index';
import { auth } from './auth';

// тут any потому-что не знаем какой еще стор и не ломаем динамическую типизацию
const getClearState = (state, notClearSystemData) =>
  pick(state, notClearSystemData ? ['router', 'systems'] : ['router']);

export const createRootReducer = () => {
  const reducers = combineReducers({
    users,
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
