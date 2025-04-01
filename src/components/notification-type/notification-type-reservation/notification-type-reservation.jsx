import React from 'react';
import { Link } from 'react-router-dom';

import { px } from '@/new-architecture/utils';

const NotificationTypeReservation = ({ item }) => {
  const { body, event, additionalLink } = item;
  const { title, message, reservationId } = body;

  return (
    <div className="flex w-full flex-col items-start justify-start" style={{ gap: px(20) }}>
      {title && <p style={{ textTransform: 'uppercase' }}>{title}</p>}
      {message && <p>{message}</p>}
      <div className="flex w-full flex-col items-start justify-start">
        <p className="w-full break-words">
          Номер брони:{' '}
          <Link className="text-[#0A84FE]" to={additionalLink}>
            {reservationId}
          </Link>
        </p>
        <p className="w-full break-words">Объект: {event.name}</p>
      </div>
    </div>
  );
};

export default NotificationTypeReservation;
