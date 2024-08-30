import React, { createContext, useCallback, useMemo, useState } from 'react';

import { INITIAL_STATE } from '../constants';

export const bookingContext = createContext();

export const BookingProvider = ({ children }) => {
  const [data, setData] = useState(INITIAL_STATE);
  const [updateFunction, setUpdateFunction] = useState(() => {});

  const changeData = useCallback(payload => {
    setData(prevState =>
      typeof payload === 'function'
        ? payload?.(prevState)
        : {
            ...prevState,
            ...payload,
          },
    );
  }, []);

  const value = useMemo(
    () => ({
      data,
      setData: changeData,
      updateFunction,
      clearData: () => setData(),
      setUpdateFunction,
      initialState: INITIAL_STATE,
    }),
    [data, changeData, updateFunction],
  );

  return <bookingContext.Provider value={value}>{children}</bookingContext.Provider>;
};

export default BookingProvider;
