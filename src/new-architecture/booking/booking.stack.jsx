import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useMatch } from 'react-router';
import { matchRoutes, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { authActiveType, authSelector } from '../../selectors/auth';
import { AccessReservation } from './access-reservation';
import { BookableObject } from './bookable-object';
import { BookingPage } from './booking.page';
import { BookingProvider } from './context/booking.context';
import { DescriptionPage } from './description';
import { useBooking } from './hooks';
import { getBooking } from './services/booking.service';
import { TermsAndConditions } from './terms-and-conditions';
import { Tiket } from './ticket';

const ROUTES = [
  {
    path: '/booking/:id',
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
  {
    path: '/booking-description',
    element: DescriptionPage,
    private_: true,
  },
  {
    path: '/booking/bookable-object/preview',
    element: BookableObject,
    private_: true,
  },
  {
    path: '/booking/bookable-object/ticket/:ticketId',
    element: BookableObject,
    private_: true,
  },
  {
    path: '/booking/ticket/:ticketId',
    element: Tiket,
    private_: true,
  },
];

const Stack = () => {
  const auth = useSelector(authSelector);
  const activeType = useSelector(authActiveType);
  const location = useLocation();
  const onStack = !!matchRoutes(ROUTES, location);

  const { setData: setBooking, setUpdateFunction: setUpdateBookingFunction } = useBooking();

  const match = useMatch('/booking/:id');
  const objectId = match?.params?.id;

  const matchTicket = useMatch('/booking/ticket/:ticketId');
  const ticketId = matchTicket?.params?.ticketId;

  const getData = () => {
    setBooking({ loading: true });
    getBooking({ objectId, activeType, ticketId })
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
