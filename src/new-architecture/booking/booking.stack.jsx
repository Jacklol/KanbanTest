import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useMatch } from 'react-router';
import { matchRoutes, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { authActiveType, authSelector } from '../../selectors/auth';
import { AccessReservation } from './access-reservation';
import { BookableObject } from './bookable-object';
import { BookingPage } from './booking.page';
import { BookingProvider } from './context/booking.context';
import { Filter } from './filter';
import { Hints } from './hints';
import { useBooking } from './hooks';
import { SectorSelection } from './sector-selection';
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
    path: '/booking/:id/bookable-object/preview',
    element: BookableObject,
    private_: true,
  },
  {
    path: '/booking/:id/bookable-object/ticket/:ticketId',
    element: BookableObject,
    private_: true,
  },
  {
    path: '/booking/:id/ticket/:ticketId',
    element: Tiket,
    private_: true,
  },
  {
    path: '/booking/:id/filter',
    element: Filter,
    private_: true,
  },
  {
    path: '/booking/:id/sector-selection',
    element: SectorSelection,
    private_: true,
  },
  {
    path: '/booking/:id/hints',
    element: Hints,
    private_: true,
  },
];

const Stack = () => {
  const auth = useSelector(authSelector);
  const activeType = useSelector(authActiveType);
  const location = useLocation();
  const onStack = !!matchRoutes(ROUTES, location);

  const {
    setData: setBooking,
    clearData: clearDataBooking,
    setUpdateFunction: setUpdateBookingFunction,
  } = useBooking();

  const match1 = useMatch('/booking/:id');
  const match2 = useMatch('/booking/:id/access-reservation');
  const match3 = useMatch('/booking/:id/terms-and-conditions');
  const match4 = useMatch('/booking/:id/terms-and-conditions');
  const match5 = useMatch('/booking/:id/bookable-object/preview');
  const match6 = useMatch('/booking/:id/bookable-object/ticket/:ticketId');
  const match7 = useMatch('/booking/:id/ticket/:ticketId');
  const match8 = useMatch('/booking/:id/filter');
  const match9 = useMatch('/booking/:id/sector-selection');
  const match =
    match1 || match2 || match3 || match4 || match5 || match6 || match7 || match8 || match9;

  const objectId = match?.params?.id;
  const ticketId = match?.params?.ticketId;

  const getData = () => {
    setBooking({ loading: true });
    getBooking({ objectId, activeType, ticketId })
      .then(setBooking)
      .finally(() => setBooking({ loading: false }));
  };

  useEffect(() => {
    if (onStack) {
      clearDataBooking();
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
