import React from 'react';

import { px } from '@/new-architecture/utils';

const NotificationTypeReservation = ({ item }) => (
  <div className="flex w-full flex-col items-start justify-start" style={{ gap: px(20) }}>
    <p style={{ textTransform: 'uppercase' }}>{item?.body.message}</p>
    <div className="flex w-full flex-col items-start justify-start">
      <p className="w-full break-words">Номер брони: {item?.body.reservationId}</p>
      <p className="w-full break-words">Объект: {item?.event.name}</p>
    </div>
  </div>
);

export default NotificationTypeReservation;
