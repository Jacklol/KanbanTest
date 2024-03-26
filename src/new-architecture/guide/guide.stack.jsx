import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { matchRoutes, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { authActiveIdSelector, authSelector } from '../../selectors/auth';
import { GuideProvider } from './context';
import { GuidePage } from './guide.page';
import { getGuide } from './guide.service';
import { useGuide } from './hooks';
import { GuideOffersEditPage } from './offers/edit';
/* import { ProtocolPage } from './protocol';
import { CompetitionRegistrationPage } from './registration';
import { CompetitionRegistrationEditPage } from './registration/edit';
import { TeamRegistrationPage } from './registration/team'; */

const ROUTES = [
  {
    path: '/guide/:id',
    element: GuidePage,
  },
  {
    path: '/guide-offers/edit',
    element: GuideOffersEditPage,
  },
  /* {
    path: '/competition/registration/:id',
    element: CompetitionRegistrationPage,
  },
  {
    path: '/competition/registration/team',
    element: TeamRegistrationPage,
  },
  {
    path: '/protocols',
    element: ProtocolPage,
  }, */
];

const Stack = () => {
  const auth = useSelector(authSelector);
  /* const activeId = window.location.pathname.split('/')[2]; */
  const activeId = useSelector(authActiveIdSelector);
  const location = useLocation();
  const onStack = !!matchRoutes(ROUTES, location);

  const {
    data: guideData,
    setData: setGuide,
    setUpdateFunction: setUpdateGuideFunction,
  } = useGuide();
  const getData = () =>
    getGuide({
      competitionId: isNaN(window.location.pathname.split('/')[2])
        ? activeId
        : window.location.pathname.split('/')[2],
    }).then(setGuide);

  useEffect(() => {
    if (onStack) {
      setUpdateGuideFunction(() => getData);
      getData();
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

export const GuideStack = () => (
  <GuideProvider>
    <Stack />
  </GuideProvider>
);

export default GuideStack;
