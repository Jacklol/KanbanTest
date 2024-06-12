import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useMatch } from 'react-router';
import { matchRoutes, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { authActiveType, authSelector } from '../../selectors/auth';
import { AccessReservation } from './access-reservation';
import { BookableObject } from './bookable-object';
import { BookingPage } from './booking.page';
import { BookingProvider } from './context/booking.context';
import { useBooking } from './hooks';
import { getBooking } from './services/booking.service';
import { TermsAndConditions } from './terms-and-conditions';

const ROUTES = [
  {
    path: '/booking/:id',
    element: BookingPage,
    private_: true,
  },
  {
    path: '/booking/:id/access-reservation',
    element: AccessReservation,
    private_: true,
  },
  {
    path: '/booking/:id/terms-and-conditions',
    element: TermsAndConditions,
    private_: true,
  },
  {
    path: '/booking/:id/bookable-object',
    element: BookableObject,
    private_: true,
  },
];

const Stack = () => {
  const auth = useSelector(authSelector);
  const activeType = useSelector(authActiveType);
  const location = useLocation();
  const onStack = !!matchRoutes(ROUTES, location);
  const match1 = useMatch('/booking/:id');
  const match2 = useMatch('/booking/:id/access-reservation');
  const match3 = useMatch('/booking/:id/terms-and-conditions');
  const match4 = useMatch('/booking/:id/bookable-object');
  const match = match1 || match2 || match3 || match4;
  const objectId = match?.params?.id;
  const { setData: setBooking, setUpdateFunction: setUpdateBookingFunction } = useBooking();

  const getData = () => {
    setBooking({ loading: true });
    getBooking({ objectId, activeType })
      .then(setBooking)
      .finally(() => setBooking({ loading: false }));
  };

  useEffect(() => {
    if (onStack) {
      setUpdateBookingFunction(() => getData);
      getData();
    }
  }, [onStack]);

  return (
    <Routes>
      {ROUTES?.map(({ private_, element: Element, path }) => (
        <Route
          path={path}
          key={path}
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
        />
      ))}
    </Routes>
  );
};

export const BookingStack = () => (
  <BookingProvider>
    <Stack />
  </BookingProvider>
);

export default BookingStack;
