import React, { useEffect, useMemo, useState } from 'react';
import { useBooking } from '@/new-architecture/booking/hooks';
import { px } from '@utils';

export const ReservationPages = () => {
  const {
    data: { reservationFromId },
  } = useBooking();

  return (
    <main style={{ background: 'none' }}>
      <div
        style={{
          position: 'fixed',
          width: px(320),
          height: '100dvh',
          backgroundImage: `linear-gradient(to right, black, #13125E)`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100dvw 100dvh',
          zIndex: -1,
        }}
      />
      <div>
        <div>1233234234</div>
      </div>
    </main>
  );
};
export default ReservationPages;
