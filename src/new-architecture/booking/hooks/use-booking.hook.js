import { useContext } from 'react';

import { bookingContext } from '../context';

export const useBooking = () => {
  const context = useContext(bookingContext);

  if (context === undefined) {
    throw new Error('bookingContext must be inside a BookingProvider');
  }

  return context;
};

export default useBooking;
