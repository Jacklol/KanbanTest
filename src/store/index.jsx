import { configureStore } from '@reduxjs/toolkit';
import { useDispatch, useSelector } from 'react-redux';
import { createRootReducer } from '../reducers';
import storage from 'redux-persist/lib/storage';
import {
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
} from 'redux-persist'





const makeStore = () =>
  configureStore({
    reducer: createRootReducer(),
    devTools: process.env.NODE_ENV !== 'production',
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          // Ignore these field paths in all actions
          ignoredActionPaths: ['payload.onSuccessAction'],
          // Ignore these paths in the state
          ignoredPaths: ['modals'],
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
      },
      })
    
  });

export const store = makeStore();

// хачим диспатч чтобы можно было вызывать экшены не только через хуки

export const useAppDispatch = () => useDispatch();

// типизация селектора
export const useTypeSelector = useSelector;
