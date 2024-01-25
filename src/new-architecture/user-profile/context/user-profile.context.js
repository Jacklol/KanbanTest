import React, { createContext, useMemo, useState } from 'react';

import { INITIAL_STATE } from '../constants';

export const userProfileContext = createContext();

export const UserProfileProvider = ({ children }) => {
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

  return <userProfileContext.Provider value={value}>{children}</userProfileContext.Provider>;
};

export default UserProfileProvider;
