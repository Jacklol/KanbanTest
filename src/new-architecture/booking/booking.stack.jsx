import React, { useEffect } from 'react';
import { useSelector } from 'react-redux';
import { useMatch } from 'react-router';
import { matchRoutes, Navigate, Route, Routes, useLocation } from 'react-router-dom';

import { CurrentReservations } from '@/new-architecture/booking/components/current-reservations';
import { ReservationPages } from '@/new-architecture/booking/components/reservations';

import { authActiveType, authSelector } from '../../selectors/auth';
import { BookingPage } from './booking.page';
import { AccessReservation } from './components/access-reservation';
import { BookableObject } from './components/bookable-object';
import { DescriptionPage } from './components/description';
import { Filter } from './components/filter';
import { Hints } from './components/hints';
import { BookingMenu } from './components/menu';
import { PauseSportPage } from './components/pause';
import { ReservationPage } from './components/reservation';
import { SectorSelection, SectorSelectionOld } from './components/sector-selection';
import { TermsAndConditions } from './components/terms-and-conditions';
import { Tiket } from './components/ticket';
import { BookingProvider } from './context/booking.context';
import { useBooking } from './hooks';
import { getBooking } from './services/booking.service';
import { UserFeedbackPage } from './components/feedback';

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
    path: '/booking/:id/description',
    element: DescriptionPage,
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
    path: '/booking/:id/sector-selection-old',
    element: SectorSelectionOld,
    private_: true,
  },
  {
    path: '/booking/hints',
    element: Hints,
    private_: true,
  },
  {
    path: '/booking/:id/pause-sport',
    element: PauseSportPage,
    private_: true,
  },
  {
    path: '/booking/:id/menu',
    element: BookingMenu,
    private_: true,
  },
  {
    path: '/booking/menu',
    element: BookingMenu,
    private_: true,
  },
  {
    path: 'booking/:id/reservation/:ticketId',
    element: ReservationPage,
    private_: true,
  },
  {
    path: '/booking/:id/reservations',
    element: ReservationPages,
    private_: true,
  },
  {
    path: '/booking/reservations',
    element: ReservationPages,
    private_: true,
  },
  {
    path: '/booking/:id/current-reservations',
    element: CurrentReservations,
    private_: true,
  },
  {
    path: '/booking/current-reservations',
    element: CurrentReservations,
    private_: true,
  },
  {
    path: '/booking/feedback',
    element: UserFeedbackPage,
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

  const match = useMatch(
    location.pathname
      .replace(/\/booking\/\d+/, '/booking/:id')
      .replace(/\/ticket\/\d+/, '/ticket/:ticketId')
      .replace(/\/reservation\/\d+/, '/reservation/:ticketId'),
  );

  const objectId = match?.params?.id;
  const ticketId = match?.params?.ticketId;

  useEffect(() => {
    if (onStack) {
      const getData = () => {
        setBooking({ loading: true });
        getBooking({ objectId, activeType, ticketId })
          .then(setBooking)
          .finally(() => setBooking({ loading: false }));
      };

      clearDataBooking();
      setUpdateBookingFunction(() => getData);
      getData();
    }
  }, [onStack, ticketId]);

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
