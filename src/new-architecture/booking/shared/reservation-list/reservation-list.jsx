import React from 'react';

import { px } from '../../../utils';
import { ReservationListBlockItem, ReservationListItem } from './components';

export const ReservationList = ({ reservations, onReservationClick, horizontal }) => (
  <div
    style={{
      marginLeft: horizontal ? px(-15) : 0,
      marginRight: horizontal ? px(-15) : 0,
      paddingLeft: horizontal ? px(15) : 0,
      paddingRight: horizontal ? px(15) : 0,
      paddingBottom: px(60),
      display: 'flex',
      flexDirection: horizontal ? 'row' : 'column',
      gap: horizontal ? px(10) : 0,
      overflowX: horizontal ? 'auto' : 'hidden',
    }}
  >
    {reservations.map(reservation =>
      horizontal ? (
        <ReservationListBlockItem
          key={reservation.id}
          reservation={reservation}
          onClick={onReservationClick}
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
