import React from 'react';
import { useSelector } from 'react-redux';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { authSelector } from '../../selectors/auth';
import { SubscriptionsProvider } from './context';
import SubscriptionsPage from './subscriptions.page';

const ROUTES = [
  {
    path: '/subscriptions',
    element: SubscriptionsPage,
    private_: true,
  },
];

const RouteElement = props => {
  const { element: Element, private_, auth, location, ...route } = props;

  if (!private_) {
    return <Element />;
  }

  return auth ? <Element /> : <Navigate to="/login" state={{ from: location }} replace />;
};

export const SubscriptionsStack = () => {
  const auth = useSelector(authSelector);
  const location = useLocation();

  return (
    <SubscriptionsProvider>
      <Routes>
        {ROUTES.map(route => (
          <Route
            key={route.path}
            {...route}
            element={<RouteElement auth={auth} location={location} {...route} />}
          />
        ))}
      </Routes>
    </SubscriptionsProvider>
  );
};

export default SubscriptionsStack;
