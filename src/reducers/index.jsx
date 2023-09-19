import { combineReducers } from '@reduxjs/toolkit';
import { pick } from 'lodash';
import { users } from './users';
// тут any потому-что не знаем какой еще стор и не ломаем динамическую типизацию
const getClearState = (state, notClearSystemData) => pick(state, notClearSystemData ? ['router', 'systems'] : ['router']);

export const createRootReducer = () => {
    const reducers = combineReducers({
     users
    });
  
    return (state, action) => {
      const realState =
        action.type === 'auth/logout' ? getClearState(state, action.payload) : state;
  
      return reducers(realState, action);
    };
  };
