import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { matchRoutes, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { getLocations } from '../../api/location';
import { authSelector } from '../../selectors/auth';
import { UserProfileProvider } from './context';
import { useUserProfile } from './hooks';
import { OffersPage } from './object/offers';
import { UserProfilePage } from './user-profile.page';

const ROUTES = [
  {
    path: '/user-profile',
    element: UserProfilePage,
    private_: true,
  },
  {
    path: '/offers',
    element: OffersPage,
    private_: true,
  },
];

const getData = async () => {
  const [locations] = await Promise.all([getLocations({ id: 17 }).then(({ data }) => data)]); // TODO: current object

  return {
    locations,
  };
};

const Stack = () => {
  const auth = useSelector(authSelector);
  const location = useLocation();
  const onStack = !!matchRoutes(ROUTES, location);
  const { setData: setUserProfile, setUpdateFunction: setUpdateUserProfileFunction } =
    useUserProfile();

  const update = () => getData().then(data => setUserProfile(data));

  useEffect(() => {
    if (onStack) {
      setUpdateUserProfileFunction(update);
      update();
    }
  }, [onStack]);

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

export const UserProfileStack = () => (
  <UserProfileProvider>
    <Stack />
  </UserProfileProvider>
);

export default UserProfileStack;
