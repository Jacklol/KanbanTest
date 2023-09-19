import { combineReducers } from '@reduxjs/toolkit';
import { pick } from 'lodash';

// тут any потому-что не знаем какой еще стор и не ломаем динамическую типизацию
const getClearState = (state, notClearSystemData) => pick(state, notClearSystemData ? ['router', 'systems'] : ['router']);

export const createRootReducer = () => {
    const reducers = combineReducers({

    });
  
    return (state, action) => {
      const realState =
        action.type === 'auth/logout' ? getClearState(state, action.payload) : state;
  
      return reducers(realState, action);
    };
  };
