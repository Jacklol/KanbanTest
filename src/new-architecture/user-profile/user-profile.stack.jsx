import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { matchRoutes, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { authActiveIdSelector, authSelector } from '../../selectors/auth';
import { UserProfileProvider } from './context';
import { useUserProfile } from './hooks';
import { OffersEditPage, OffersPage } from './offers';
import { getUserProfile } from './services/user-profile.service';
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
  {
    path: '/offers/edit',
    element: OffersEditPage,
    private_: true,
  },
];

const Stack = () => {
  const auth = useSelector(authSelector);
  const activeId = useSelector(authActiveIdSelector);
  const location = useLocation();
  const onStack = !!matchRoutes(ROUTES, location);

  const {
    data: userProfileData,
    setData: setUserProfile,
    setUpdateFunction: setUpdateUserProfileFunction,
  } = useUserProfile();

  const getData = () => getUserProfile({ objectId: activeId }).then(setUserProfile);

  useEffect(() => {
    if (onStack) {
      setUpdateUserProfileFunction(() => getData);
      getData();
    }
  }, [onStack]);

  console.log('USER PROFILE STACK STATE:', userProfileData);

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
