import React, { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router';

export const BookingPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname, hash } = useLocation();

  return (
    <div>
      <main>BookingPage</main>
    </div>
  );
};
export default BookingPage;
