import React, { createContext, useMemo, useState } from 'react';

import { INITIAL_STATE } from '../constants';

export const bookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [data, setData] = useState(INITIAL_STATE);
  const [updateFunction, setUpdateFunction] = useState(() => {});

  const value = useMemo(
    () => ({
      data,
      setData: payload =>
        setData(prevState =>
          typeof payload === 'function'
            ? payload?.(prevState)
            : {
                ...prevState,
                ...payload,
              },
        ),
      updateFunction,
      clearData: () => setData(),
      setUpdateFunction,
      initialState: INITIAL_STATE,
    }),
    [data, updateFunction],
  );

  return <bookingContext.Provider value={value}>{children}</bookingContext.Provider>;
};

export default BookingProvider;
