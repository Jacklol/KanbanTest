import React, { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router';

import { bookingContext } from './context';
import { useBooking } from './hooks';
import { Header } from './shared/header';

export const BookingPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();
  const { data } = useContext(bookingContext);

  console.log('context:', data);

  return (
    <div>
      <Header />
      <main>BookingPage</main>
    </div>
  );
};
export default BookingPage;
