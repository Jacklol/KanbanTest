import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { matchRoutes, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { authActiveIdSelector, authActiveType, authSelector } from '../../selectors/auth';
import { AccessReservation } from './access-reservation';
import { BookingPage } from './booking.page';
import BookingProvider from './context/booking.context';
import { useBooking } from './hooks';
import { getBooking } from './services/booking.service';
import { TermsAndConditions } from './terms-and-conditions';

const ROUTES = [
  {
    path: '/booking',
    element: BookingPage,
    private_: true,
  },
  {
    path: '/booking/access-reservation',
    element: AccessReservation,
    private_: true,
  },
  {
    path: '/booking/terms-and-conditions',
    element: TermsAndConditions,
    private_: true,
  },
];

const Stack = () => {
  const auth = useSelector(authSelector);
  const activeId = useSelector(authActiveIdSelector);
  const activeType = useSelector(authActiveType);
  const location = useLocation();
  const onStack = !!matchRoutes(ROUTES, location);

  const {
    data: bookingData,
    setData: setBooking,
    setUpdateFunction: setUpdateBookingFunction,
  } = useBooking();

  const getData = () => {
    setBooking({ loading: true });
    getBooking({ objectId: activeId, activeType })
      .then(setBooking)
      .finally(() => setBooking({ loading: false }));
  };

  useEffect(() => {
    // TODO: Ask obout it on Max!!!!
    setBooking(location.state);
    console.log('bookingData:', bookingData);

    if (onStack) {
      setUpdateBookingFunction(() => getData);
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

export const BookingStack = () => (
  <BookingProvider>
    <Stack />
  </BookingProvider>
);

export default BookingStack;
