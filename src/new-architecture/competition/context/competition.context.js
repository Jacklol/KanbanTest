import React, { createContext, useMemo, useState } from 'react';

export const competitionContext = createContext(undefined);

export const CompetitionProvider = ({ children }) => {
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

  return <competitionContext.Provider value={value}>{children}</competitionContext.Provider>;
};

export default CompetitionProvider;
