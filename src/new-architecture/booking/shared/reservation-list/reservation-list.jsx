import React, { useEffect, useRef } from 'react';

import { px } from '../../../utils';
import { ReservationListBlockItem, ReservationListItem } from './components';

export const ReservationList = ({ reservations, onReservationClick, horizontal }) => {
  const containerRef = useRef(null);
  useEffect(() => {
    containerRef.current?.scrollTo({
      top: 0,
      left: 0,
      behavior: 'smooth',
    });
  }, [reservations]);

  return (
    <div
      ref={containerRef}
      style={{
        height: `calc(100dvh - ${px(226)})`,
        marginTop: px(horizontal ? 20 : 2),
        marginLeft: horizontal ? px(-15) : 0,
        marginRight: horizontal ? px(-15) : 0,
        paddingLeft: horizontal ? px(15) : 0,
        paddingRight: horizontal ? px(15) : 0,
        paddingBottom: px(60),
        display: 'flex',
        flexDirection: horizontal ? 'row' : 'column',
        gap: horizontal ? px(10) : 0,
        overflowX: horizontal ? 'auto' : 'hidden',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
      }}
    >
      {reservations.map((reservation, index) =>
        horizontal ? (
          <ReservationListBlockItem
            key={reservation.id}
            reservation={reservation}
            onClick={onReservationClick}
            style={index === 0 ? { marginTop: 0 } : {}}
          />
        ) : (
          <ReservationListItem
            key={reservation.id}
            reservation={reservation}
            onClick={onReservationClick}
          />
        ),
      )}
    </div>
  );
};

export default ReservationList;
