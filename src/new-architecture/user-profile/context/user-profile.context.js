import React, { createContext, useMemo, useState } from 'react';

export const userProfileContext = createContext(undefined);

export const UserProfileProvider = ({ children }) => {
  const [data, setData] = useState({});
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
    }),
    [data, updateFunction],
  );

  return <userProfileContext.Provider value={value}>{children}</userProfileContext.Provider>;
};

export default UserProfileProvider;
