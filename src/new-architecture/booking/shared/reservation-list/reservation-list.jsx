import React from 'react';

import { px } from '../../../utils';
import { ReservationListBlockItem, ReservationListItem } from './components';

export const ReservationList = ({ reservations, onReservationClick, horizontal }) => (
  <div
    style={{
      height: `calc(100vh - ${px(207.3)})`,
      marginTop: horizontal ? 0 : px(18),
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

export default ReservationList;
