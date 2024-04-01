import React, { createContext, useMemo, useState } from 'react';

import { INITIAL_STATE } from '../constants';

export const subscriptionsContext = createContext(undefined);

export const SubscriptionsProvider = ({ children }) => {
  const [data, setData] = useState(INITIAL_STATE);
  const [updateFunction, setUpdateFunction] = useState(() => {});

  const value = useMemo(
    () => ({
      data,
      setData: payload =>
        setData(prevState => ({
          ...prevState,
          ...payload,
        })),
      updateFunction,
      setUpdateFunction,
      initialState: INITIAL_STATE,
    }),
    [data, updateFunction],
  );

  return <subscriptionsContext.Provider value={value}>{children}</subscriptionsContext.Provider>;
};

export default SubscriptionsProvider;
