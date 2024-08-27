import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { matchRoutes, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { authSelector } from '../../selectors/auth';
import { ObjectProvider } from './context';
import { FeedbackPage } from './feedback';
import { useObject } from './hooks';
import { ObjectPage } from './object.page';
import { getObject } from './object.service';

const ROUTES = [
  {
    path: '/object/:id',
    element: ObjectPage,
  },
  {
    path: '/object-feedback/:id',
    element: FeedbackPage,
    private_: true,
  },
];

const Stack = () => {
  const auth = useSelector(authSelector);
  const activeId = window.location.pathname.split('/')[2];
  const location = useLocation();
  const onStack = !!matchRoutes(ROUTES, location);

  const {
    data: objectData,
    setData: setObject,
    setUpdateFunction: setUpdateObjectFunction,
  } = useObject();
  const getData = async () => {
    setObject({ loading: true });
    if (activeId)
      await getObject({ objectId: activeId })
        .then(setObject)
        .finally(() => setObject({ loading: false }));
  };

  useEffect(() => {
    if (onStack) {
      setUpdateObjectFunction(() => getData);
      getData();
    }
  }, [onStack, activeId]);

  return (
    <Routes>
      {ROUTES?.map(({ private_, element: Element, ...route }) => (
        <Route
          key={route.path}
          element={
            private_ ? (
              auth ? (
                <Element />
              ) : (
                <Navigate to="/login" state={{ from: location }} replace />
              )
            ) : (
              <Element />
            )
          }
          {...route}
        />
      ))}
    </Routes>
  );
};

export const ObjectStack = () => (
  <ObjectProvider>
    <Stack />
  </ObjectProvider>
);

export default ObjectStack;
